import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { normalize } from '../netlify/functions/run.mjs';

function makeRequest({ method = 'POST', url = 'https://example.netlify.app/.netlify/functions/run', headers = {}, body } = {}) {
  const init = {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
  };
  if (body !== undefined) {
    init.body = typeof body === 'string' ? body : JSON.stringify(body);
  }
  return new Request(url, init);
}

test('normalize handles direct and nested execResult responses', () => {
  const direct = normalize({
    buildResult: { code: 0, stderr: [], stdout: [] },
    didExecute: true,
    code: 0,
    stdout: [{ text: '5' }],
    stderr: [],
    timedOut: false,
    execTime: '14',
  });
  assert.deepEqual(direct, {
    compileOk: true,
    compileStderr: '',
    stdout: '5',
    stderr: '',
    exitCode: 0,
    timedOut: false,
    execTimeMs: 14,
  });

  const nested = normalize({
    code: 0,
    stderr: [{ text: 'warning: unused variable' }],
    execResult: {
      didExecute: true,
      code: 0,
      stdout: [{ text: 'line1' }, { text: 'line2' }],
      stderr: [{ text: 'err' }],
      timedOut: false,
      execTime: 7,
    },
  });
  assert.deepEqual(nested, {
    compileOk: true,
    compileStderr: 'warning: unused variable',
    stdout: 'line1\nline2',
    stderr: 'err',
    exitCode: 0,
    timedOut: false,
    execTimeMs: 7,
  });
});

test('normalize handles compile errors, timeouts, and incomplete payloads', () => {
  const ce = normalize({
    buildResult: { code: 1, stderr: [{ text: 'main.cpp:1: error' }], stdout: [] },
  });
  assert.equal(ce.compileOk, false);
  assert.equal(ce.compileStderr, 'main.cpp:1: error');
  assert.equal(ce.exitCode, null);

  const tle = normalize({
    buildResult: { code: 0, stderr: [], stdout: [] },
    timedOut: true,
    stdout: [],
    stderr: [],
    code: null,
  });
  assert.equal(tle.compileOk, true);
  assert.equal(tle.timedOut, true);
  assert.equal(tle.exitCode, null);

  assert.throws(() => normalize({ buildResult: { code: 0, truncated: true } }), /incomplete/);
  assert.throws(() => normalize({ buildResult: { code: 0 }, didExecute: false, code: 0, stdout: [] }), /not executed/);
});

test('handler validates HTTP method, Origin, Content-Type, JSON, and size limits', async () => {
  const r405 = await handler(makeRequest({ method: 'GET' }));
  assert.equal(r405.status, 405);

  const r403 = await handler(makeRequest({
    headers: { Origin: 'https://evil.example' },
    body: { source: 'int main(){}' },
  }));
  assert.equal(r403.status, 403);

  const r415 = await handler(makeRequest({
    headers: { 'Content-Type': 'text/plain' },
    body: '{"source":"int main(){}"}',
  }));
  assert.equal(r415.status, 415);

  const r400Json = await handler(makeRequest({ body: '{invalid json' }));
  assert.equal(r400Json.status, 400);

  const r400Empty = await handler(makeRequest({ body: { source: '   ', stdin: '' } }));
  assert.equal(r400Empty.status, 400);

  const r413Source = await handler(makeRequest({ body: { source: 'a'.repeat(100_001), stdin: '' } }));
  assert.equal(r413Source.status, 413);

  const r413Stdin = await handler(makeRequest({ body: { source: 'int main(){}', stdin: 'b'.repeat(500_001) } }));
  assert.equal(r413Stdin.status, 413);
});

test('handler forwards request to Compiler Explorer and maps responses', async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  let capturedUrl = null;
  let capturedBody = null;
  globalThis.fetch = async (url, init) => {
    capturedUrl = url;
    capturedBody = JSON.parse(init.body);
    return new Response(JSON.stringify({
      buildResult: { code: 0, stderr: [], stdout: [] },
      didExecute: true,
      code: 0,
      stdout: [{ text: '5' }],
      stderr: [],
      timedOut: false,
      execTime: 12,
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };

  const okRes = await handler(makeRequest({
    headers: { Origin: 'https://example.netlify.app' },
    body: { source: 'int main(){}', stdin: '2 3\n' },
  }));
  assert.equal(okRes.status, 200);
  assert.equal(okRes.headers.get('cache-control'), 'no-store');
  assert.match(capturedUrl, /^https:\/\/godbolt\.org\/api\/compiler\/g132\/compile$/);
  assert.equal(capturedBody.allowStoreCodeDebug, false);
  assert.equal(capturedBody.options.executeParameters.stdin, '2 3\n');
  assert.equal(capturedBody.options.compilerOptions.executorRequest, true);
  const okJson = await okRes.json();
  assert.equal(okJson.stdout, '5');
  assert.equal(okJson.compileOk, true);

  // Upstream 429
  globalThis.fetch = async () => new Response('rate limited', { status: 429 });
  const rateRes = await handler(makeRequest({ body: { source: 'int main(){}', stdin: '' } }));
  assert.equal(rateRes.status, 429);

  // Upstream 500 -> 502
  globalThis.fetch = async () => new Response('bad gateway', { status: 500 });
  const errRes = await handler(makeRequest({ body: { source: 'int main(){}', stdin: '' } }));
  assert.equal(errRes.status, 502);

  // Oversized normalized output -> 502
  globalThis.fetch = async () => new Response(JSON.stringify({
    buildResult: { code: 0, stderr: [], stdout: [] },
    didExecute: true,
    code: 0,
    stdout: [{ text: 'x'.repeat(550_000) }],
    stderr: [],
    timedOut: false,
    execTime: 3,
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  const bigRes = await handler(makeRequest({ body: { source: 'int main(){}', stdin: '' } }));
  assert.equal(bigRes.status, 502);
});
