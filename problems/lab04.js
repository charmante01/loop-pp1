'use strict';

// Lab 4 — часть 1. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:4,timeLimit:2,checker:'exact',template,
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
      id: 401,
      title: "Sum of an array",
      description: "Найдите сумму всех элементов.",
      input: "n, затем n целых чисел.",
      output: "Сумма элементов.",
      limits: "1 ≤ n ≤ 100 000; −10⁹ ≤ элемент ≤ 10⁹.",
      edges: [[1,0],[3,-1,0,3],[3,1000000000,1000000000,1000000000],[3,-1000000000,-1000000000,-1000000000],[2,1000000000,-1000000000],[1,-1]],
      max: [100000,...Array.from({length:100000},(_,i)=>1)],
      code: ["int n;cin>>n;","long long sum=0,x;while(n--){cin>>x;sum+=x;}cout<<sum<<'\\n';"],
      method: "Храните сумму в long long.",
      pick: r=>{const n=r(1,40);return [n,...Array.from({length:n},()=>r(-1000,1000))]},
      answer: row=>row.slice(1).reduce((a,b)=>a+b,0)
    }),
    make({
      id: 402,
      title: "Oddlover",
      description: "Выведите только нечётные элементы. Сохраните исходный порядок, включая повторы.",
      input: "n, затем n целых положительных чисел.",
      output: "Нечётные элементы в одной строке через пробел. Если их нет, выведите пустую строку.",
      limits: "1 ≤ n ≤ 100 000; 1 ≤ элемент ≤ 10⁹.",
      edges: [[6,5,2,5,3,6,1],[3,2,4,6],[1,1],[1,1000000000],[2,999999999,999999997],[513,1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43,45,47,49,51,53,55,57,59,61,63,65,67,69,71,73,75,77,79,81,83,85,87,89,91,93,95,97,99,101,103,105,107,109,111,113,115,117,119,121,123,125,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,255,257,259,261,263,265,267,269,271,273,275,277,279,281,283,285,287,289,291,293,295,297,299,301,303,305,307,309,311,313,315,317,319,321,323,325,327,329,331,333,335,337,339,341,343,345,347,349,351,353,355,357,359,361,363,365,367,369,371,373,375,377,379,381,383,385,387,389,391,393,395,397,399,401,403,405,407,409,411,413,415,417,419,421,423,425,427,429,431,433,435,437,439,441,443,445,447,449,451,453,455,457,459,461,463,465,467,469,471,473,475,477,479,481,483,485,487,489,491,493,495,497,499,501,503,505,507,509,511,513,515,517,519,521,523,525,527,529,531,533,535,537,539,541,543,545,547,549,551,553,555,557,559,561,563,565,567,569,571,573,575,577,579,581,583,585,587,589,591,593,595,597,599,601,603,605,607,609,611,613,615,617,619,621,623,625,627,629,631,633,635,637,639,641,643,645,647,649,651,653,655,657,659,661,663,665,667,669,671,673,675,677,679,681,683,685,687,689,691,693,695,697,699,701,703,705,707,709,711,713,715,717,719,721,723,725,727,729,731,733,735,737,739,741,743,745,747,749,751,753,755,757,759,761,763,765,767,769,771,773,775,777,779,781,783,785,787,789,791,793,795,797,799,801,803,805,807,809,811,813,815,817,819,821,823,825,827,829,831,833,835,837,839,841,843,845,847,849,851,853,855,857,859,861,863,865,867,869,871,873,875,877,879,881,883,885,887,889,891,893,895,897,899,901,903,905,907,909,911,913,915,917,919,921,923,925,927,929,931,933,935,937,939,941,943,945,947,949,951,953,955,957,959,961,963,965,967,969,971,973,975,977,979,981,983,985,987,989,991,993,995,997,999,1001,1003,1005,1007,1009,1011,1013,1015,1017,1019,1021,1023,1025]],
      max: [100000,...Array.from({length:100000},(_,i)=>i===0||i===99999?999999999:2)],
      code: ["int n;cin>>n;","bool first=true;while(n--){int x;cin>>x;if(x%2){if(!first)cout<<' ';cout<<x;first=false;}}cout<<'\\n';"],
      restored: true,
      pick: r=>{const n=r(1,40);return [n,...Array.from({length:n},()=>r(1,1000))]},
      answer: row=>row.slice(1).filter(x=>x%2!==0).join(" ")
    }),
    make({
      id: 403,
      title: "Positive numbers",
      description: "Подсчитайте элементы, которые строго больше нуля.",
      input: "n, затем n целых чисел.",
      output: "Количество положительных элементов.",
      limits: "1 ≤ n ≤ 100 000; −10⁹ ≤ элемент ≤ 10⁹.",
      edges: [[1,0],[4,0,-3,2,8],[3,-1,-2,0],[2,1000000000,-1000000000],[1,-1000000000],[3,1,1,1]],
      max: [100000,...Array.from({length:100000},(_,i)=>i%3-1)],
      code: ["int n;cin>>n;","int answer=0;while(n--){int x;cin>>x;answer+=x>0;}cout<<answer<<'\\n';"],
      pick: r=>{const n=r(1,40);return [n,...Array.from({length:n},()=>r(-1000,1000))]},
      answer: row=>row.slice(1).filter(x=>x>0).length
    }),
    make({
      id: 404,
      title: "Maximum in an array",
      description: "Найдите максимальный элемент.",
      input: "n, затем n целых чисел.",
      output: "Максимум последовательности.",
      limits: "1 ≤ n ≤ 100 000; −10⁹ ≤ элемент ≤ 10⁹.",
      edges: [[1,-1000000000],[3,-8,-1,-7],[4,3,1,3,0],[2,-1000000000,1000000000],[1,0],[3,3,2,1]],
      max: [100000,...Array.from({length:100000},(_,i)=>i===99999?1000000000:0)],
      code: ["int n;cin>>n;","int best;cin>>best;for(int i=1;i<n;++i){int x;cin>>x;if(x>best)best=x;}cout<<best<<'\\n';"],
      restored: true,
      pick: r=>{const n=r(1,40);return [n,...Array.from({length:n},()=>r(-1000,1000))]},
      answer: row=>row.slice(1).reduce((a,b)=>Math.max(a,b),-Infinity)
    }),
    make({
      id: 405,
      title: "Position of the maximum",
      description: "Найдите позицию первого максимального элемента. Нумерация с 1.",
      input: "n, затем n целых чисел.",
      output: "Индекс первого вхождения максимума.",
      limits: "1 ≤ n ≤ 100 000; −10⁹ ≤ элемент ≤ 10⁹.",
      edges: [[1,5],[4,2,7,7,0],[3,-5,-3,-1],[3,5,5,5],[2,1000000000,-1000000000],[2,-1000000000,1000000000]],
      max: [100000,...Array.from({length:100000},(_,i)=>i===99998||i===99999?1000000000:-1)],
      code: ["int n;cin>>n;","int best,pos=1;cin>>best;for(int i=2;i<=n;++i){int x;cin>>x;if(x>best){best=x;pos=i;}}cout<<pos<<'\\n';"],
      restored: true,
      pick: r=>{const n=r(1,40);return [n,...Array.from({length:n},()=>r(-1000,1000))]},
      answer: row=>{let p=1;for(let i=2;i<row.length;i++)if(row[i]>row[p])p=i;return p;}
    })
  ]);
})();

