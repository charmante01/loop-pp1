'use strict';

// Lab 8 — часть 1. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  const starter='#include <iostream>\n#include <vector>\nusing namespace std;\nint findMissing(const vector<int>& a) { return 0; }\nint main(){int n;cin>>n;vector<int>a(n);for(int&x:a)cin>>x;cout<<findMissing(a)<<\'\\n\';}\n';
  function make({id,title,description,input,output,limits,method,restored,headers,code,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? row.join(' ') : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:8,timeLimit:2,checker:'exact',template:id===804?starter:template,
      statement:[
        ...(restored ? ['> ⚠ условие восстановлено, может отличаться от оригинала eJudge'] : []),
        description, '## Входные данные',input, '## Выходные данные',output,
        '## Ограничения',limits,
        ...(method ? ['## Ограничение по методу',method+' Автоматически не проверяется.'] : [])
      ].join('\n\n'),
      solution:['#include <iostream>',...(headers||[]),'using namespace std;', ...(id===804?['int findMissing(const vector<int>& a){int x=(int)a.size();for(int i=0;i<(int)a.size();++i)x^=i^a[i];return x;}']:[]),'int main() {',
        ...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      tests
    };
  }
  registerProblems([
    make({
      id: 801,
      title: "Infinite?",
      description: "Сложите целые числа до конца ввода.",
      input: "Последовательность целых чисел, разделённых пробельными символами, без счётчика.",
      output: "Сумма. Для пустого ввода 0.",
      limits: "От 0 до 100 000 чисел; |число| ≤ 10⁹.",
      edges: [[1,2,3],[],[0],[-5,5],[1000000000,1000000000,1000000000],[-1000000000,-1000000000,-1000000000]],
      max: Array(100000).fill(1),
      code: ["vector<int>a;int x;while(cin>>x)a.push_back(x);long long s=0;for(int v:a)s+=v;cout<<s<<'\\n';"],
      restored: true,
      headers: ["#include <vector>"],
      method: "Сохраните числа в std::vector и храните сумму в long long.",
      pick: r=>Array.from({length:r(0,40)},()=>r(-10,10)),
      answer: a=>a.reduce((s,x)=>s+x,0)
    }),
    make({
      id: 802,
      title: "Infinite Min to Max",
      description: "Замените все вхождения общего минимума общим максимумом, сохранив порядок.",
      input: "Последовательность целых чисел до EOF, без счётчика.",
      output: "Изменённая последовательность одной строкой через пробел; если чисел нет, пустая строка.",
      limits: "От 0 до 100 000 чисел; |число| ≤ 10⁹.",
      edges: [[2,1,5,1],[],[7],[1,1],[1000000000,-1000000000,-1000000000],[0,-1,-2]],
      max: Array.from({length:100000},(_,i)=>i%2),
      code: ["vector<int>a;int x;while(cin>>x)a.push_back(x);if(!a.empty()){auto p=minmax_element(a.begin(),a.end());int lo=*p.first,hi=*p.second;for(size_t i=0;i<a.size();i++){if(i)cout<<' ';cout<<(a[i]==lo?hi:a[i]);}}cout<<'\\n';"],
      restored: true,
      headers: ["#include <vector>","#include <algorithm>"],
      method: "Используйте std::vector.",
      pick: r=>Array.from({length:r(0,40)},()=>r(-10,10)),
      answer: a=>{let l=Infinity,h=-Infinity;for(let x of a){l=Math.min(l,x);h=Math.max(h,x)}return a.map(x=>x===l?h:x).join(" ")}
    }),
    make({
      id: 803,
      title: "Pairs.",
      description: "Составьте пары из первого и последнего элементов, затем второго и предпоследнего и так далее. Средний непарный элемент пропустите.",
      input: "Последовательность целых чисел до EOF, без счётчика.",
      output: "Каждую пару выведите на отдельной строке как a b (два числа через пробел, не их сумму). Если пар нет, пустой вывод.",
      limits: "От 0 до 100 000 чисел; |число| ≤ 10⁹.",
      edges: [[1,2,3,4],[1,2,3],[],[7],[1000000000,-1000000000],[3,3,2,1,0]],
      max: Array.from({length:100000},(_,i)=>i%2),
      code: ["vector<int>a;int x;while(cin>>x)a.push_back(x);for(size_t i=0;i<a.size()/2;i++)cout<<a[i]<<' '<<a[a.size()-1-i]<<'\\n';if(a.size()<2)cout<<'\\n';"],
      restored: true,
      headers: ["#include <vector>"],
      method: "Храните последовательность в std::vector.",
      pick: r=>Array.from({length:r(0,40)},()=>r(-10,10)),
      answer: a=>Array.from({length:Math.floor(a.length/2)},(_,i)=>a[i]+" "+a[a.length-1-i]).join("\n")
    }),
    make({
      id: 804,
      title: "Find the lost number.",
      description: "Из чисел от 0 до n убрали ровно одно. Найдите его.",
      input: "Сначала n, затем n различных чисел в произвольном порядке.",
      output: "Одно потерянное число.",
      limits: "0 ≤ n ≤ 100 000; значения от 0 до n.",
      edges: [[4,0,3,2,4],[3,1,2,3],[0],[1,0],[1,1],[4,2,1,0,3]],
      max: [80000,...Array.from({length:80000},(_,i)=>i)],
      code: ["int n;cin>>n;vector<int>a(n);for(int&x:a)cin>>x;cout<<findMissing(a)<<'\\n';"],
      restored: true,
      headers: ["#include <vector>"],
      method: "Сохраните вход в std::vector; реализуйте int findMissing(const vector<int>& a).",
      pick: r=>{let n=r(0,80),x=r(0,n);return [n,...Array.from({length:n+1},(_,i)=>n-i).filter(i=>i!==x)]},
      answer: ([n,...a])=>n*(n+1)/2-a.reduce((s,x)=>s+x,0)
    }),
    make({
      id: 805,
      title: "Bob and Pillars.",
      description: "Для каждого отрезка посчитайте видимые столбы слева направо. Первый виден всегда. Следующий виден, только если строго выше всех предыдущих столбов этого отрезка.",
      input: "N Q, затем N высот, затем Q пар L R. Границы 1-индексные и включительные.",
      output: "Q строк с количеством видимых столбов.",
      limits: "1 ≤ N,Q ≤ 100 000; 1 ≤ высота ≤ 10⁹; 1 ≤ L ≤ R ≤ N.",
      edges: [[5,3,2,1,3,3,5,1,5,2,4,4,4],[3,1,4,4,4,1,3],[1,1,1000000000,1,1],[4,1,4,3,2,1,1,4],[4,1,1,2,3,4,1,4],[4,2,2,1,2,3,2,4,3,4]],
      max: [100000,1,...Array.from({length:100000},(_,i)=>i%9+1),1,100000],
      code: ["ios::sync_with_stdio(false);cin.tie(nullptr);int n,q;cin>>n>>q;vector<int>a(n),s;for(auto&x:a)cin>>x;const int k=18;vector<vector<int>>up(k,vector<int>(n+1,n));for(int i=n-1;i>=0;--i){while(!s.empty()&&a[s.back()]<=a[i])s.pop_back();if(!s.empty())up[0][i]=s.back();s.push_back(i);}for(int j=1;j<k;j++)for(int i=0;i<n;i++)up[j][i]=up[j-1][up[j-1][i]];while(q--){int l,r,ans=1;cin>>l>>r;--l;--r;for(int j=k-1;j>=0;j--)if(up[j][l]<=r){l=up[j][l];ans+=1<<j;}cout<<ans<<'\\n';}"],
      restored: true,
      headers: ["#include <vector>"],
      method: "Используйте std::vector. Для большого числа запросов найдите следующие строго бо́льшие столбы монотонным стеком и обработайте цепочки двоичными подъёмами.",
      pick: r=>{let n=r(1,30),q=r(1,15);return [n,q,...Array.from({length:n},()=>r(1,9)),...Array.from({length:q},()=>{let l=r(1,n);return [l,r(l,n)]}).flat()]},
      answer: ([n,q,...a])=>Array.from({length:q},(_,i)=>{let [l,r]=a.slice(n+i*2,n+i*2+2),m=0,c=0;for(let j=l-1;j<r;j++)if(a[j]>m){m=a[j];c++}return c;}).join("\n")
    })
  ]);
})();


