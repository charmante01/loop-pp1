import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import vm from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const runnerSource = readFileSync(join(root, 'runner.js'), 'utf8');

function loadRunner({ protocol = 'https:', fetchImpl } = {}) {
  const windowObj = {};
  const context = vm.createContext({
    window: windowObj,
    location: { protocol },
    fetch: fetchImpl ?? (async () => { throw new Error('Unexpected fetch call'); }),
    TextEncoder,
    AbortController,
    DOMException,
    setTimeout,
    clearTimeout,
  });
  vm.runInContext(runnerSource, context, { filename: 'runner.js' });
  return windowObj.Runner;
}

test('Runner.check handles exact, tokens, float, and lines_unordered checkers', () => {
  const Runner = loadRunner();

  // exact: ignores trailing spaces per line, CRLF, and trailing blank lines
  assert.equal(Runner.check('1 2\n3 4\n', '1 2   \r\n3 4\t\r\n\r\n', 'exact'), true);
  assert.equal(Runner.check('1  2\n', '1 2\n', 'exact'), false);

  // tokens: ignores whitespace layout
  assert.equal(Runner.check('1 2 3', '1\n  2\t\t3\n', 'tokens'), true);
  assert.equal(Runner.check('1 2 3', '1 3 2', 'tokens'), false);

  // float: 1e-6 absolute tolerance on numeric tokens, exact on non-numeric
  assert.equal(Runner.check('3.141593', '3.1415925', 'float'), true);
  assert.equal(Runner.check('1e-4', '0.0001005', 'float'), true);
  assert.equal(Runner.check('1.0', '1.00001', 'float'), false);
  assert.equal(Runner.check('ans 2.5', 'ans 2.5000005', 'float'), true);
  assert.equal(Runner.check('ans 2.5', 'other 2.5', 'float'), false);

  // lines_unordered: order-insensitive, duplicate-sensitive, skips blank lines
  assert.equal(Runner.check('b\na\na\n', 'a\n\nb\na', 'lines_unordered'), true);
  assert.equal(Runner.check('a\na\nb\n', 'a\nb\nb\n', 'lines_unordered'), false);

  // unknown checker throws
  assert.throws(() => Runner.check('a', 'a', 'unknown'), /Неизвестный checker/);
});

test('Runner.validate enforces non-empty source and byte limits', () => {
  const Runner = loadRunner();

  assert.doesNotThrow(() => Runner.validate('int main(){}', '1 2\n'));
  assert.throws(() => Runner.validate('   \n\t  ', ''), /Введите решение/);
  assert.throws(() => Runner.validate('a'.repeat(100_001), ''), /Лимит/);
  assert.throws(() => Runner.validate('int main(){}', 'x'.repeat(500_001)), /Лимит/);
});

test('Runner.verdict classifies CE, TLE, RE, WA, and OK', () => {
  const Runner = loadRunner();
  const task = { timeLimit: 2, checker: 'exact' };

  assert.equal(Runner.verdict({ compileOk: false }, task, '5'), 'CE');
  assert.equal(Runner.verdict({ compileOk: true, timedOut: true, exitCode: null, stdout: '' }, task, '5'), 'TLE');
  assert.equal(Runner.verdict({ compileOk: true, timedOut: false, execTimeMs: 2500, exitCode: 0, stdout: '5' }, task, '5'), 'TLE');
  assert.equal(Runner.verdict({ compileOk: true, timedOut: false, execTimeMs: 10, exitCode: 1, stdout: '5' }, task, '5'), 'RE');
  assert.equal(Runner.verdict({ compileOk: true, timedOut: false, execTimeMs: 10, exitCode: 0, stdout: '4' }, task, '5'), 'WA');
  assert.equal(Runner.verdict({ compileOk: true, timedOut: false, execTimeMs: 10, exitCode: 0, stdout: '5\n' }, task, '5'), 'OK');
  // Custom run mode (output === undefined) skips WA check
  assert.equal(Runner.verdict({ compileOk: true, timedOut: false, execTimeMs: 10, exitCode: 0, stdout: 'anything' }, task), 'OK');
});