'use strict';

// Lab 4 — часть 2. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:4,timeLimit:2,checker:'exact',template,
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
      id: 406,
      title: "MaxToMin",
      description: "Замените каждый максимум минимумом. Если все элементы равны, массив не изменится.",
      input: "n, затем массив.",
      output: "Результат одной строкой через пробел.",
      limits: "1 ≤ n ≤ 100 000; |элемент| ≤ 10⁹.",
      edges: [[4,9,1,9,3],[3,7,7,7],[1,0],[3,-2,-3,-2],[2,-1000000000,1000000000],[3,1,2,3]],
      max: [100000,...Array.from({length:100000},(_,i)=>i%2)],
      code: ["int n;cin>>n;vector<int>a(n);for(int& x:a)cin>>x;auto [l,h]=minmax_element(a.begin(),a.end());int lo=*l,hi=*h;for(int i=0;i<n;i++){if(i)cout<<' ';cout<<(a[i]==hi?lo:a[i]);}cout<<'\\n';"],
      restored: true,
      headers: ["#include <vector>","#include <algorithm>"],
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-100,100))]},
      answer: row=>{let a=row.slice(1),lo=Infinity,hi=-Infinity;for(const x of a){lo=Math.min(lo,x);hi=Math.max(hi,x)}return a.map(x=>x===hi?lo:x).join(" ")}
    }),
    make({
      id: 407,
      title: "Sum from l to r",
      description: "Сложите элементы от l до r включительно. Позиции начинаются с 1.",
      input: "n, l, r, затем n целых чисел.",
      output: "Сумма на отрезке.",
      limits: "1 ≤ l ≤ r ≤ n ≤ 100 000; |элемент| ≤ 10⁹.",
      edges: [[4,2,3,9,1,2,7],[1,1,1,-2],[3,1,3,1000000000,1000000000,1000000000],[4,1,1,5,4,3,2],[3,2,2,1,-2,3],[3,1,3,-2,0,2]],
      max: [100000,1,100000,...Array(100000).fill(1)],
      code: ["int n,l,r;cin>>n>>l>>r;long long s=0,x;for(int i=1;i<=n;++i){cin>>x;if(i>=l&&i<=r)s+=x;}cout<<s<<'\\n';"],
      restored: true,
      method: "Для суммы используйте long long.",
      pick: r=>{const n=r(1,30),l=r(1,n);return [n,l,r(l,n),...Array.from({length:n},()=>r(-10,10))]},
      answer: ([n,l,r,...a])=>a.slice(l-1,r).reduce((s,x)=>s+x,0)
    }),
    make({
      id: 408,
      title: "Second Largest",
      description: "Найдите второй по величине элемент среди различных значений.",
      input: "n, затем массив.",
      output: "Второе различное по величине значение.",
      limits: "2 ≤ n ≤ 1000; |элемент| ≤ 10⁹; есть минимум два различных значения.",
      edges: [[4,5,5,2,1],[2,-1,-2],[2,1000000000,-1000000000],[3,0,0,1],[3,8,-8,8],[4,-1,-1,-2,-3]],
      max: [1000,...Array(998).fill(5),2,1],
      code: ["int n;cin>>n;set<int,greater<int>>s;while(n--){int x;cin>>x;s.insert(x);}cout<<*next(s.begin())<<'\\n';"],
      restored: true,
      headers: ["#include <set>","#include <iterator>","#include <functional>"],
      pick: r=>[8,...Array.from({length:6},()=>r(-9,9)),-10,10],
      answer: row=>[...new Set(row.slice(1))].sort((a,b)=>b-a)[1]
    }),
    make({
      id: 409,
      title: "Reverse elements from l to r",
      description: "Разверните только отрезок с l по r включительно. Позиции начинаются с 1.",
      input: "n, l, r, затем массив.",
      output: "Весь массив после изменений в одной строке через пробел.",
      limits: "1 ≤ l ≤ r ≤ n ≤ 100 000; |элемент| ≤ 10⁹.",
      edges: [[5,2,4,1,2,3,4,5],[3,1,3,2,9,7],[1,1,1,0],[3,2,2,1,-1,3],[2,1,2,-1000000000,1000000000],[4,3,4,-2,1,0,2]],
      max: [100000,1,100000,...Array.from({length:100000},(_,i)=>i%3)],
      code: ["int n,l,r;cin>>n>>l>>r;vector<int>a(n);for(auto& x:a)cin>>x;reverse(a.begin()+l-1,a.begin()+r);for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[i];}cout<<'\\n';"],
      restored: true,
      headers: ["#include <vector>","#include <algorithm>"],
      pick: r=>{const n=r(1,30),l=r(1,n);return [n,l,r(l,n),...Array.from({length:n},()=>r(-10,10))]},
      answer: ([n,l,r,...a])=>a.slice(0,l-1).concat(a.slice(l-1,r).reverse(),a.slice(r)).join(" ")
    }),
    make({
      id: 410,
      title: "Duplicates",
      description: "Удалите дубликаты из отсортированного по неубыванию массива.",
      input: "n, затем отсортированный массив.",
      output: "Различные значения по возрастанию одной строкой через пробел.",
      limits: "1 ≤ n ≤ 100 000; |элемент| ≤ 10⁹.",
      edges: [[5,1,1,2,2,3],[1,9],[3,0,0,0],[3,-3,-2,-1],[3,-1000000000,0,1000000000],[3,-1,-1,1]],
      max: [100000,...Array.from({length:100000},(_,i)=>Math.floor(i/25000))],
      code: ["int n,last=0;cin>>n;bool first=true;while(n--){int x;cin>>x;if(first||x!=last){if(!first)cout<<' ';cout<<x;first=false;last=x;}}cout<<'\\n';"],
      restored: true,
      pick: r=>{const n=r(1,25);return [n,...Array.from({length:n},()=>r(-9,9)).sort((a,b)=>a-b)]},
      answer: row=>[...new Set(row.slice(1))].join(" ")
    })
  ]);
})();

