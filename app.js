'use strict';
const bank=new Map();
function registerProblems(problems){
  for(const p of problems) {
    const id=String(p.id);
    if(!/^\d+$/.test(id)||bank.has(id)){console.warn('Пропущен ID',id);continue;}
    bank.set(id,{timeLimit:2,checker:'exact',tests:[],...p,id});
  }
}
window.hasProblem=id=>bank.has(String(id));
function mulberry32(a){
  return function(){
    a=(a+0x6D2B79F5)|0;
    let t=Math.imul(a^(a>>>15),1|a);
    t=(t+Math.imul(t^(t>>>7),61|t))^t;
    return ((t^(t>>>14))>>>0)/4294967296;
  };
}
const $=id=>document.getElementById(id);
function elem(tag,text,cls){
  const e=document.createElement(tag);
  if(text!=null)e.textContent=text;
  if(cls)e.className=cls;
  return e;
}
function button(label,fn){
  const b=elem('button',label);b.onclick=fn;return b;
}
function notice(message){$('notice').hidden=false;$('notice').textContent=message;}
function markdown(text){
  const body=$('statement');body.replaceChildren();
  let code=null,list=null;
  for(const line of text.split(/\r?\n/)){
    if(line.startsWith('\u0060\u0060\u0060')){
      if(code)code=null;else{code=elem('pre');body.append(code);}
      list=null;continue;
    }
    if(code){code.textContent+=line+'\n';continue;}
    const m=line.match(/^(#{1,6} |[-*] |> ?)?(.*)$/);
    const type=m[1]?.[0], item=type==='-'||type==='*';
    if(!item)list=null;
    if(!line)continue;
    if(item&&!list){list=elem('ul');body.append(list);}
    const block=elem(item?'li':type==='#'?'h2':type==='>'?'blockquote':'p');
    m[2].split('\u0060').forEach((s,i)=>block.append(i%2?elem('code',s):s));
    (list||body).append(block);
  }
}
const KEY='loop:pp1:v1';
let state={version:1,drafts:{},history:[],complete:true}, task, editor, ctrl;
function validateState(x){
  const string=s=>typeof s==='string'&&s.length<=2000000;
  const id=s=>typeof s==='string'&&/^\d{1,20}$/.test(s);
  if(x?.version!==1 || typeof x.complete!=='boolean' || !x.drafts || typeof x.drafts!=='object' ||
     Array.isArray(x.drafts) || !Object.entries(x.drafts).every(([k,v])=>id(k)&&string(v)) ||
     !Array.isArray(x.history) || !x.history.every(r=>id(r?.id)&&string(r.source)&&
       ['OK','WA','RE','CE','TLE'].includes(r.verdict)&&Number.isSafeInteger(r.passed)&&
       Number.isSafeInteger(r.total)&&r.total>0&&r.passed>=0&&r.passed<=r.total&&
       (r.verdict==='OK')===(r.passed===r.total)&&Number.isFinite(r.time)&&Math.abs(r.time)<8e15))
    throw Error('Неверный формат прогресса.');
  return x;
}
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(state));$('saved').textContent='✓ Сохранено';}
  catch{$('saved').textContent='Только в памяти';notice('Не удалось сохранить данные. Экспортируйте прогресс перед закрытием.');}
}
function status(id){
  const rows=state.history.filter(r=>r.id===id);
  return rows.some(r=>r.verdict==='OK')?2:rows.length?1:0;
}
function nav(){
  const labs=$('labs'),q=$('search').value.trim().toLowerCase(),all=[...bank.values()];
  labs.replaceChildren();
  const score=ps=>ps.filter(p=>status(p.id)===2).length;
  $('score').textContent=score(all)+' / '+all.length;
  $('overall').max=all.length||1;$('overall').value=score(all);
  $('count').textContent=state.history.length;
  for(let i=1;i<=10;i++){
    const ps=all.filter(p=>p.lab===i), hits=ps.filter(p=>(p.id+' '+p.title).toLowerCase().includes(q));
    if(q&&!hits.length)continue;
    const group=elem('details',null,ps.length?'':'empty'),title=elem('summary','Lab '+i);
    title.append(elem('span',score(ps)+' / '+ps.length));group.append(title);
    group.open=!!hits.length && (!!q || task.lab===i || all.length<=8);
    if(!ps.length) title.onclick=e=>e.preventDefault();
    for(const p of hits){
      const n=status(p.id),b=button(p.id+' · '+p.title,()=>{if(p!==task)select(p);});
      b.disabled=!!ctrl;b.title=['Не решал','Есть попытки','Решено'][n];
      b.setAttribute('aria-label',b.textContent+', '+b.title);
      if(task===p)b.className='selected';
      b.append(elem('small',['○','◐','✓'][n],['','warn','OK'][n]));group.append(b);
    }
    labs.append(group);
  }
  if(!labs.children.length)labs.append(elem('p','Задач не найдено'));
}
function select(p){
  task=p;nav();
  $('tags').textContent='LAB '+p.lab+'   /   № '+p.id+'   ·   '+p.timeLimit+' с   ·   '+p.checker;
  $('title').textContent=p.title;
  // В Lab 1 образец уже включён в Markdown; не дублируем его над интерактивными карточками.
  const first=p.tests[0], tick='\u0060'.repeat(3);
  const sample='## Пример\n\n'+tick+'text\n'+first?.input+tick+'\n\nОжидаемый вывод:\n\n'+tick+'text\n'+first?.output+tick;
  markdown(p.statement.endsWith(sample)?p.statement.slice(0,-sample.length):p.statement);
  $('examples').replaceChildren();
  for(const t of p.tests.slice(0,2)){
    const box=elem('div',null,'sample');
    for(const [k,v] of [['Ввод',t.input],['Вывод',t.output??'Вычисляется при отправке']]){
      const part=elem('div');part.append(elem('small',k),elem('pre',v));box.append(part);
    }
    box.append(button('Взять ввод',()=>{$('stdin').value=t.input;$('stdin').focus();}));
    $('examples').append(box);
  }
  editor.load(state.drafts[p.id]??p.template);
  $('saved').textContent=Object.hasOwn(state.drafts,p.id)?'Черновик':'Шаблон';
  $('stdin').value=p.tests[0]?.input||'';
  $('result').textContent='Проверьте свой ввод или отправьте решение на все тесты.';
  document.querySelector('article').scrollTop=0;
}
async function expected(p,force,signal){
  const tests=[...p.tests,...(p.gen?.(mulberry32(Number(p.id)))||[]).map(input=>({input}))];
  if(!tests.length)throw Error('В задаче нет тестов.');
  tests.forEach(t=>Runner.validate('x',t.input));
  if(!force && tests.every(t=>t.output!=null))return tests;
  if(!p.solution)throw Error('Нет эталонного решения.');
  const prefix='expected:'+p.id+':';
  const bytes=new TextEncoder().encode(JSON.stringify([tests.map(t=>t.input),p.solution]));
  const hash=await crypto.subtle.digest('SHA-256',bytes);
  const key=prefix+Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
  let cache={};
  try{
    if(force)Object.keys(localStorage).filter(k=>k.startsWith(prefix)).forEach(k=>localStorage.removeItem(k));
    const saved=JSON.parse(localStorage.getItem(key)||'{}');
    tests.forEach((_,i)=>{if(typeof saved?.[i]==='string')cache[i]=saved[i];});
  }catch{notice('Кеш эталона недоступен, продолжаю без него.');}
  const indices=tests.map((_,i)=>i).filter(i=>force || (tests[i].output==null && cache[i]==null));
  const progress=(n,total)=>{$('result').textContent='Эталон '+n+'/'+total+'…';};
  if(indices.length)progress(0,indices.length);
  const {failed,passed}=await Runner.batch(indices,async(i,k,s)=>{
    const t=tests[i],r=await Runner.run(p.solution,t.input,s),verdict=Runner.verdict(r,p);
    if(verdict==='OK'){
      if(t.output!=null&&!Runner.check(t.output,r.stdout,p.checker))
        console.warn('Расхождение с эталоном: задача '+p.id+', тест '+(i+1)+'. Используется заданный output.');
      cache[i]=r.stdout;
      try{localStorage.setItem(key,JSON.stringify(cache));}catch{notice('Не удалось сохранить кеш эталона.');}
    }
    return {verdict};
  },progress,signal);
  if(failed)throw Error('Сбой эталона на тесте '+(indices[passed]+1)+': '+failed.verdict+'. Попытка не учтена.');
  return tests.map((t,i)=>({...t,output:t.output??cache[i]}));
}
function display(v,label,fields){
  const out=$('result');out.replaceChildren(elem('strong',v+' · '+label,v==='OK'?'OK':'warn'));
  for(const [name,val] of fields)out.append(elem('div',name),elem('pre',val||'∅'));
  out.parentElement.scrollTop=0;
}
async function execute(mode){
  if(ctrl)return;
  const source=$('source').value,stdin=$('stdin').value,p=task;
  const buttons=['reference','run','submit','transfer','history','reset'];
  ctrl=new AbortController();const signal=ctrl.signal;
  buttons.forEach(id=>$(id).disabled=true);$('stop').hidden=false;nav();
  $('result').textContent='Подготовка…';
  try{
    if(mode==='run'){
      const r=await Runner.run(source,stdin,signal),v=Runner.verdict(r,p);
      display(v,r.compileOk?'Без проверки · '+(r.execTimeMs==null?'время неизвестно':'≈ '+r.execTimeMs+' мс'):'Ошибка компиляции',
        r.compileOk?[['stdout',r.stdout],['stderr',r.stderr]]:[['Компилятор',r.compileStderr]]);
      return;
    }
    if(mode==='submit')Runner.validate(source,'');
    const tests=await expected(p,mode==='reference',signal);
    if(mode==='reference'){$('result').textContent='Эталон пересчитан. Расхождения, если есть, в консоли браузера.';return;}
    const progress=(n,total)=>{$('result').textContent='Тест '+n+'/'+total+'…';};
    progress(0,tests.length);
    const r=await Runner.judge(p,source,tests,progress,signal);
    const {verdict:v,passed,total}=r;
    state.history.unshift({id:p.id,source,verdict:v,passed,total,time:Date.now()});save();
    const fields=v==='CE'?[['Компилятор',r.compileStderr]]:
      r.input!==undefined?[['Ввод',r.input],['Ожидалось',r.expected],['Получено',r.actual]]:[];
    if(r.stderr)fields.push(['stderr',r.stderr]);
    display(v,v==='OK'?'Пройдено '+passed+'/'+total:v==='CE'?'Ошибка компиляции':'Тест № '+(passed+1),fields);
  }catch(e){$('result').textContent=signal.aborted?'Остановлено. Попытка не учтена.':e.message;}
  finally{ctrl=null;$('stop').hidden=true;buttons.forEach(id=>$(id).disabled=false);nav();}
}
function dialog(title){
  $('heading').textContent=title;$('content').replaceChildren();
  if(!$('modal').open)$('modal').showModal();
  return $('content');
}
function historyView(){
  const root=dialog('История отправок');
  if(!state.history.length){root.textContent='Отправок пока нет.';return;}
  const table=elem('table'),head=elem('tr');
  for(const t of ['Время','Задача','Итог','Тесты',''])head.append(elem('th',t));
  table.append(head);
  for(const row of state.history){
    const line=elem('tr'),cell=elem('td');
    cell.append(button('Код',()=>{
      const view=dialog('№ '+row.id+' · '+row.verdict);
      view.append(button('← Назад',historyView),elem('pre',row.source));
      if(bank.has(row.id))view.append(button('В редактор',()=>{
        if(!confirm('Заменить черновик задачи № '+row.id+'?'))return;
        state.drafts[row.id]=row.source;save();select(bank.get(row.id));$('modal').close();
      }));
    }));
    line.append(elem('td',new Date(row.time).toLocaleString('ru')),elem('td',row.id),
      elem('td',row.verdict,row.verdict==='OK'?'OK':'warn'),elem('td',row.passed+'/'+row.total),cell);table.append(line);
  }
  root.append(table);
}
window.addEventListener('DOMContentLoaded',()=>{
  if(!bank.size){notice('Нет подключённых задач. Проверьте problems/lab_demo.js.');return;}
  try{const saved=localStorage.getItem(KEY);if(saved)state=validateState(JSON.parse(saved));}
  catch{notice('Прогресс не загружен. Проверьте настройки хранилища браузера.');}
  $('complete').checked=state.complete;
  editor=createEditor($('source'),$('complete'),()=>{
    state.drafts[task.id]=$('source').value;state.complete=$('complete').checked;save();
  },()=>execute('submit'));
  $('reset').onclick=()=>{if(confirm('Заменить текущий черновик шаблоном?')){
    delete state.drafts[task.id];editor.load(task.template);save();
  }};
  $('search').oninput=nav;$('close').onclick=()=>$('modal').close();
  $('run').onclick=()=>execute('run');$('submit').onclick=()=>execute('submit');
  $('reference').onclick=()=>{if(confirm('Отправить эталон и все тесты в Compiler Explorer для перепроверки?'))execute('reference');};
  $('stop').onclick=()=>ctrl?.abort();$('history').onclick=historyView;
  $('transfer').onclick=()=>{
    const root=dialog('Перенос прогресса');
    root.append(elem('p','JSON включает код всех попыток и черновики. Импорт заменит данные этого браузера.'),
      button('Экспорт прогресса (JSON)',()=>{
        const a=elem('a');a.download='loop-progress.json';
        a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));
        a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
      }),button('Импорт прогресса (JSON)',()=>$('import').click()));
  };
  $('import').onchange=async e=>{
    const file=e.target.files[0];e.target.value='';if(!file)return;
    try{
      if(file.size>20000000)throw Error('Файл больше 20 МБ.');
      const next=validateState(JSON.parse(await file.text()));
      if(ctrl||!confirm('Заменить текущий прогресс?'))return;
      state=next;save();$('complete').checked=state.complete;select(task);$('modal').close();
    }catch(err){alert('Импорт отменён. '+err.message);}
  };
  select(bank.values().next().value);
  if(location.protocol==='file:')notice('Локальный просмотр: запуск и проверка доступны после публикации на Netlify.');
});
