'use strict';

// Lab 5 — часть 1. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  function matrixInput(id,row) {
    const header = id === 501 ? 2 : 1, cols = row[header-1];
    const lines = [row.slice(0,header).join(' ')];
    for(let i=header;i<row.length;i+=cols) lines.push(row.slice(i,i+cols).join(' '));
    return lines.join('\n');
  }
  function make({id,title,description,input,output,limits,method,restored,headers,code,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? matrixInput(id,row) : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:5,timeLimit:2,checker:'exact',template,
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
      id: 501,
      title: "Negative",
      description: "Подсчитайте строго отрицательные элементы матрицы.",
      input: "Два целых числа n и m, затем n строк по m целых чисел.",
      output: "Количество элементов меньше нуля.",
      limits: "1 ≤ n,m ≤ 100; |элемент| ≤ 10⁹.",
      edges: [[2,3,1,-2,0,-4,5,-6],[1,1,0],[1,1,-1000000000],[1,3,-2,-1,-3],[3,1,1,2,3],[1,2,1000000000,-1000000000]],
      max: [100,100,...Array.from({length:10000},(_,i)=>i%3-1)],
      code: ["int n,m,x,count=0;cin>>n>>m;for(int i=0;i<n*m;++i){cin>>x;count+=x<0;}cout<<count<<'\\n';"],
      restored: true,
      pick: r=>{const n=r(1,9),m=r(1,9);return [n,m,...Array.from({length:n*m},()=>r(-100,100))]},
      answer: a=>a.slice(2).filter(x=>x<0).length
    }),
    make({
      id: 502,
      title: "Position of maximum",
      description: "Найдите первое вхождение максимума при обходе по строкам сверху вниз, внутри строки слева направо.",
      input: "n, затем n строк по n целых чисел.",
      output: "Номер строки и номер столбца через пробел, с 1.",
      limits: "1 ≤ n ≤ 100; |элемент| ≤ 10⁹.",
      edges: [[2,1,9,9,0],[1,-1000000000],[2,-5,-4,-3,-1],[2,0,0,0,0],[2,1000000000,-1000000000,1000000000,0],[2,0,1,2,8]],
      max: [100,...Array(9998).fill(0),1,1],
      code: ["int n,x,best=0,pos=0;cin>>n;for(int i=0;i<n*n;i++){cin>>x;if(i==0||x>best){best=x;pos=i;}}cout<<pos/n+1<<' '<<pos%n+1<<'\\n';"],
      restored: true,
      pick: r=>{const n=r(1,9);return [n,...Array.from({length:n*n},()=>r(-100,100))]},
      answer: ([n,...a])=>{const i=a.indexOf(Math.max(...a));return [Math.floor(i/n)+1,i%n+1].join(" ");}
    }),
    make({
      id: 503,
      title: "The second",
      description: "Найдите второе по величине различное значение. Повторения максимума не считаются вторым значением.",
      input: "n, затем n строк по n целых чисел.",
      output: "Второе различное значение или 0, если его нет. Само второе значение также может равняться 0.",
      limits: "1 ≤ n ≤ 100; |элемент| ≤ 10⁹.",
      edges: [[2,9,9,1,0],[2,5,5,5,5],[1,9],[2,-1,-1,-2,-3],[2,5,0,0,-5],[2,1000000000,-1000000000,1000000000,-1000000000]],
      max: [100,...Array(9998).fill(1),0,2],
      code: ["int n,x;cin>>n;set<int,greater<int>>s;for(int i=0;i<n*n;++i){cin>>x;s.insert(x);}cout<<(s.size()<2?0:*next(s.begin()))<<'\\n';"],
      restored: true,
      headers: ["#include <set>","#include <functional>","#include <iterator>"],
      pick: r=>{const n=r(1,9);return [n,...Array.from({length:n*n},()=>r(-100,100))]},
      answer: a=>[...new Set(a.slice(1))].sort((x,y)=>y-x)[1]??0
    }),
    make({
      id: 504,
      title: "Main diagonal",
      description: "Найдите максимум только среди элементов главной диагонали. При равенстве возьмите первый по строке.",
      input: "n, затем n строк по n целых чисел.",
      output: "Значение, строка и столбец через пробел. Координаты с 1.",
      limits: "1 ≤ n ≤ 100; |элемент| ≤ 10⁹.",
      edges: [[2,1,999,998,2],[2,-8,100,100,-8],[1,-1000000000],[2,0,8,9,-3],[2,-1000000000,0,0,1000000000],[2,-8,0,0,-1]],
      max: [100,...Array.from({length:10000},(_,i)=>i===9999?-1:i%101===0?-2:100)],
      code: ["int n,x,best=0,pos=0;cin>>n;for(int i=0;i<n;i++)for(int j=0;j<n;j++){cin>>x;if(i==j&&(i==0||x>best)){best=x;pos=i;}}cout<<best<<' '<<pos+1<<' '<<pos+1<<'\\n';"],
      restored: true,
      pick: r=>{const n=r(1,9);return [n,...Array.from({length:n*n},()=>r(-100,100))]},
      answer: ([n,...a])=>{let k=0;for(let i=1;i<n;i++)if(a[i*(n+1)]>a[k*(n+1)])k=i;return [a[k*(n+1)],k+1,k+1].join(" ");}
    }),
    make({
      id: 505,
      title: "Soldiers",
      description: "В этой восстановленной версии заполните матрицу по строкам последовательными положительными нечётными числами начиная с 1. В строке r и столбце c (считая с нуля) стоит 2·(r·n+c)+1.",
      input: "Одно целое число n.",
      output: "n строк по n чисел, в каждой строке числа через пробел.",
      limits: "1 ≤ n ≤ 100.",
      edges: [3,1,2,4,10,50],
      max: 100,
      code: ["int n;cin>>n;for(int i=0;i<n;i++){for(int j=0;j<n;j++){if(j)cout<<' ';cout<<2*(i*n+j)+1;}cout<<'\\n';}"],
      restored: true,
      pick: r=>r(1,100),
      answer: n=>Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>2*(r*n+c)+1).join(" ")).join("\n")
    })
  ]);
})();