'use strict';

// Lab 4 — часть 3. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:4,timeLimit:2,checker:'exact',template,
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
      id: 411,
      title: "Merge two arrays",
      description: "Объедините два массива, отсортированных по неубыванию. Сохраните повторы.",
      input: "n, m, затем n элементов первого массива и m второго.",
      output: "Все элементы по неубыванию через пробел; при двух пустых массивах пустая строка.",
      limits: "0 ≤ n,m ≤ 100 000; |элемент| ≤ 10⁹.",
      edges: [[2,3,1,4,1,3,9],[0,2,-1,0],[2,0,1,1],[0,0],[1,1,1000000000,-1000000000],[3,3,2,2,2,2,2,2]],
      max: [100000,100000,...Array(100000).fill(0),...Array(100000).fill(1)],
      code: ["int n,m;cin>>n>>m;vector<int>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;int i=0,j=0;while(i<n||j<m){if(i+j)cout<<' ';if(j==m||(i<n&&a[i]<=b[j]))cout<<a[i++];else cout<<b[j++];}cout<<'\\n';"],
      restored: true,
      headers: ["#include <vector>"],
      pick: r=>{const n=r(0,15),m=r(0,15),a=k=>Array.from({length:k},()=>r(-9,9)).sort((x,y)=>x-y);return [n,m,...a(n),...a(m)]},
      answer: a=>a.slice(2).sort((x,y)=>x-y).join(" ")
    }),
    make({
      id: 412,
      title: "Infinite?",
      description: "Сложите целые числа до конца ввода. Счётчика в начале нет.",
      input: "Последовательность целых чисел через пробельные символы до EOF. Может быть пустой.",
      output: "Сумма. Для пустого ввода 0.",
      limits: "От 0 до 100 000 чисел; |число| ≤ 10⁹.",
      edges: [[1,2,3],[],[0],[-5,5],[1000000000,1000000000,1000000000],[-1000000000,-1000000000,-1000000000]],
      max: Array(100000).fill(1),
      code: ["long long s=0,x;while(cin>>x)s+=x;cout<<s<<'\\n';"],
      restored: true,
      pick: r=>Array.from({length:r(0,20)},()=>r(-100,100)),
      answer: a=>a.reduce((s,x)=>s+x,0)
    }),
    make({
      id: 413,
      title: "Upper bound -1?",
      description: "Верните позицию первого элемента не меньше m. Несмотря на название, это lower_bound: при точном совпадении возвращается его индекс, иначе позиция вставки.",
      input: "n, затем n различных целых чисел по возрастанию, затем m.",
      output: "Индекс с нуля от 0 до n. Если все элементы меньше m, выведите n.",
      limits: "1 ≤ n ≤ 100 000; |элемент|, |m| ≤ 10⁹.",
      edges: [[3,1,3,5,3],[3,1,3,5,4],[3,1,3,5,0],[3,1,3,5,8],[1,-1000000000,-1000000000],[2,0,1000000000,1000000000]],
      max: [80000,...Array.from({length:80000},(_,i)=>i),80000],
      code: ["int n,m;cin>>n;vector<int>a(n);for(int&x:a)cin>>x;cin>>m;cout<<(lower_bound(a.begin(),a.end(),m)-a.begin())<<'\\n';"],
      restored: true,
      headers: ["#include <vector>","#include <algorithm>"],
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},(_,i)=>i*2-10),r(-15,65)]},
      answer: ([n,...a])=>{let i=0;while(i<n&&a[i]<a[n])i++;return i;}
    }),
    make({
      id: 414,
      title: "Square",
      description: "Возведите каждый элемент в квадрат в исходном порядке.",
      input: "n, затем n положительных чисел.",
      output: "Квадраты в одной строке через пробел.",
      limits: "1 ≤ n ≤ 100 000; 1 ≤ элемент ≤ 10⁴.",
      edges: [[3,1,2,3],[1,10000],[2,2,2],[2,9999,10000],[1,1],[3,5,1,4]],
      max: [100000,...Array(100000).fill(1)],
      code: ["int n;cin>>n;for(int i=0;i<n;++i){int x;cin>>x;if(i)cout<<' ';cout<<x*x;}cout<<'\\n';"],
      restored: true,
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(1,1e4))]},
      answer: a=>a.slice(1).map(x=>x*x).join(" ")
    }),
    make({
      id: 415,
      title: "List modes",
      description: "Найдите все числа, встречающиеся максимальное число раз.",
      input: "n, затем массив.",
      output: "Моды по убыванию, через пробел.",
      limits: "1 ≤ n ≤ 1000; 1 ≤ элемент ≤ 1000.",
      edges: [[6,1,1,2,2,3,4],[3,3,1,2],[1,1000],[4,8,8,8,8],[3,8,8,7],[5,3,4,3,4,5]],
      max: [1000,...Array.from({length:1000},(_,i)=>i+1)],
      code: ["int n,f[1001]={},best=0;cin>>n;while(n--){int x;cin>>x;best=max(best,++f[x]);}bool first=true;for(int i=1000;i;i--)if(f[i]==best){if(!first)cout<<' ';cout<<i;first=false;}cout<<'\\n';"],
      restored: true,
      headers: ["#include <algorithm>"],
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(1,12))]},
      answer: a=>{const m=new Map;for(const x of a.slice(1))m.set(x,(m.get(x)||0)+1);const k=Math.max(...m.values());return [...m.keys()].filter(x=>m.get(x)===k).sort((x,y)=>y-x).join(" ")}
    })
  ]);
})();