'use strict';

// Lab 8 — часть 2. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  function make({id,title,description,input,output,limits,method,restored,headers,code,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? row.join(' ') : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:8,timeLimit:2,checker:id===807?'float':'exact',template,
      statement:[
        ...(restored ? ['> ⚠ условие восстановлено, может отличаться от оригинала eJudge'] : []),
        description, '## Входные данные',input, '## Выходные данные',output,
        '## Ограничения',limits,
        ...(method ? ['## Ограничение по методу',method+' Автоматически не проверяется.'] : [])
      ].join('\n\n'),
      solution:['#include <iostream>',...(headers||[]),'using namespace std;','int main() {',
        ...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      tests
    };
  }
  registerProblems([
    make({
      id: 806,
      title: "Most Frequent Element",
      description: "Найдите самое частое число. При равенстве частот возьмите меньшее.",
      input: "n, затем массив.",
      output: "Число с наибольшей частотой.",
      limits: "1 ≤ n ≤ 100; |элемент| ≤ 10⁹.",
      edges: [[4,3,2,3,2],[1,-1],[3,7,7,7],[4,-2,-2,1,1],[2,1000000000,-1000000000],[3,4,1,4]],
      max: [100,...Array(50).fill(1),...Array(50).fill(-1)],
      code: ["int n;cin>>n;vector<int>a(n);map<int,int>f;for(int&x:a){cin>>x;++f[x];}int best=0,ans=0;for(auto [x,k]:f)if(k>best){best=k;ans=x;}cout<<ans<<'\\n';"],
      restored: true,
      headers: ["#include <vector>","#include <map>"],
      method: "Используйте vector и карту частот map.",
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-100,100))]},
      answer: a=>{let m=new Map;for(let x of a.slice(1))m.set(x,(m.get(x)||0)+1);return [...m].sort((x,y)=>y[1]-x[1]||x[0]-y[0])[0][0];}
    }),
    make({
      id: 807,
      title: "GPA",
      description: "Для каждого курса сложите баллы двух аттестаций и экзамена, переведите итог в оценку 0…4 и найдите среднее с весами по кредитам. Шкала: 95→4.00; 90→3.67; 85→3.33; 80→3.00; 75→2.67; 70→2.33; 65→2.00; 60→1.67; 55→1.33; 50→1.00. Берите наибольший достигнутый порог. Ниже 50 принимайте 0.00 в этом упражнении; правила допуска, FX, пересдачи не моделируются.",
      input: "n, затем n строк a b f c: баллы двух аттестаций, экзамена и кредиты.",
      output: "Взвешенный GPA с тремя знаками после точки.",
      limits: "1 ≤ n ≤ 1000; 0 ≤ a,b ≤ 30; 0 ≤ f ≤ 40; 1 ≤ c ≤ 30.",
      edges: [[1,30,30,40,3],[2,30,30,30,1,10,10,30,3],[1,10,10,29,1],[1,20,20,10,1],[1,30,30,34,1],[1,30,30,35,1]],
      max: [1000,...Array.from({length:1000},(_,i)=>[30,30,i%41,30]).flat()],
      code: ["int n;cin>>n;map<int,int>scale{{0,0},{50,100},{55,133},{60,167},{65,200},{70,233},{75,267},{80,300},{85,333},{90,367},{95,400}};long long s=0,q=0;while(n--){int a,b,f,c;cin>>a>>b>>f>>c;s+=prev(scale.upper_bound(a+b+f))->second*c;q+=c;}cout<<fixed<<setprecision(3)<<static_cast<double>(s)/(100*q)<<'\\n';"],
      restored: true,
      headers: ["#include <map>","#include <iterator>","#include <iomanip>"],
      method: "Используйте std::map для таблицы порогов. Источник таблицы баллов ≥50: академическая политика КБТУ, §9, редакция 2025.",
      pick: r=>{let n=r(1,30);return [n,...Array.from({length:n},()=>[r(0,30),r(0,30),r(0,40),r(1,30)]).flat()]},
      answer: ([n,...a])=>{let s=0,c=0;for(let i=0;i<a.length;i+=4){let p=a[i]+a[i+1]+a[i+2],v=p<50?0:[100,133,167,200,233,267,300,333,367,400][Math.min(9,Math.floor((p-50)/5))];s+=v*a[i+3];c+=a[i+3];}return (s/(100*c)).toFixed(3);}
    }),
    make({
      id: 808,
      title: "Businessman or businesswoman.",
      description: "Найдите число минут, когда все магазины открыты одновременно. Открытие включительно, закрытие не включительно; переход через полночь допустим, совпадение времён означает 24 часа.",
      input: "n, затем n строк HH MM HH MM — открытие и закрытие.",
      output: "Количество минут общего времени работы за сутки.",
      limits: "1 ≤ n ≤ 1000; часы 0…23, минуты 0…59.",
      edges: [[2,9,0,18,0,10,0,12,0],[2,23,50,0,20,23,55,0,10],[2,0,0,0,0,9,0,9,1],[2,9,0,10,0,10,0,11,0],[2,0,0,1,0,2,0,3,0],[1,0,0,0,0]],
      max: [1000,...Array(4000).fill(0)],
      code: ["int n;cin>>n;vector<int>d(1441);auto add=[&](int a,int b){++d[a];--d[b];};for(int i=0;i<n;i++){int h,m,H,M;cin>>h>>m>>H>>M;int a=60*h+m,b=60*H+M;if(a==b)add(0,1440);else if(a<b)add(a,b);else{add(a,1440);add(0,b);}}int c=0,s=0;for(int i=0;i<1440;i++){c+=d[i];s+=c==n;}cout<<s<<'\\n';"],
      restored: true,
      headers: ["#include <vector>"],
      method: "Можно использовать разностный массив по минутам.",
      pick: r=>{let n=r(1,20);return [n,...Array.from({length:n},()=>[r(0,23),r(0,59),r(0,23),r(0,59)]).flat()]},
      answer: ([n,...a])=>Array.from({length:1440},(_,m)=>m).filter(m=>{for(let i=0;i<a.length;i+=4){let x=a[i]*60+a[i+1],y=a[i+2]*60+a[i+3];if(!(x===y||(x<y?m>=x&&m<y:m>=x||m<y)))return false;}return true;}).length
    }),
    make({
      id: 809,
      title: "Min",
      description: "Найдите минимум.",
      input: "n, затем целые числа.",
      output: "Минимальное число.",
      limits: "1 ≤ n ≤ 20; |число| ≤ 10⁹.",
      edges: [[3,5,2,8],[1,0],[2,-1000000000,1000000000],[3,5,5,5],[4,-3,-1,-2,-3],[3,9,2,1]],
      max: [20,...Array(19).fill(1),-1000000000],
      code: ["int n,x;set<int>s;cin>>n;while(n--){cin>>x;s.insert(x);}cout<<*s.begin()<<'\\n';"],
      restored: true,
      headers: ["#include <set>"],
      method: "Используйте std::set или std::map.",
      pick: r=>{let n=r(1,20);return [n,...Array.from({length:n},()=>r(-9,9))]},
      answer: a=>Math.min(...a.slice(1))
    }),
    make({
      id: 810,
      title: "196666.Set-freshman.",
      description: "Подсчитайте число различных положительных значений.",
      input: "n, затем n целых чисел.",
      output: "Количество различных чисел.",
      limits: "1 ≤ n ≤ 1000; 1 ≤ значение ≤ 10⁹.",
      edges: [[5,3,3,4,5,3],[1,1],[3,8,8,8],[2,1,1000000000],[4,1,2,3,4],[3,9,1,9]],
      max: [1000,...Array.from({length:1000},(_,i)=>i+1)],
      code: ["int n,x;set<int>s;cin>>n;while(n--){cin>>x;s.insert(x);}cout<<s.size()<<'\\n';"],
      restored: true,
      headers: ["#include <set>"],
      method: "Используйте std::set.",
      pick: r=>{let n=r(1,30);return [n,...Array.from({length:n},()=>r(1,10))]},
      answer: a=>new Set(a.slice(1)).size
    })
  ]);
})();