'use strict';

// Lab 5 — часть 2. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:5,timeLimit:2,checker:'exact',template,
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
      id: 506,
      title: "2nd diagonal",
      description: "Сложите элементы побочной диагонали, идущей из правого верхнего угла в левый нижний.",
      input: "n, затем n² целых чисел по строкам.",
      output: "Сумма диагонали.",
      limits: "1 ≤ n ≤ 100; |элемент| ≤ 10⁹.",
      edges: [[2,1,2,3,4],[1,-5],[2,9,0,0,8],[2,0,1000000000,1000000000,0],[2,9,-1000000000,-1000000000,9],[2,1,-1,1,5]],
      max: [100,...Array(10000).fill(1)],
      code: ["int n;long long s=0,x;cin>>n;for(int i=0;i<n;i++)for(int j=0;j<n;j++){cin>>x;if(i+j==n-1)s+=x;}cout<<s<<'\\n';"],
      restored: true,
      headers: [],
      method: "Храните сумму в long long.",
      pick: r=>{const n=r(1,8);return [n,...Array.from({length:n*n},()=>r(-9,9))]},
      answer: ([n,...a])=>Array.from({length:n},(_,i)=>a[i*n+n-1-i]).reduce((x,y)=>x+y,0)
    }),
    make({
      id: 507,
      title: "Tsunami",
      description: "Строка i содержит i звёздочек. Нечётные строки выровнены влево, чётные вправо в поле ширины N.",
      input: "Одно целое N.",
      output: "N строк: перед звёздами в чётных строках N − i пробелов. Пробелов в конце нет.",
      limits: "1 ≤ N ≤ 100.",
      edges: [4,3,1,2,5,99],
      max: 100,
      code: ["int n;cin>>n;for(int i=1;i<=n;i++)cout<<string(i%2?0:n-i,' ')<<string(i,'*')<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>r(1,100),
      answer: n=>Array.from({length:n},(_,i)=>" ".repeat(i%2?n-i-1:0)+"*".repeat(i+1)).join("\n")
    }),
    make({
      id: 508,
      title: "Perfect matrix or not?",
      description: "Проверьте симметрию относительно главной диагонали: a[i][j] = a[j][i].",
      input: "n, затем n² целых чисел по строкам.",
      output: "Yes или No.",
      limits: "1 ≤ n ≤ 100; |элемент| ≤ 10⁹.",
      edges: [[2,1,3,3,4],[2,1,0,4,2],[1,1000000000],[2,-1,-2,-2,-1],[2,0,1000000000,-1000000000,0],[2,0,0,0,0]],
      max: [100,...Array.from({length:10000},(_,i)=>i%101)],
      code: ["int n;cin>>n;vector<int>a(n*n);for(auto&x:a)cin>>x;bool ok=true;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(a[i*n+j]!=a[j*n+i])ok=false;cout<<(ok?\"Yes\":\"No\")<<'\\n';"],
      restored: true,
      headers: ["#include <vector>"],
      method: undefined,
      pick: r=>{const n=r(1,8);return [n,...Array.from({length:n*n},()=>r(-9,9))]},
      answer: ([n,...a])=>a.every((x,i)=>x===a[(i%n)*n+Math.floor(i/n)])?"Yes":"No"
    }),
    make({
      id: 509,
      title: "Workout",
      description: "Транспонируйте матрицу: столбцы исходной матрицы становятся строками.",
      input: "n, m, затем n строк по m чисел.",
      output: "m строк по n чисел через пробел.",
      limits: "1 ≤ n,m ≤ 50; |элемент| ≤ 10⁹.",
      edges: [[2,3,1,2,3,4,5,6],[1,2,7,9],[2,1,-1000000000,1000000000],[1,1,0],[2,2,-1,0,1,0],[1,3,8,8,8]],
      max: [50,50,...Array.from({length:2500},(_,i)=>i%5)],
      code: ["int n,m;cin>>n>>m;vector<int>a(n*m);for(auto&x:a)cin>>x;for(int j=0;j<m;j++){for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[i*m+j];}cout<<'\\n';}"],
      restored: true,
      headers: ["#include <vector>"],
      method: undefined,
      pick: r=>{const n=r(1,8),m=r(1,8);return [n,m,...Array.from({length:n*m},()=>r(-9,9))]},
      answer: ([n,m,...a])=>Array.from({length:m},(_,j)=>Array.from({length:n},(_,i)=>a[i*m+j]).join(" ")).join("\n")
    }),
    make({
      id: 510,
      title: "Diagonal x",
      description: "Постройте таблицу с заголовками строк и столбцов от 0 до N − 1. На диагонали стоит квадрат индекса, вне диагонали 0.",
      input: "Одно целое N.",
      output: "В верхнем левом углу x; следом заголовки столбцов. Затем N строк: заголовок строки и N чисел. Разделитель — пробел.",
      limits: "1 ≤ N ≤ 100.",
      edges: [3,1,2,4,5,99],
      max: 100,
      code: ["int n;cin>>n;cout<<'x';for(int j=0;j<n;j++)cout<<' '<<j;cout<<'\\n';for(int i=0;i<n;i++){cout<<i;for(int j=0;j<n;j++)cout<<' '<<(i==j?i*i:0);cout<<'\\n';}"],
      restored: true,
      headers: [],
      method: undefined,
      pick: r=>r(1,100),
      answer: n=>["x "+Array.from({length:n},(_,i)=>i).join(" "),...Array.from({length:n},(_,i)=>[i,...Array.from({length:n},(_,j)=>i===j?i*i:0)].join(" "))].join("\n")
    })
  ]);
})();