'use strict';

// Lab 4 — часть 4. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:4,timeLimit:2,checker:'exact',template,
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
      id: 416,
      title: "Great seven",
      description: "Подсчитайте числа, заканчивающиеся цифрой 7.",
      input: "n, затем n неотрицательных чисел.",
      output: "Количество таких чисел.",
      limits: "1 ≤ n ≤ 1000; 0 ≤ элемент ≤ 10 000.",
      edges: [[4,7,17,70,0],[3,0,6,10000],[1,9997],[4,7,7,7,7],[3,107,71,707],[1,0]],
      max: [1000,...Array(999).fill(10000),9997],
      code: ["int n,x,c=0;cin>>n;while(n--){cin>>x;c+=x%10==7;}cout<<c<<'\\n';"],
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(0,10000))]},
      answer: a=>a.slice(1).filter(n=>n%10===7).length
    }),
    make({
      id: 417,
      title: "Count Greater Than X",
      description: "Подсчитайте элементы строго больше x.",
      input: "n, затем n целых чисел и число x.",
      output: "Количество элементов больше x.",
      limits: "1 ≤ n ≤ 50; |элемент|, |x| ≤ 10⁹.",
      edges: [[4,1,2,3,4,2],[1,0,0],[1,1000000000,-1000000000],[3,-3,-2,-1,-2],[2,1,2,9],[3,7,7,7,6]],
      max: [50,...Array(49).fill(-1),1000000000,0],
      code: ["int n,x,c=0;cin>>n;vector<int>a(n);for(int&v:a)cin>>v;cin>>x;for(int v:a)c+=v>x;cout<<c<<'\\n';"],
      restored: true,
      headers: ["#include <vector>"],
      pick: r=>{const n=r(1,25);return [n,...Array.from({length:n},()=>r(-9,9)),r(-9,9)]},
      answer: a=>a.slice(1,-1).filter(x=>x>a.at(-1)).length
    }),
    make({
      id: 418,
      title: "GCD of Array",
      description: "Для каждой пары разных позиций i < j рассмотрите НОД. Найдите наибольший НОД. Значения в паре могут совпадать.",
      input: "n, затем n целых чисел.",
      output: "Максимальный НОД пары.",
      limits: "2 ≤ n ≤ 100; 2 ≤ элемент ≤ 100.",
      edges: [[3,9,12,15],[2,100,100],[2,2,3],[4,11,13,17,19],[4,24,36,18,7],[3,11,11,2]],
      max: [100,...Array(98).fill(2),100,100],
      code: ["int n,best=0;cin>>n;vector<int>a(n);for(int&v:a)cin>>v;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)best=max(best,gcd(a[i],a[j]));cout<<best<<'\\n';"],
      headers: ["#include <vector>","#include <numeric>","#include <algorithm>"],
      pick: r=>{const n=r(2,20);return [n,...Array.from({length:n},()=>r(2,100))]},
      answer: row=>{let a=row.slice(1);for(let d=100;d>=1;d--)if(a.filter(x=>x%d===0).length>=2)return d;}
    }),
    make({
      id: 419,
      title: "Is It Square?",
      description: "Проверьте, является ли x квадратом целого числа.",
      input: "Одно целое x.",
      output: "Yes или No.",
      limits: "1 ≤ x ≤ 10⁹.",
      edges: [1,2,4,15,16,999950884],
      max: 1000000000,
      code: ["long long x,lo=1,hi=31623;cin>>x;while(lo<hi){const auto mid=(lo+hi)/2;if(mid*mid<x)lo=mid+1;else hi=mid;}cout<<(lo*lo==x?\"Yes\":\"No\")<<'\\n';"],
      pick: r=>r(0,1)?r(1,31622)**2:r(1,1e9),
      answer: x=>Number.isInteger(Math.sqrt(x))?"Yes":"No"
    }),
    make({
      id: 420,
      title: "Min Position",
      description: "Найдите позицию первого минимума. Позиции начинаются с 1.",
      input: "n, затем n целых чисел.",
      output: "Индекс первого минимума.",
      limits: "1 ≤ n ≤ 50; |элемент| ≤ 10⁹.",
      edges: [[4,1,0,0,2],[1,5],[3,-1,-2,-3],[3,4,4,4],[2,-1000000000,1000000000],[2,1000000000,-1000000000]],
      max: [50,...Array(48).fill(1),-1000000000,-1000000000],
      code: ["int n,best,p=1;cin>>n>>best;for(int i=2;i<=n;++i){int x;cin>>x;if(x<best){best=x;p=i;}}cout<<p<<'\\n';"],
      restored: true,
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-100,100))]},
      answer: row=>row.indexOf(Math.min(...row.slice(1)),1)
    })
  ]);
})();

