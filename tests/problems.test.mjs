import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import vm from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const VALID_CHECKERS = new Set(['exact', 'tokens', 'float', 'lines_unordered']);
const MAX_SOURCE_BYTES = 100_000;
const MAX_STDIN_BYTES = 500_000;
const LAB_FILES = [
  'lab01.js',
  'lab02.js',
  'lab03.js',
  'lab04.js',
  'lab05.js',
  'lab06.js',
  'lab07.js',
  'lab08.js',
  'lab09.js',
  'lab10.js',
];

function mulberry32(a) {
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createSandbox() {
  const bank = new Map();
  const warnings = [];
  const windowObj = {
    hasProblem: (id) => bank.has(String(id)),
  };
  const context = vm.createContext({
    window: windowObj,
    mulberry32,
    console: {
      ...console,
      warn: (...args) => warnings.push(args.join(' ')),
    },
    registerProblems(problems) {
      assert.ok(Array.isArray(problems), 'registerProblems expects an array');
      for (const p of problems) {
        const id = String(p.id);
        if (!/^\d+$/.test(id) || bank.has(id)) {
          warnings.push(`Skipped ID ${id}`);
          continue;
        }
        bank.set(id, { timeLimit: 2, checker: 'exact', tests: [], ...p, id });
      }
    },
  });
  return { bank, warnings, context };
}

function loadProblemFile(context, filename) {
  const fullPath = join(root, 'problems', filename);
  const code = readFileSync(fullPath, 'utf8');
  vm.runInContext(code, context, { filename: `problems/${filename}` });
}

test('all lab01..lab10 files load cleanly and satisfy problem schema', () => {
  const { bank, warnings, context } = createSandbox();
  let totalTests = 0;

  for (let i = 0; i < LAB_FILES.length; i++) {
    const file = LAB_FILES[i];
    const expectedLab = i + 1;
    const before = bank.size;
    loadProblemFile(context, file);
    const added = [...bank.values()].slice(before);

    assert.ok(added.length > 0, `${file} should register at least one problem`);

    for (const p of added) {
      assert.equal(p.lab, expectedLab, `Problem ${p.id} in ${file} has lab=${p.lab}, expected ${expectedLab}`);
      assert.match(p.id, /^\d+$/, `Problem ID must be numeric: ${p.id}`);
      assert.equal(typeof p.title, 'string', `Problem ${p.id} title must be string`);
      assert.ok(p.title.trim().length > 0, `Problem ${p.id} title must be non-empty`);
      assert.equal(typeof p.statement, 'string', `Problem ${p.id} statement must be string`);
      assert.ok(p.statement.trim().length > 0, `Problem ${p.id} statement must be non-empty`);
      assert.equal(typeof p.template, 'string', `Problem ${p.id} template must be string`);
      assert.ok(p.template.trim().length > 0, `Problem ${p.id} template must be non-empty`);
      assert.equal(typeof p.solution, 'string', `Problem ${p.id} solution must be string`);
      assert.ok(p.solution.trim().length > 0, `Problem ${p.id} solution must be non-empty`);
      assert.ok(
        Buffer.byteLength(p.solution, 'utf8') <= MAX_SOURCE_BYTES,
        `Problem ${p.id} solution exceeds ${MAX_SOURCE_BYTES} bytes`
      );
      assert.ok(
        typeof p.timeLimit === 'number' && Number.isFinite(p.timeLimit) && p.timeLimit > 0,
        `Problem ${p.id} has invalid timeLimit: ${p.timeLimit}`
      );
      assert.ok(
        VALID_CHECKERS.has(p.checker),
        `Problem ${p.id} has unknown checker: ${p.checker}`
      );
      assert.ok(Array.isArray(p.tests), `Problem ${p.id} tests must be an array`);

      const generated = typeof p.gen === 'function'
        ? p.gen(mulberry32(Number(p.id))).map((input) => ({ input }))
        : [];
      const allTests = [...p.tests, ...generated];
      assert.ok(allTests.length > 0, `Problem ${p.id} must have at least one test`);
      totalTests += allTests.length;

      for (let tIdx = 0; tIdx < allTests.length; tIdx++) {
        const t = allTests[tIdx];
        assert.equal(typeof t.input, 'string', `Problem ${p.id} test ${tIdx + 1} input must be string`);
        assert.ok(
          Buffer.byteLength(t.input, 'utf8') <= MAX_STDIN_BYTES,
          `Problem ${p.id} test ${tIdx + 1} input exceeds ${MAX_STDIN_BYTES} bytes`
        );
        if (t.output != null) {
          assert.equal(typeof t.output, 'string', `Problem ${p.id} test ${tIdx + 1} output must be string`);
        }
      }
    }
  }

  assert.deepEqual(warnings, [], `Unexpected duplicate or invalid ID warnings: ${warnings.join('; ')}`);
  assert.equal(bank.size, 213, `Expected 213 problems across lab01..lab10, got ${bank.size}`);
  assert.equal(totalTests, 2770, `Expected 2770 total tests across lab01..lab10, got ${totalTests}`);

  // Loading lab_demo.js after main labs should not overwrite or duplicate 101 / 913.
  const sizeBeforeDemo = bank.size;
  loadProblemFile(context, 'lab_demo.js');
  assert.equal(bank.size, sizeBeforeDemo);
  assert.deepEqual(warnings, []);
});

test('lab_demo.js registers fallback problems 101 and 913 when loaded standalone', () => {
  const { bank, warnings, context } = createSandbox();
  loadProblemFile(context, 'lab_demo.js');

  assert.deepEqual(warnings, []);
  assert.deepEqual([...bank.keys()].sort(), ['101', '913']);
  for (const p of bank.values()) {
    assert.ok(p.tests.length > 0);
    assert.ok(p.solution.trim().length > 0);
    assert.ok(VALID_CHECKERS.has(p.checker));
    for (const t of p.tests) {
      assert.equal(typeof t.input, 'string');
      assert.equal(typeof t.output, 'string');
      assert.ok(Buffer.byteLength(t.input, 'utf8') <= MAX_STDIN_BYTES);
    }
  }
});

test('index.html loads all expected scripts and problem banks', () => {
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  for (const asset of ['style.css', 'editor.js', 'runner.js', 'app.js']) {
    assert.ok(html.includes(asset), `index.html missing reference to ${asset}`);
  }
  for (const file of [...LAB_FILES, 'lab_demo.js']) {
    assert.ok(html.includes(`problems/${file}`), `index.html missing script problems/${file}`);
  }
});