'use strict';

// Lab 8 — часть 3. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  function make({id,title,description,input,output,limits,method,restored,headers,code,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? row.join(' ') : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:8,timeLimit:2,checker:id===807?'float':'exact',template,
      statement:[
        ...(restored ? ['> ⚠ условие восстановлено, может отличаться от оригинала eJudge'] : []),
        description, '## Входные данные',input, '## Выходные данные',output,
        '## Ограничения',limits,
        ...(method ? ['## Ограничение по методу',method+' Автоматически не проверяется.'] : [])
      ].join('\n\n'),
      solution:['#include <iostream>',...(headers||[]),'using namespace std;','int main() {',
        ...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      tests
    };
  }
  registerProblems([
    make({
      id: 811,
      title: "Attendance.",
      description: "Подсчитайте различные фамилии с учётом регистра.",
      input: "n, затем n фамилий без пробелов.",
      output: "Количество разных фамилий.",
      limits: "1 ≤ n ≤ 100 000; фамилия — 1…50 букв ASCII.",
      edges: [[4,"Li","Kim","Li","Lee"],[1,"A"],[2,"A","a"],[2,"Li","Li"],[3,"A","B","C"],[3,"Aa","Ab","Aa"]],
      max: [100000,...Array(100000).fill("A")],
      code: ["int n;string x;set<string>s;cin>>n;while(n--){cin>>x;s.insert(x);}cout<<s.size()<<'\\n';"],
      restored: true,
      headers: ["#include <set>","#include <string>"],
      method: "Используйте std::set.",
      pick: r=>{let n=r(1,40);return [n,...Array.from({length:n},()=>["Ada","Li","Kim","Lee"][r(0,3)])]},
      answer: a=>new Set(a.slice(1)).size
    }),
    make({
      id: 812,
      title: "Newbie.",
      description: "Для каждой строки определите, встречалось ли значение раньше.",
      input: "n, затем n непустых ASCII-токенов без пробелов.",
      output: "YES для первого появления, NO для повторного. Каждый ответ на новой строке.",
      limits: "1 ≤ n ≤ 10 000; длина токена 1…30.",
      edges: [[4,"A","A","B","A"],[1,"x"],[2,"A","a"],[2,"1","1"],[2,"A","B"],[3,"aa","a","aa"]],
      max: [10000,...Array(10000).fill("A")],
      code: ["int n;string x;set<string>s;cin>>n;while(n--){cin>>x;cout<<(s.insert(x).second?\"YES\":\"NO\")<<'\\n';}"],
      restored: true,
      headers: ["#include <set>","#include <string>"],
      method: "Используйте std::set.",
      pick: r=>{let n=r(1,40);return [n,...Array.from({length:n},()=>["Ada","Li","Kim","Lee"][r(0,3)])]},
      answer: a=>{let s=new Set;return a.slice(1).map(x=>{let y=s.has(x);s.add(x);return y?"NO":"YES"}).join("\n");}
    }),
    make({
      id: 813,
      title: "Boris and Passwords.",
      description: "Оставьте только различные пароли с хотя бы одной буквой A…Z, одной a…z и одной цифрой 0…9.",
      input: "n, затем n ASCII-токенов без пробелов.",
      output: "Сначала число подходящих различных паролей, затем сами пароли по одному на строке лексикографически с учётом регистра.",
      limits: "1 ≤ n ≤ 1000; длина 1…50.",
      edges: [[4,"Ab1","Ab1","a1","aA2"],[3,"123","abc","ABC"],[1,"Aa0"],[2,"bB2","aA1"],[2,"Aa-1","aa-1"],[2,"0zZ","0Zz"]],
      max: [1000,...Array.from({length:1000},(_,i)=>"Aa"+i)],
      code: ["int n;string x;set<string>s;cin>>n;while(n--){cin>>x;bool l=false,u=false,d=false;for(char c:x){l|=c>='a'&&c<='z';u|=c>='A'&&c<='Z';d|=c>='0'&&c<='9';}if(l&&u&&d)s.insert(x);}cout<<s.size()<<'\\n';for(auto&x:s)cout<<x<<'\\n';"],
      restored: true,
      headers: ["#include <set>","#include <string>"],
      method: "Используйте std::set.",
      pick: r=>{let n=r(1,30);return [n,...Array.from({length:n},()=>["Aa0","123","Xx0","aaa"][r(0,3)])]},
      answer: a=>{let b=[...new Set(a.slice(1).filter(s=>/[A-Z]/.test(s)&&/[a-z]/.test(s)&&/[0-9]/.test(s)))].sort();return [b.length,...b].join("\n");}
    }),
    make({
      id: 814,
      title: "Addition",
      description: "Найдите число различных сумм соседних элементов.",
      input: "n, затем n целых чисел.",
      output: "Количество различных сумм. При n ≤ 1 это 0.",
      limits: "0 ≤ n < 100 000; |элемент| ≤ 10⁹.",
      edges: [[4,1,2,1,5],[1,9],[0],[2,1000000000,1000000000],[3,1,-1,1],[3,-2,-2,-2]],
      max: [99999,...Array.from({length:99999},(_,i)=>i%3)],
      code: ["int n;long long last=0,x;cin>>n;set<long long>s;for(int i=0;i<n;i++){cin>>x;if(i)s.insert(last+x);last=x;}cout<<s.size()<<'\\n';"],
      restored: true,
      headers: ["#include <set>"],
      method: "Храните суммы в std::set<long long>.",
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-100,100))]},
      answer: a=>new Set(a.slice(2).map((x,i)=>a[i+1]+x)).size
    }),
    make({
      id: 815,
      title: "Max map",
      description: "Найдите максимальное число.",
      input: "n, затем n целых.",
      output: "Максимум массива.",
      limits: "1 ≤ n ≤ 20; |элемент| ≤ 10⁹.",
      edges: [[3,1,2,1],[1,-3],[2,-1000000000,1000000000],[4,8,8,8,8],[3,-2,-1,-3],[1,0]],
      max: [20,...Array(19).fill(0),1000000000],
      code: ["int n,x;map<int,int>m;cin>>n;while(n--){cin>>x;++m[x];}cout<<m.rbegin()->first<<'\\n';"],
      restored: true,
      headers: ["#include <map>"],
      method: "Используйте std::map.",
      pick: r=>{let n=r(1,20);return [n,...Array.from({length:n},()=>r(-9,9))]},
      answer: a=>Math.max(...a.slice(1))
    })
  ]);
})();