'use strict';

// Lab 5 — часть 3. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:5,timeLimit:2,checker:'exact',template,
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
      id: 511,
      title: "To drop or not to drop?",
      description: "Выберите предмет с наименьшей суммой оценок. При равенстве выберите первый.",
      input: "n, m, затем n строк по m оценок.",
      output: "Номер предмета с 1.",
      limits: "2 ≤ n ≤ 10; 1 ≤ m ≤ 10; оценки 0…100.",
      edges: [[2,2,1,2,1,1],[2,1,3,3],[2,1,100,0],[3,1,8,2,6],[2,2,0,10,8,2],[2,1,0,100]],
      max: [10,10,...Array(90).fill(100),...Array(10).fill(0)],
      code: ["int n,m,best=0,pos=1;cin>>n>>m;for(int i=1;i<=n;i++){int s=0,x;for(int j=0;j<m;j++){cin>>x;s+=x;}if(i==1||s<best){best=s;pos=i;}}cout<<pos<<'\\n';"],
      restored: true,
      headers: [],
      method: undefined,
      pick: r=>{let n=r(2,10),m=r(1,10);return [n,m,...Array.from({length:n*m},()=>r(0,100))]},
      answer: ([n,m,...a])=>{let s=Array.from({length:n},(_,i)=>a.slice(i*m,(i+1)*m).reduce((x,y)=>x+y,0));return 1+s.indexOf(Math.min(...s));}
    }),
    make({
      id: 512,
      title: "Don't wanna be perfect",
      description: "Замените каждый точный квадрат его неотрицательным целым корнем. Ноль остаётся нулём, отрицательные и прочие элементы не меняются.",
      input: "n, m и n строк матрицы по m чисел.",
      output: "Матрица после замен, по строкам, числа через пробел.",
      limits: "1 ≤ n,m ≤ 100; |элемент| ≤ 10⁹.",
      edges: [[2,3,0,1,2,-4,4,9],[1,2,999950884,999950883],[1,1,-1000000000],[1,1,1000000000],[1,1,16],[2,1,25,7]],
      max: [100,100,...Array.from({length:10000},(_,i)=>i%10)],
      code: ["int n,m;cin>>n>>m;for(int i=0;i<n;i++){for(int j=0;j<m;j++){long long x;cin>>x;if(x>=0){long long r=sqrt(static_cast<long double>(x));if(r*r==x)x=r;}if(j)cout<<' ';cout<<x;}cout<<'\\n';}"],
      restored: true,
      headers: ["#include <cmath>"],
      method: undefined,
      pick: r=>{const n=r(1,8),m=r(1,8);return [n,m,...Array.from({length:n*m},()=>r(-9,9))]},
      answer: ([n,m,...a])=>Array.from({length:n},(_,i)=>a.slice(i*m,(i+1)*m).map(x=>Number.isInteger(Math.sqrt(x))?Math.sqrt(x):x).join(" ")).join("\n")
    }),
    make({
      id: 513,
      title: "Puzzle",
      description: "Замените каждый элемент строки максимумом той же строки.",
      input: "N, затем N строк по N целых чисел.",
      output: "Преобразованная матрица, числа через пробел.",
      limits: "1 ≤ N ≤ 1000; |элемент| ≤ 10⁹. Из-за лимита сетевого ввода встроенный стресс-тест использует N = 480; N = 1000 проверяется локально.",
      edges: [[2,1,3,0,-1],[2,5,5,4,4],[1,-1000000000],[2,-8,-3,-1,-1],[2,1000000000,-1000000000,0,0],[2,0,0,0,0]],
      max: [480,...Array.from({length:480*480},(_,i)=>i%480===479?1:0)],
      code: ["ios::sync_with_stdio(false);cin.tie(nullptr);int n;cin>>n;for(int i=0;i<n;i++){int best=0;for(int j=0;j<n;j++){int x;cin>>x;if(j==0||x>best)best=x;}for(int j=0;j<n;j++){if(j)cout<<' ';cout<<best;}cout<<'\\n';}"],
      restored: true,
      headers: [],
      method: undefined,
      pick: r=>{const n=r(1,8);return [n,...Array.from({length:n*n},()=>r(-9,9))]},
      answer: ([n,...a])=>Array.from({length:n},(_,i)=>Array(n).fill(Math.max(...a.slice(i*n,(i+1)*n))).join(" ")).join("\n")
    }),
    make({
      id: 514,
      title: "Star triangle",
      description: "В строке i выведите ровно i блоков [*].",
      input: "Одно целое n.",
      output: "n строк. Блоки идут слитно без пробелов.",
      limits: "1 ≤ n ≤ 100.",
      edges: [3,1,2,4,5,99],
      max: 100,
      code: ["int n;cin>>n;for(int i=1;i<=n;i++){for(int j=0;j<i;j++)cout<<\"[*]\";cout<<'\\n';}"],
      restored: true,
      headers: [],
      method: undefined,
      pick: r=>r(1,100),
      answer: n=>Array.from({length:n},(_,i)=>"[*]".repeat(i+1)).join("\n")
    }),
    make({
      id: 515,
      title: "Spiral",
      description: "Заполните квадрат числами от 1 до n² по спирали по часовой стрелке. Начните в верхнем левом углу и сначала двигайтесь вправо.",
      input: "Одно целое n.",
      output: "n строк по n чисел через пробел.",
      limits: "1 ≤ n ≤ 105 (сто пять).",
      edges: [3,2,1,4,5,104],
      max: 105,
      code: ["int n;cin>>n;vector<vector<int>>a(n,vector<int>(n));int x=1,t=0,b=n-1,l=0,r=n-1;while(t<=b&&l<=r){for(int j=l;j<=r;j++)a[t][j]=x++;t++;for(int i=t;i<=b;i++)a[i][r]=x++;r--;if(t<=b){for(int j=r;j>=l;j--)a[b][j]=x++;b--;}if(l<=r){for(int i=b;i>=t;i--)a[i][l]=x++;l++;}}for(auto&row:a){for(int j=0;j<n;j++){if(j)cout<<' ';cout<<row[j];}cout<<'\\n';}"],
      restored: true,
      headers: ["#include <vector>"],
      method: undefined,
      pick: r=>r(1,105),
      answer: n=>{let a=Array.from({length:n},()=>Array(n).fill(0)),i=0,j=0,d=0,di=[0,1,0,-1],dj=[1,0,-1,0];for(let x=1;x<=n*n;x++){a[i][j]=x;let y=i+di[d],z=j+dj[d];if(!a[y]||a[y][z]!==0)d=(d+1)%4;i+=di[d];j+=dj[d];}return a.map(row=>row.join(" ")).join("\n")}
    })
  ]);
})();

