'use strict';
// При переносе прокси замените адрес. Лучше оставить на том же домене.
const RUN_ENDPOINT = '/.netlify/functions/run';
window.Runner = (() => {
  const tokens = s => s.match(/\S+/g) || [];
  const exact = s => s.replace(/\r\n?/g,'\n').replace(/[ \t]+$/gm,'').replace(/\n+$/,'');
  const lines = s => exact(s).split('\n').filter(Boolean).sort();
  const number = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[Ee][+-]?\d+)?$/;
  function check(expected, actual, kind='exact') {
    if (kind==='exact') return exact(expected)===exact(actual);
    if (!['tokens','float','lines_unordered'].includes(kind)) throw Error('Неизвестный checker');
    const split = kind==='lines_unordered' ? lines : tokens;
    const a=split(expected), b=split(actual);
    return a.length===b.length && a.every((x,i)=>x===b[i] ||
      (kind==='float' && number.test(x) && number.test(b[i]) && Math.abs(Number(x)-Number(b[i]))<=1e-6));
  }
  const bytes = s => new TextEncoder().encode(s).length;
  function validate(source,stdin) {
    if (!source.trim()) throw Error('Введите решение.');
    if (bytes(source)>100000 || bytes(stdin)>500000) throw Error('Лимит: код 100 КБ, ввод 500 КБ.');
  }
  async function run(source,stdin,signal) {
    validate(source,stdin);
    if (location.protocol==='file:') throw Error('Для запуска откройте сайт на Netlify, а не локальный файл.');
    const ctrl=new AbortController();
    const cancel=()=>ctrl.abort();
    if (signal?.aborted) throw new DOMException('Отмена','AbortError');
    signal?.addEventListener('abort',cancel);
    const timer=setTimeout(cancel,30000);
    try {
      const r=await fetch(RUN_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({source,stdin}),signal:ctrl.signal});
      const data=await r.json().catch(()=>null);
      if (!r.ok) throw Error(data?.error || (r.status===429?'Лимит запросов, повторите позже.':
        'HTTP '+r.status+'. Проверьте развёртывание функции и повторите позже.'));
      if (typeof data?.compileOk!=='boolean' || typeof data.stdout!=='string' ||
        (data.compileOk && !data.timedOut && !Number.isInteger(data.exitCode)))
        throw Error('Некорректный ответ прокси.');
      return data;
    } catch (err) {
      if (signal?.aborted) throw new DOMException('Отмена','AbortError');
      if (ctrl.signal.aborted) throw Error('Сеть не ответила вовремя. Это не TLE.');
      if (err instanceof TypeError) throw Error('Нет связи с функцией. Проверьте интернет и адрес сайта.');
      throw err;
    } finally { clearTimeout(timer); signal?.removeEventListener('abort',cancel); }
  }
  function verdict(r,task,output) {
    if (!r.compileOk) return 'CE';
    if (r.timedOut || r.execTimeMs>task.timeLimit*1000) return 'TLE';
    if (r.exitCode!==0) return 'RE';
    return output!==undefined && !check(output,r.stdout,task.checker) ? 'WA' : 'OK';
  }
  // Скользящее окно: при ошибке ждём только тесты с меньшими номерами.
  async function batch(items,job,progress,signal) {
    let next=0, limit=items.length, done=0;
    const pending=new Map(), results=[];
    const cancel=()=>pending.forEach(c=>c.abort());
    signal.addEventListener('abort',cancel);
    async function worker() {
      while (next<limit && !signal.aborted) {
        const i=next++, c=new AbortController();
        pending.set(i,c);
        try { results[i]=await job(items[i],i,c.signal); }
        catch (error) { results[i]={error}; }
        pending.delete(i);
        if (signal.aborted || i>=limit) break;
        progress(++done,items.length);
        if (results[i].error || results[i].verdict!=='OK') {
          limit=i;
          pending.forEach((other,k)=>{if(k>i) other.abort();});
        }
      }
    }
    try {
      await Promise.all(Array.from({length:Math.min(3,limit)},worker));
      if (signal.aborted) throw new DOMException('Отмена','AbortError');
      if (results[limit]?.error) throw results[limit].error;
      return {results,passed:limit,failed:results[limit]};
    } finally { signal.removeEventListener('abort',cancel); cancel(); }
  }
  async function judge(task,source,tests,progress,signal) {
    if (!tests.length) throw Error('Нет тестов.');
    const {passed,failed}=await batch(tests,async (test,i,s)=>{
      const r=await run(source,test.input,s);
      const v=verdict(r,task,test.output);
      const result={verdict:v};
      if (v==='CE') result.compileStderr=r.compileStderr;
      else if (i<2 && v!=='OK') Object.assign(result,{input:test.input,expected:test.output,actual:r.stdout,stderr:r.stderr});
      return result;
    },progress,signal);
    return {passed,total:tests.length,...(failed||{verdict:'OK'})};
  }
  return {check,run,verdict,batch,judge,validate};
})();