'use strict';

// Lab 8 — часть 4. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  function make({id,title,description,input,output,limits,method,restored,headers,code,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? row.join(' ') : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:8,timeLimit:2,checker:id===807?'float':'exact',template,
      statement:[
        ...(restored ? ['> ⚠ условие восстановлено, может отличаться от оригинала eJudge'] : []),
        description, '## Входные данные',input, '## Выходные данные',output,
        '## Ограничения',limits,
        ...(method ? ['## Ограничение по методу',method+' Автоматически не проверяется.'] : [])
      ].join('\n\n'),
      solution:['#include <iostream>',...(headers||[]),'using namespace std;','int main() {',
        ...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      tests
    };
  }
  registerProblems([
    make({
      id: 816,
      title: "2'nd min",
      description: "Найдите второе по возрастанию различное число.",
      input: "n, затем n целых чисел.",
      output: "Второе различное значение или 0, если все числа одинаковы.",
      limits: "2 ≤ n ≤ 30; |элемент| ≤ 10⁹.",
      edges: [[3,2,1,1],[2,1,1],[2,-1000000000,1000000000],[3,-1,0,-2],[2,-1,0],[4,1,3,3,5]],
      max: [30,...Array(29).fill(-1),2],
      code: ["int n,x;map<int,int>m;cin>>n;while(n--){cin>>x;++m[x];}cout<<(m.size()<2?0:(++m.begin())->first)<<'\\n';"],
      restored: true,
      headers: ["#include <map>"],
      method: "Используйте карту частот.",
      pick: r=>{let n=r(2,30);return [n,...Array.from({length:n},()=>r(-9,9))]},
      answer: a=>[...new Set(a.slice(1))].sort((a,b)=>a-b)[1]??0
    }),
    make({
      id: 817,
      title: "76940.Contacts",
      description: "Подсчитайте номера, которые встретились ровно три раза.",
      input: "n, затем n телефонных номеров как токены без пробелов.",
      output: "Число различных номеров с частотой 3.",
      limits: "1 ≤ n ≤ 1000; длина каждого номера ровно 14 символов.",
      edges: [[3,"+7000000000000","+7000000000000","+7000000000000"],[1,"00000000000000"],[4,"00000000000000","00000000000000","00000000000000","00000000000000"],[3,"00000000000000","00000000000000","00000000000001"],[3,"00111111111111","00111111111111","00111111111111"],[2,"00000000000000","00000000000001"]],
      max: [1000,...Array.from({length:1000},(_,i)=>String(Math.floor(i/3)).padStart(14,"0"))],
      code: ["int n,ans=0;string s;map<string,int>m;cin>>n;while(n--){cin>>s;++m[s];}for(auto&x:m)ans+=x.second==3;cout<<ans<<'\\n';"],
      restored: true,
      headers: ["#include <map>","#include <string>"],
      method: "Храните номера строками и считайте частоты через map.",
      pick: r=>{let n=r(1,20);return [n,...Array.from({length:n},()=>String(r(0,5)).padStart(14,"0"))]},
      answer: a=>{let m=new Map;for(let s of a.slice(1))m.set(s,(m.get(s)||0)+1);return [...m.values()].filter(x=>x===3).length;}
    }),
    make({
      id: 818,
      title: "76941.Strings",
      description: "Для каждого уникального слова укажите позицию его первого появления.",
      input: "n, затем n непустых ASCII-слов без пробелов.",
      output: "По одной строке слово и индекс с 1 через пробел; слова по лексикографическому порядку с учётом регистра.",
      limits: "1 ≤ n ≤ 20; длина слова 1…50.",
      edges: [[4,"B","A","B","A"],[1,"a"],[2,"A","a"],[2,"X","X"],[2,"z","A"],[3,"aaa","a","aa"]],
      max: [20,...Array.from({length:20},(_,i)=>String.fromCharCode(90-i))],
      code: ["int n;string s;map<string,int>m;cin>>n;for(int i=1;i<=n;i++){cin>>s;m.emplace(s,i);}for(auto&x:m)cout<<x.first<<' '<<x.second<<'\\n';"],
      restored: true,
      headers: ["#include <map>","#include <string>"],
      method: "Используйте std::map.",
      pick: r=>{let n=r(1,20);return [n,...Array.from({length:n},()=>String.fromCharCode(r(65,73)))]},
      answer: a=>{let x=a.slice(1);return [...new Set(x)].sort().map(s=>s+" "+(x.indexOf(s)+1)).join("\n");}
    }),
    make({
      id: 819,
      title: "76938.Aida and korean serials",
      description: "Сложите количества по каждому имени.",
      input: "n, затем n пар: одно ASCII-слово и целое количество.",
      output: "Имя и сумма через пробел, одна строка на имя в лексикографическом порядке.",
      limits: "1 ≤ n ≤ 100; имя 1…50 символов; количество 0…10⁹.",
      edges: [[3,"Ann",5,"Bob",2,"Ann",7],[1,"A",0],[2,"a",1,"A",1],[3,"Li",1000000000,"Li",1000000000,"Li",1000000000],[2,"x",0,"x",0],[2,"z",0,"a",1]],
      max: [100,...Array.from({length:100},()=>["A",1000000000]).flat()],
      code: ["int n;string x;long long k;map<string,long long>m;cin>>n;while(n--){cin>>x>>k;m[x]+=k;}for(auto&x:m)cout<<x.first<<' '<<x.second<<'\\n';"],
      restored: true,
      headers: ["#include <map>","#include <string>"],
      method: "Используйте std::map и long long для сумм.",
      pick: r=>{let n=r(1,20);return [n,...Array.from({length:n},()=>["abc"[r(0,2)],r(0,10)]).flat()]},
      answer: a=>{let m=new Map;for(let i=1;i<a.length;i+=2)m.set(a[i],(m.get(a[i])||0)+a[i+1]);return [...m.keys()].sort().map(x=>x+" "+m.get(x)).join("\n");}
    }),
    make({
      id: 820,
      title: "MongoDB.",
      description: "Обработайте команды словаря. set сохраняет или заменяет значение, get возвращает текущее значение.",
      input: "q, затем команды set key value или get key. Ключи и значения — токены без пробелов.",
      output: "На каждый get — значение или NOT FOUND, по одному ответу на строку. Для set ничего не выводите.",
      limits: "1 ≤ q ≤ 10 000; токены длиной 1…30.",
      edges: [[5,"set","x","one","get","x","set","x","two","get","x","get","y"],[1,"get","absent"],[1,"set","x","1"],[2,"set","a","0","get","a"],[2,"get","x","get","x"],[2,"set","A","v","get","a"]],
      max: [10000,...Array.from({length:10000},(_,i)=>i%2?["get","a"]:["set","a",String(i)]).flat()],
      code: ["int n;string op,k,v;map<string,string>m;cin>>n;bool any=false;while(n--){cin>>op>>k;if(op==\"set\"){cin>>v;m[k]=v;}else{any=true;auto it=m.find(k);cout<<(it==m.end()?\"NOT FOUND\":it->second)<<'\\n';}}if(!any)cout<<'\\n';"],
      restored: true,
      headers: ["#include <map>","#include <string>"],
      method: "Используйте std::map.",
      pick: r=>{let q=r(1,20);return [q,...Array.from({length:q},()=>r(0,1)?["set","ab"[r(0,1)],String(r(0,99))]:["get","abc"[r(0,2)]]).flat()]},
      answer: a=>{let m=new Map,s=[];for(let i=1;i<a.length;){let k=a[i++],x=a[i++];if(k==="set")m.set(x,a[i++]);else s.push(m.get(x)??"NOT FOUND");}return s.join("\n");}
    })
  ]);
})();