'use strict';

// Lab 5 — часть 4. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:5,timeLimit:2,checker:'exact',template,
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
      id: 516,
      title: "Art",
      description: "Найдите площадь объединения прямоугольников (пересечения считаются один раз). Координаты задают полуоткрытые области [x1,x2) × [y1,y2).",
      input: "w, h, k, далее k четвёрок x1 y1 x2 y2.",
      output: "Покрытая площадь в целых клетках.",
      limits: "0 ≤ w,h ≤ 100; 0 ≤ k ≤ 1000; 0 ≤ x1 ≤ x2 ≤ w, 0 ≤ y1 ≤ y2 ≤ h.",
      edges: [[4,4,2,0,0,3,3,2,2,4,4],[4,4,0],[0,3,1,0,0,0,3],[3,0,0],[2,2,2,0,0,2,2,0,0,2,2],[4,4,1,1,1,1,3]],
      max: [100,100,1000,...Array.from({length:1000},(_,i)=>i===0?[0,0,100,100]:[0,0,1,1]).flat()],
      code: ["int w,h,k;cin>>w>>h>>k;bool drawn[100][100]={};int count=0;while(k--){int x,y,a,b;cin>>x>>y>>a>>b;for(int i=y;i<b;i++)for(int j=x;j<a;j++)if(!drawn[i][j]){drawn[i][j]=true;++count;}}cout<<count<<'\\n';"],
      restored: true,
      headers: [],
      method: undefined,
      pick: r=>{let w=r(0,8),h=r(0,8),k=r(0,10),a=[w,h,k];while(k--){let x=r(0,w),y=r(0,h);a.push(x,y,r(x,w),r(y,h));}return a;},
      answer: ([w,h,k,...a])=>{let s=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){for(let i=0;i<4*k;i+=4)if(x>=a[i]&&y>=a[i+1]&&x<a[i+2]&&y<a[i+3]){s++;break;}}return s;}
    }),
    make({
      id: 517,
      title: "Queen's Move",
      description: "Отобразите ферзя и все клетки, на которые он может перейти за один ход на пустой доске.",
      input: "Целые x и y. Столбец x и строка y считаются от верхнего левого угла с нуля.",
      output: "8 строк по 8 символов без пробелов: Q — ферзь, * — доступная клетка, . — остальные. Если x или y вне диапазона, выведите Impossible.",
      limits: "Допустимые позиции: 0 ≤ x,y ≤ 7; входные координаты по модулю не больше 10⁹.",
      edges: [[0,0],[3,4],[-1,0],[0,8],[7,0],[0,7]],
      max: [7,7],
      code: ["int x,y;cin>>x>>y;if(x<0||x>7||y<0||y>7){cout<<\"Impossible\\n\";return 0;}for(int i=0;i<8;i++){for(int j=0;j<8;j++)cout<<(i==y&&j==x?'Q':i==y||j==x||abs(i-y)==abs(j-x)?'*':'.');cout<<'\\n';}"],
      restored: true,
      headers: ["#include <cstdlib>"],
      method: undefined,
      pick: r=>[r(-2,9),r(-2,9)],
      answer: ([x,y])=>x<0||x>7||y<0||y>7?"Impossible":Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===y&&j===x?"Q":i===y||j===x||Math.abs(i-y)===Math.abs(j-x)?"*":".").join("")).join("\n")
    }),
    make({
      id: 518,
      title: "Minimum numbers",
      description: "В каждом столбце найдите первое сверху вхождение минимума.",
      input: "n, m, затем n строк по m целых чисел.",
      output: "Для каждого столбца в порядке слева направо выведите строку и столбец (с 1) на отдельной строке. Последняя строка — сумма минимумов.",
      limits: "1 ≤ n,m ≤ 100; |элемент| ≤ 10⁹.",
      edges: [[2,2,1,2,0,5],[2,1,-3,-3],[1,1,0],[1,3,1000000000,1000000000,1000000000],[1,3,-1000000000,-1000000000,-1000000000],[3,1,3,2,1]],
      max: [100,100,...Array.from({length:10000},(_,i)=>99-Math.floor(i/100))],
      code: ["int n,m;cin>>n>>m;vector<int>mins(m),p(m);for(int i=1;i<=n;i++)for(int j=0;j<m;j++){int x;cin>>x;if(i==1||x<mins[j]){p[j]=i;mins[j]=x;}}long long s=0;for(int j=0;j<m;j++){cout<<p[j]<<' '<<j+1<<'\\n';s+=mins[j];}cout<<s<<'\\n';"],
      restored: true,
      headers: ["#include <vector>"],
      method: undefined,
      pick: r=>{const n=r(1,8),m=r(1,8);return [n,m,...Array.from({length:n*m},()=>r(-9,9))]},
      answer: ([n,m,...a])=>{let s=0,rows=[];for(let j=0;j<m;j++){let b=0;for(let i=1;i<n;i++)if(a[i*m+j]<a[b*m+j])b=i;s+=a[b*m+j];rows.push((b+1)+" "+(j+1));}return [...rows,s].join("\n");}
    }),
    make({
      id: 519,
      title: "Christmas tree",
      description: "Нарисуйте ёлку без ствола. Строка i начинается с n − i пробелов, за которыми следуют 2·i − 1 звёздочек.",
      input: "Одно целое n.",
      output: "n строк с сохранением начальных пробелов. Пробелов в конце нет.",
      limits: "1 ≤ n ≤ 100.",
      edges: [3,1,2,4,5,99],
      max: 100,
      code: ["int n;cin>>n;for(int i=1;i<=n;i++)cout<<string(n-i,' ')<<string(2*i-1,'*')<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>r(1,100),
      answer: n=>Array.from({length:n},(_,i)=>" ".repeat(n-i-1)+"*".repeat(2*i+1)).join("\n")
    }),
    make({
      id: 520,
      title: "Competition",
      description: "Побеждает спортсмен с наибольшим отдельным броском. При равенстве выберите наибольшую сумму бросков, затем наименьший индекс.",
      input: "n, m, затем n строк по m результатов.",
      output: "Индекс победителя с нуля.",
      limits: "1 ≤ n,m ≤ 100; результаты от 0 до 10⁹.",
      edges: [[2,2,6,4,5,5],[2,2,6,4,6,5],[2,2,6,4,6,4],[1,1,0],[2,3,1000000000,1000000000,1000000000,1000000000,1,0],[2,1,0,1]],
      max: [100,100,...Array.from({length:10000},(_,i)=>i===9999?1:0)],
      code: ["int n,m,p=0;cin>>n>>m;long long best=-1,total=-1;for(int i=0;i<n;i++){long long mx=0,s=0,x;for(int j=0;j<m;j++){cin>>x;if(x>mx)mx=x;s+=x;}if(mx>best||(mx==best&&s>total)){best=mx;total=s;p=i;}}cout<<p<<'\\n';"],
      restored: true,
      headers: [],
      method: undefined,
      pick: r=>{let n=r(1,8),m=r(1,8);return [n,m,...Array.from({length:n*m},()=>r(0,5))]},
      answer: ([n,m,...a])=>Array.from({length:n},(_,i)=>{let row=a.slice(i*m,(i+1)*m);return [i,Math.max(...row),row.reduce((x,y)=>x+y,0)];}).sort((a,b)=>b[1]-a[1]||b[2]-a[2]||a[0]-b[0])[0][0]
    })
  ]);
})();