test('Runner.run rejects file: protocol and validates proxy responses', async () => {
  const fileRunner = loadRunner({ protocol: 'file:' });
  await assert.rejects(() => fileRunner.run('int main(){}', ''), /локальный файл/);

  const badShapeRunner = loadRunner({
    fetchImpl: async () => new Response(JSON.stringify({ compileOk: true, stdout: 'ok', timedOut: false, exitCode: 'bad' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }),
  });
  await assert.rejects(() => badShapeRunner.run('int main(){}', ''), /Некорректный ответ прокси/);

  const errorRunner = loadRunner({
    fetchImpl: async () => new Response(JSON.stringify({ error: 'Proxy overloaded' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    }),
  });
  await assert.rejects(() => errorRunner.run('int main(){}', ''), /Proxy overloaded/);
});

test('Runner.judge reports earliest failing test index and hides hidden test details', async () => {
  const task = { timeLimit: 2, checker: 'exact' };
  const tests = [
    { input: '0\n', output: '0\n' },
    { input: '1\n', output: '1\n' },
    { input: '2\n', output: '2\n' },
    { input: '3\n', output: '3\n' },
  ];

  // Test index 2 fails slower than index 3; earliest index (2) must win.
  const Runner = loadRunner({
    fetchImpl: async (_url, init) => {
      const { stdin } = JSON.parse(init.body);
      const idx = Number(stdin.trim());
      if (idx === 2) await new Promise((r) => setTimeout(r, 40));
      const stdout = idx >= 2 ? 'WRONG\n' : `${idx}\n`;
      return new Response(
        JSON.stringify({ compileOk: true, compileStderr: '', stdout, stderr: '', exitCode: 0, timedOut: false, execTimeMs: 5 }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    },
  });

  const progressCalls = [];
  const ctrl = new AbortController();
  const res = await Runner.judge(task, 'int main(){}', tests, (n, total) => progressCalls.push([n, total]), ctrl.signal);

  assert.equal(res.verdict, 'WA');
  assert.equal(res.passed, 2);
  assert.equal(res.total, 4);
  assert.equal(res.input, undefined, 'Hidden test (index >= 2) must not expose input');
  assert.equal(res.expected, undefined, 'Hidden test (index >= 2) must not expose expected output');
  assert.ok(progressCalls.length > 0);
});

test('Runner.judge exposes diagnostics for open tests (index < 2) and CE', async () => {
  const task = { timeLimit: 2, checker: 'exact' };
  const tests = [
    { input: '1 2\n', output: '3\n' },
    { input: '4 5\n', output: '9\n' },
  ];

  const waRunner = loadRunner({
    fetchImpl: async (_url, init) => {
      const { stdin } = JSON.parse(init.body);
      const stdout = stdin === '1 2\n' ? '3\n' : '8\n';
      return new Response(
        JSON.stringify({ compileOk: true, compileStderr: '', stdout, stderr: '', exitCode: 0, timedOut: false, execTimeMs: 2 }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    },
  });

  const wa = await waRunner.judge(task, 'int main(){}', tests, () => {}, new AbortController().signal);
  assert.equal(wa.verdict, 'WA');
  assert.equal(wa.passed, 1);
  assert.equal(wa.input, '4 5\n');
  assert.equal(wa.expected, '9\n');
  assert.equal(wa.actual, '8\n');

  const ceRunner = loadRunner({
    fetchImpl: async () => new Response(
      JSON.stringify({ compileOk: false, compileStderr: 'error: expected ;', stdout: '', stderr: '', exitCode: null, timedOut: false, execTimeMs: null }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    ),
  });
  const ce = await ceRunner.judge(task, 'bad code', tests, () => {}, new AbortController().signal);
  assert.equal(ce.verdict, 'CE');
  assert.equal(ce.passed, 0);
  assert.equal(ce.compileStderr, 'error: expected ;');
});