'use strict';

// Lab 8 — часть 5. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  function make({id,title,description,input,output,limits,method,restored,headers,code,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? row.join(' ') : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:8,timeLimit:2,checker:id===807?'float':'exact',template,
      statement:[
        ...(restored ? ['> ⚠ условие восстановлено, может отличаться от оригинала eJudge'] : []),
        description, '## Входные данные',input, '## Выходные данные',output,
        '## Ограничения',limits,
        ...(method ? ['## Ограничение по методу',method+' Автоматически не проверяется.'] : [])
      ].join('\n\n'),
      solution:['#include <iostream>',...(headers||[]),'using namespace std;','int main() {',
        ...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      tests
    };
  }
  registerProblems([
    make({
      id: 821,
      title: "Set Intersection",
      description: "Найдите значения, встречающиеся в обоих массивах. Повторы не учитывайте.",
      input: "n m, затем n элементов первого массива и m элементов второго.",
      output: "На первой строке размер пересечения; на второй значения по возрастанию через пробел (пустая, если пересечение пустое).",
      limits: "0 ≤ n,m ≤ 100 000; |элемент| ≤ 10⁹.",
      edges: [[3,3,1,2,2,2,3,1],[1,1,1,2],[0,0],[0,1,0],[2,2,-1000000000,1000000000,1000000000,-1000000000],[2,2,7,7,7,7]],
      max: [100000,100000,...Array(200000).fill(1)],
      code: ["int n,m,x;cin>>n>>m;set<int>a,b;while(n--){cin>>x;a.insert(x);}while(m--){cin>>x;if(a.count(x))b.insert(x);}cout<<b.size()<<'\\n';bool first=true;for(int v:b){if(!first)cout<<' ';first=false;cout<<v;}cout<<'\\n';"],
      restored: true,
      headers: ["#include <set>"],
      method: "Используйте std::set.",
      pick: r=>{let n=r(0,30),m=r(0,30);return [n,m,...Array.from({length:n+m},()=>r(-9,9))]},
      answer: ([n,m,...a])=>{let s=new Set(a.slice(n)),v=[...new Set(a.slice(0,n))].filter(x=>s.has(x)).sort((a,b)=>a-b);return v.length+"\n"+v.join(" ");}
    }),
    make({
      id: 822,
      title: "Frequency Table",
      description: "Выведите, сколько раз встречается каждое различное число.",
      input: "n, затем массив.",
      output: "По одной строке значение и его частота через пробел; значения по возрастанию. Без заголовка.",
      limits: "1 ≤ n ≤ 100 000; |элемент| ≤ 10⁹.",
      edges: [[4,3,1,3,1],[1,0],[3,-1,0,1],[2,-1000000000,1000000000],[3,7,7,7],[3,2,-3,2]],
      max: [100000,...Array.from({length:100000},(_,i)=>i%3)],
      code: ["int n,x;cin>>n;map<int,int>m;while(n--){cin>>x;++m[x];}for(auto [v,k]:m)cout<<v<<' '<<k<<'\\n';"],
      restored: true,
      headers: ["#include <map>"],
      method: "Используйте std::map для частот.",
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-100,100))]},
      answer: a=>{let m=new Map;for(let x of a.slice(1))m.set(x,(m.get(x)||0)+1);return [...m].sort((x,y)=>x[0]-y[0]).map(x=>x.join(" ")).join("\n");}
    }),
    make({
      id: 823,
      title: "Sort and Distinct",
      description: "Отсортируйте массив, сохранив повторы, и подсчитайте различные значения.",
      input: "n, затем n целых чисел.",
      output: "Отсортированный массив через пробел на первой строке, число различных значений на второй.",
      limits: "1 ≤ n ≤ 100 000; |элемент| ≤ 10⁹.",
      edges: [[4,3,1,3,1],[1,0],[3,-1,0,1],[2,-1000000000,1000000000],[3,7,7,7],[3,2,-3,2]],
      max: [100000,...Array.from({length:100000},(_,i)=>i%3)],
      code: ["int n;cin>>n;vector<int>a(n);for(int&x:a)cin>>x;sort(a.begin(),a.end());int d=0;for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[i];if(i==0||a[i]!=a[i-1])++d;}cout<<'\\n'<<d<<'\\n';"],
      restored: true,
      headers: ["#include <vector>","#include <algorithm>"],
      method: "Используйте std::vector и std::sort. Различные значения можно подсчитать за один проход по отсортированному массиву.",
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-100,100))]},
      answer: a=>{let b=a.slice(1).sort((x,y)=>x-y);return b.join(" ")+"\n"+new Set(b).size;}
    })
  ]);
})();