'use strict';

// Lab 5 — часть 5. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:5,timeLimit:2,checker:'exact',template,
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
      id: 521,
      title: "Row Sums",
      description: "Вычислите сумму каждой строки матрицы.",
      input: "n, m, затем n строк по m чисел.",
      output: "n строк, по одной сумме на строку.",
      limits: "1 ≤ n,m ≤ 50; |элемент| ≤ 10⁹.",
      edges: [[2,3,1,2,3,4,5,6],[1,3,1000000000,1000000000,1000000000],[1,3,-1000000000,-1000000000,-1000000000],[2,1,1,-1],[1,1,0],[2,2,-2,2,-1,1]],
      max: [50,50,...Array(2500).fill(1)],
      code: ["int n,m;cin>>n>>m;for(int i=0;i<n;i++){long long s=0,x;for(int j=0;j<m;j++){cin>>x;s+=x;}cout<<s<<'\\n';}"],
      restored: true,
      headers: [],
      method: "Храните суммы в long long.",
      pick: r=>{const n=r(1,8),m=r(1,8);return [n,m,...Array.from({length:n*m},()=>r(-9,9))]},
      answer: ([n,m,...a])=>Array.from({length:n},(_,i)=>a.slice(i*m,(i+1)*m).reduce((x,y)=>x+y,0)).join("\n")
    }),
    make({
      id: 522,
      title: "Matrix Transpose",
      description: "Транспонируйте матрицу n × m. Строка j результата — столбец j исходной матрицы.",
      input: "n, m, затем n строк по m чисел.",
      output: "m строк по n чисел через пробел.",
      limits: "1 ≤ n,m ≤ 50; |элемент| ≤ 10⁹.",
      edges: [[2,3,1,2,3,4,5,6],[3,1,8,0,9],[1,2,-1000000000,1000000000],[1,1,1],[2,2,1,2,3,4],[1,3,0,0,1]],
      max: [50,50,...Array.from({length:2500},(_,i)=>i%7)],
      code: ["int n,m;cin>>n>>m;vector<int>a(n*m);for(int&x:a)cin>>x;for(int j=0;j<m;j++){for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[i*m+j];}cout<<'\\n';}"],
      restored: true,
      headers: ["#include <vector>"],
      method: undefined,
      pick: r=>{const n=r(1,8),m=r(1,8);return [n,m,...Array.from({length:n*m},()=>r(-9,9))]},
      answer: ([n,m,...a])=>Array.from({length:m},(_,j)=>Array.from({length:n},(_,i)=>a[i*m+j]).join(" ")).join("\n")
    }),
    make({
      id: 523,
      title: "Matrix Addition",
      description: "Сложите две матрицы одинакового размера поэлементно.",
      input: "n, m, далее n строк матрицы A, затем n строк матрицы B.",
      output: "n строк суммы, числа через пробел.",
      limits: "1 ≤ n,m ≤ 50; |элемент A или B| ≤ 10⁹.",
      edges: [[2,2,1,2,3,4,5,6,7,8],[1,1,1000000000,1000000000],[1,1,-1000000000,-1000000000],[1,2,8,-1,-8,1],[2,1,1,2,0,0],[1,1,0,0]],
      max: [50,50,...Array(5000).fill(1)],
      code: ["int n,m;cin>>n>>m;vector<long long>a(n*m);for(long long&x:a)cin>>x;for(int i=0;i<n;i++){for(int j=0;j<m;j++){long long x;cin>>x;if(j)cout<<' ';cout<<a[i*m+j]+x;}cout<<'\\n';}"],
      restored: true,
      headers: ["#include <vector>"],
      method: undefined,
      pick: r=>{let n=r(1,8),m=r(1,8);return [n,m,...Array.from({length:2*n*m},()=>r(-20,20))];},
      answer: ([n,m,...a])=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>a[i*m+j]+a[n*m+i*m+j]).join(" ")).join("\n")
    })
  ]);
})();