'use strict';

// Lab 4 — часть 5. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:4,timeLimit:2,checker:'exact',template,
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
      id: 421,
      title: "Linear Search",
      description: "Найдите первое вхождение x слева направо. Позиции начинаются с 1.",
      input: "n, затем n целых чисел и искомое x.",
      output: "Индекс первого вхождения либо −1.",
      limits: "1 ≤ n ≤ 1000; |элемент|, |x| ≤ 10⁹.",
      edges: [[4,8,2,2,9,2],[2,5,6,7],[1,0,0],[1,1000000000,1000000000],[3,1,2,3,3],[3,-1,-2,-1,-1]],
      max: [1000,...Array(999).fill(0),-1000000000,-1000000000],
      code: ["int n,x;cin>>n;vector<int>a(n);for(int&v:a)cin>>v;cin>>x;int p=-1;for(int i=0;i<n;++i)if(a[i]==x){p=i+1;break;}cout<<p<<'\\n';"],
      restored: true,
      method: "Используйте линейный поиск.",
      headers: ["#include <vector>"],
      pick: r=>{const n=r(1,25);return [n,...Array.from({length:n},()=>r(-9,9)),r(-9,9)]},
      answer: a=>{let i=a.slice(1,-1).indexOf(a.at(-1));return i<0?-1:i+1;}
    }),
    make({
      id: 422,
      title: "Reverse a Word",
      description: "Прочитайте слово справа налево.",
      input: "Одно слово из строчных латинских букв.",
      output: "Развёрнутое слово.",
      limits: "Длина от 1 до 100.",
      edges: ["abc","a","ab","aa","leetcode","zzxy"],
      max: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaz",
      code: ["string s;cin>>s;reverse(s.begin(),s.end());cout<<s<<'\\n';"],
      headers: ["#include <string>","#include <algorithm>"],
      pick: r=>Array.from({length:r(1,100)},()=>String.fromCharCode(r(97,122))).join(""),
      answer: s=>[...s].reverse().join("")
    }),
    make({
      id: 423,
      title: "Count Occurrences",
      description: "Подсчитайте, сколько раз встречается x.",
      input: "n, затем n целых чисел и искомое x.",
      output: "Число вхождений.",
      limits: "1 ≤ n ≤ 50; |элемент|, |x| ≤ 10⁹.",
      edges: [[5,1,2,1,3,1,1],[1,0,0],[2,1,2,3],[3,-1,-1,-1,-1],[2,-1000000000,1000000000,-1000000000],[1,0,1]],
      max: [50,...Array(50).fill(1),1],
      code: ["int n,x,c=0;cin>>n;vector<int>a(n);for(int&v:a)cin>>v;cin>>x;for(int v:a)c+=v==x;cout<<c<<'\\n';"],
      restored: true,
      headers: ["#include <vector>"],
      pick: r=>{const n=r(1,25);return [n,...Array.from({length:n},()=>r(-9,9)),r(-9,9)]},
      answer: a=>a.slice(1,-1).filter(x=>x===a.at(-1)).length
    }),
    make({
      id: 424,
      title: "String Palindrome",
      description: "Проверьте, одинаково ли слово читается слева направо и справа налево.",
      input: "Слово из строчных латинских букв.",
      output: "Yes или No.",
      limits: "Длина от 1 до 30.",
      edges: ["aba","ab","a","abba","abca","aaa"],
      max: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      code: ["string s;cin>>s;bool yes=true;for(size_t i=0;i<s.size()/2;++i)if(s[i]!=s[s.size()-1-i])yes=false;cout<<(yes?\"Yes\":\"No\")<<'\\n';"],
      headers: ["#include <string>"],
      pick: r=>{const s=Array.from({length:r(1,15)},()=>String.fromCharCode(r(97,122))).join("");return r(0,1)?s+[...s].reverse().join(""):s;},
      answer: s=>s===[...s].reverse().join("")?"Yes":"No"
    }),
    make({
      id: 425,
      title: "Array Palindrome",
      description: "Проверьте, совпадает ли массив со своим разворотом.",
      input: "n, затем n целых чисел.",
      output: "Yes или No.",
      limits: "1 ≤ n ≤ 30; |элемент| ≤ 10⁹.",
      edges: [[3,1,2,1],[2,1,2],[1,5],[4,1,2,2,1],[3,-1,0,-1],[4,0,1,0,1]],
      max: [30,...Array(30).fill(-1000000000)],
      code: ["int n;cin>>n;vector<int>a(n);for(int&x:a)cin>>x;bool yes=true;for(int i=0;i<n/2;++i)if(a[i]!=a[n-1-i])yes=false;cout<<(yes?\"Yes\":\"No\")<<'\\n';"],
      restored: true,
      headers: ["#include <vector>"],
      pick: r=>{let a=Array.from({length:r(1,15)},()=>r(-9,9));if(r(0,1))a=a.concat([...a].reverse());return [a.length,...a];},
      answer: a=>a.slice(1).every((x,i)=>x===a[a.length-i-1])?"Yes":"No"
    })
  ]);
})();
