'use strict';
window.createEditor = (area, toggle, onSave, submit) => {
  const snippets={
    using:'using namespace std;', '#inc':'#include <bits/stdc++.h>',
    main:'int main() {\n    |\n    return 0;\n}',fori:'for (int i = 0; i < n; i++) {\n    |\n}',
    forr:'for (auto &x : |) {}',while:'while (|) {}',if:'if (|) {}',
    vi:'vector<int> ',vll:'vector<long long> ',cinn:'int n;\ncin >> n;',
    fastio:'ios::sync_with_stdio(false);\ncin.tie(nullptr);',sortv:'sort(v.begin(), v.end());',
    cmp:'[](const auto &a, const auto &b) { return |; }'
  };
  const words=['long long',...'int long double char bool string void return if else for while do break continue const auto struct class namespace using true false nullptr sizeof static unsigned signed float short switch case default public private protected typedef enum template typename try catch throw new delete inline constexpr override virtual this include std cout cin endl getline vector set map unordered_map unordered_set pair stack queue deque priority_queue sort reverse min max swap abs sqrt pow lower_bound upper_bound push_back pop_back size empty begin end insert erase count find front back top push pop fixed setprecision stringstream to_string stoi isdigit isalpha isupper islower toupper tolower gcd accumulate array list make_pair emplace_back resize clear length substr first second main ios sync_with_stdio tie <iostream> <vector> <bits/stdc++.h> <string> <algorithm>'.split(' ')];
  const pairs={'(':')','[':']','{':'}','"':'"',"'":"'"};
  const mirror=document.createElement('div'), menu=document.createElement('div');
  mirror.className='mirror'; menu.className='suggestions';menu.hidden=true;
  document.body.append(mirror,menu);
  const gutter=document.getElementById('gutter'),pos=document.getElementById('position');
  let choices=[], chosen=0, start=0;
  const hide=()=>{menu.hidden=true;};
  const previous=()=>area.value.slice(0,area.selectionStart);
  const indent=()=>previous().split('\n').pop().match(/^[ \t]*/)[0];
  function update() {
    const left=previous().split('\n');
    pos.textContent='Стр '+left.length+' : '+(left.at(-1).length+1);
    const n=area.value.split('\n').length;
    if (Number(gutter.dataset.n)!==n) {
      gutter.dataset.n=n;
      gutter.textContent=Array.from({length:n},(_,i)=>i+1).join('\n');
    }
    gutter.scrollTop=area.scrollTop;
  }
  function insert(text,a=area.selectionStart,b=area.selectionEnd,offset=text.length) {
    hide();
    area.setRangeText(text,a,b,'end');
    area.setSelectionRange(a+offset,a+offset);
    const y=previous().split('\n').length*parseFloat(getComputedStyle(area).lineHeight)+20;
    if (y>area.scrollTop+area.clientHeight) area.scrollTop=y-area.clientHeight;
    update();onSave();
  }
  function place(){
    const css=getComputedStyle(area), r=area.getBoundingClientRect();
    for (const k of ['font','fontSize','fontFamily','lineHeight','letterSpacing','padding','tabSize','whiteSpace','wordSpacing'])
      mirror.style[k]=css[k];
    mirror.style.width=area.clientWidth+'px';
    mirror.textContent=previous();
    const mark=document.createElement('span');mark.textContent='\u200b';mirror.append(mark);
    const x=r.left+mark.offsetLeft-area.scrollLeft, y=r.top+mark.offsetTop-area.scrollTop;
    const below=y+parseFloat(css.lineHeight)+3;
    menu.style.left=Math.max(5,Math.min(x,innerWidth-menu.offsetWidth-6))+'px';
    menu.style.top=Math.max(4,below+menu.offsetHeight>innerHeight?y-menu.offsetHeight-2:below)+'px';
  }
  function accept(){
    const item=choices[chosen];
    const body=item.snippet?snippets[item.name].replaceAll('\n','\n'+indent()):item.name;
    insert(body.replace('|',''),start,area.selectionStart,body.includes('|')?body.indexOf('|'):body.length);
    area.focus();
  }
  function highlight(){
    Array.from(menu.children).forEach((x,i)=>x.classList.toggle('current',i===chosen));
    menu.children[chosen]?.scrollIntoView({block:'nearest'});
  }
  function suggest(){
    hide();
    if(!toggle.checked || area.selectionStart!==area.selectionEnd) return;
    const prefix=previous().match(/(?:#[\w]*|<?[\w]+|<)$/)?.[0];
    if(!prefix || prefix.length<2) return;
    start=area.selectionStart-prefix.length;
    const ids=(area.value.slice(0,start)+' '+area.value.slice(area.selectionEnd)).match(/[a-zA-Z_]\w*/g)||[];
    const items=[...Object.keys(snippets).map(name=>({name,snippet:true})),
      ...[...new Set([...ids,...words])].filter(name=>name!==prefix).map(name=>({name}))];
    const lower=prefix.toLowerCase();
    choices=items.filter(x=>x.name.toLowerCase().startsWith(lower))
      .sort((a,b)=>Number(b.name.startsWith(prefix))-Number(a.name.startsWith(prefix))).slice(0,8);
    if(!choices.length) return;
    menu.replaceChildren();
    choices.forEach((item,i)=>{
      const option=document.createElement('button'), type=document.createElement('small');
      option.textContent=item.name;type.textContent=item.snippet?'snippet':'C++';option.append(type);
      option.onmousedown=e=>e.preventDefault();
      option.onclick=()=>{chosen=i;accept();};menu.append(option);
    });
    chosen=0;menu.hidden=false;highlight();place();
  }
  area.addEventListener('keydown',e=>{
    if(e.isComposing) return;
    const key=e.key,a=area.selectionStart,b=area.selectionEnd,s=area.value, next=s[b], before=s[a-1];
    const stop=()=>e.preventDefault();
    if(e.ctrlKey||e.metaKey){
      hide();
      if(key==='Enter'){stop();submit();}
      if(key==='/'||e.code==='Slash'){
        stop();
        const i=previous().lastIndexOf('\n')+1,line=s.slice(i).split('\n')[0];
        const at=i+line.match(/^\s*/)[0].length, off=s.startsWith('//',at);
        const len=off?(s.startsWith('// ',at)?3:2):0;
        insert(off?'':'// ',at,at+len);
        const p=a<at?a:Math.max(at,a+(off?-len:3)); area.setSelectionRange(p,p);update();
      }
      return;
    }
    if(!menu.hidden){
      if(['ArrowUp','ArrowDown'].includes(key)){stop();chosen=(chosen+(key==='ArrowUp'?-1:1)+choices.length)%choices.length;highlight();return;}
      if(key==='Enter'||key==='Tab'){stop();accept();return;}
      if(key==='Escape'){stop();hide();return;}
      if(key.length>1) hide();
    }
    if(key==='Tab'){stop();insert('    ');}
    else if(key==='Enter'){
      stop();const pad=indent(), line='\n'+pad+(before==='{'?'    ':'');
      insert(line+(before==='{'&&next==='}'?'\n'+pad+'}':''),
        a,b+(before==='{'&&next==='}'?1:0),line.length);
    }else if(a===b && key===next && Object.values(pairs).includes(key)){
      stop();area.setSelectionRange(a+1,a+1);update();hide();
    }else if(Object.hasOwn(pairs,key) && before!=='\\'){
      stop();insert(key+s.slice(a,b)+pairs[key],a,b,b-a+1);
    }else if(key==='Backspace' && a===b && next && pairs[before]===next){
      stop();insert('',a-1,b+1);
    }
  });
  area.oninput=e=>{update();onSave();if(!e.isComposing && !e.inputType?.startsWith('delete')) suggest();else hide();};
  area.onkeyup=update;area.onclick=()=>{hide();update();};
  area.onscroll=()=>{gutter.scrollTop=area.scrollTop;hide();};
  area.onblur=hide;window.addEventListener('resize',hide);window.addEventListener('scroll',hide);
  toggle.onchange=()=>{hide();onSave();};
  return {load(value){hide();area.value=value;area.setSelectionRange(0,0);area.scrollTop=area.scrollLeft=0;update();}};
};
