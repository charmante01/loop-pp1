// Выберите другой ID GCC из https://godbolt.org/api/compilers/c++ (проверяйте поддержку исполнения).
const COMPILER_ID = 'g132';
const API = 'https://godbolt.org/api/compiler/' + COMPILER_ID + '/compile';
const json = (value, status = 200) => Response.json(value, {status, headers: {'Cache-Control':'no-store'}});
const fail = (error, status) => json({error}, status);

async function read(body, max) {
  if (!body) throw Error('empty');
  const chunks = [];
  let bytes = 0;
  for await (const chunk of body) {
    if ((bytes += chunk.length) > max) throw RangeError();
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
function stream(lines) {
  if (lines == null) return '';
  if (typeof lines === 'string') return lines;
  if (!Array.isArray(lines)) throw Error('stream');
  return lines.map(line => {
    if (typeof line === 'string') return line;
    if (typeof line?.text !== 'string') throw Error('line');
    return line.text;
  }).join('\n');
}
export function normalize(data) {
  const run = data.execResult ?? data;
  const build = run.buildResult ?? data.buildResult ?? (data.execResult ? data : null);
  if (!Number.isInteger(build?.code) || build.timedOut || build.truncated || run.truncated) {
    throw Error('incomplete');
  }
  const compileOk = build.code === 0;
  const compileStderr = [stream(build.stderr),stream(build.stdout)].filter(Boolean).join('\n');
  if (!compileOk) return {compileOk,compileStderr,stdout:'',stderr:'',exitCode:null,timedOut:false,execTimeMs:null};
  const timedOut = run.timedOut === true;
  if (!timedOut && (run.didExecute === false || !Number.isInteger(run.code) || run.stdout == null))
    throw Error('not executed');
  const ms = run.execTime == null ? NaN : Number(run.execTime);
  return {compileOk,compileStderr,stdout:stream(run.stdout),stderr:stream(run.stderr),
    exitCode:run.code ?? null,timedOut,execTimeMs:Number.isFinite(ms) && ms >= 0 ? ms : null};
}
export default async function handler(req) {
  if (req.method !== 'POST') return fail('Нужен POST.',405);
  const origin = req.headers.get('origin');
  if (origin && origin !== new URL(req.url).origin) return fail('Запрос с другого сайта запрещён.',403);
  if (req.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return fail('Нужен JSON.',415);
  let input;
  try { input = await read(req.body, 1300000); }
  catch (e) { return e instanceof RangeError ? fail('Слишком большой запрос.',413) : fail('Неверный JSON.',400); }
  const {source,stdin=''} = input ?? {};
  if (typeof source !== 'string' || !source.trim() || typeof stdin !== 'string') return fail('Проверьте код и ввод.',400);
  if (Buffer.byteLength(source)>100000 || Buffer.byteLength(stdin)>500000)
    return fail('Лимит: код 100 КБ, ввод 500 КБ.',413);
  const abort = new AbortController();
  const timer = setTimeout(()=>abort.abort(),22000);
  try {
    const response = await fetch(API,{
      method:'POST', redirect:'error', signal:abort.signal,
      headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({source,compiler:COMPILER_ID,lang:'c++',allowStoreCodeDebug:false,
        options:{userArguments:'-std=c++17 -O2',compilerOptions:{executorRequest:true},
          filters:{execute:true},tools:[],libraries:[],executeParameters:{args:[],stdin,runtimeTools:[]}}})
    });
    if (response.status===429) return fail('Лимит Compiler Explorer. Подождите несколько минут.',429);
    if (!response.ok) return fail('Compiler Explorer: HTTP '+response.status+'. Повторите позже или проверьте ID GCC.',502);
    const result = normalize(await read(response.body,2000000));
    if (Buffer.byteLength(JSON.stringify(result))>500000) return fail('Сократите вывод программы.',502);
    return json(result);
  } catch (e) {
    if (abort.signal.aborted) return fail('Сервис не ответил вовремя. Повторите позже. Это не TLE.',504);
    return fail(e instanceof RangeError ? 'Ответ слишком большой. Сократите вывод.' :
      'Ошибка сети или неполный ответ Compiler Explorer. Проверьте доступность сервиса и повторите.',502);
  } finally { clearTimeout(timer); }
}
