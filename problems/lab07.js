'use strict';

// Lab 7 — часть 1. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  function make({id,title,description,input,output,limits,method,restored,headers,code,signature,implementation,stub,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? row.join(' ') : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:7,timeLimit:2,checker:id===702?'float':'exact',
      template:['#include <iostream>',...(headers||[]),'using namespace std;',signature+' {','    // TODO: реализуйте функцию.','    return '+stub+';','}','int main() {',...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      statement:[
        ...(restored ? ['> ⚠ условие восстановлено, может отличаться от оригинала eJudge'] : []),
        description, '## Входные данные',input, '## Выходные данные',output,
        '## Ограничения',limits,
        ...(method ? ['## Ограничение по методу',method+' Автоматически не проверяется.'] : [])
      ].join('\n\n'),
      solution:['#include <iostream>',...(headers||[]),'using namespace std;',signature+' {','    '+implementation,'}','int main() {',
        ...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      tests
    };
  }
  registerProblems([
    make({
      id: 701,
      title: "A+B",
      description: "Найдите сумму a и b.",
      input: "Два целых числа a и b.",
      output: "Их сумма.",
      limits: "−100 ≤ a,b ≤ 100.",
      edges: [[2,3],[-7,4],[0,0],[-100,-100],[100,-100],[0,-1]],
      max: [100,100],
      code: ["int a,b;cin>>a>>b;cout<<sum(a,b)<<'\\n';"],
      headers: [],
      restored: false,
      method: "Реализуйте функцию int sum(int a, int b) и вызовите её из main.",
      signature: "int sum(int a, int b)",
      implementation: "return a+b;",
      stub: "0",
      pick: r=>[r(-100,100),r(-100,100)],
      answer: ([a,b])=>a+b
    }),
    make({
      id: 702,
      title: "Hypotenuse",
      description: "Вычислите длину гипотенузы прямоугольного треугольника.",
      input: "Два вещественных числа a и b, десятичный разделитель — точка.",
      output: "Длина гипотенузы с тремя знаками после точки.",
      limits: "1 ≤ a,b ≤ 100 000.",
      edges: [[3,4],[1,1],[1.5,2],[1,100000],[99999.5,1.25],[6,8]],
      max: [100000,100000],
      code: ["double a,b;cin>>a>>b;cout<<fixed<<setprecision(3)<<hypotenuse(a,b)<<'\\n';"],
      headers: ["#include <cmath>","#include <iomanip>"],
      restored: true,
      method: "Реализуйте функцию double hypotenuse(double a, double b) и вызовите её из main.",
      signature: "double hypotenuse(double a, double b)",
      implementation: "return std::hypot(a,b);",
      stub: "0.0",
      pick: r=>[r(100,10000000)/100,r(100,10000000)/100],
      answer: ([a,b])=>Math.hypot(a,b).toFixed(3)
    }),
    make({
      id: 703,
      title: "Positive number",
      description: "Найдите абсолютное значение n. Ноль остаётся нулём.",
      input: "Одно целое n.",
      output: "Модуль n.",
      limits: "−1000 ≤ n ≤ 1000.",
      edges: [-3,0,1,-1000,-1,999],
      max: 1000,
      code: ["int n;cin>>n;cout<<toPositive(n)<<'\\n';"],
      headers: [],
      restored: false,
      method: "Реализуйте функцию int toPositive(int n) и вызовите её из main.",
      signature: "int toPositive(int n)",
      implementation: "return n<0?-n:n;",
      stub: "0",
      pick: r=>r(-1000,1000),
      answer: n=>Math.abs(n)
    }),
    make({
      id: 704,
      title: "Valid Number",
      description: "Проверьте, чётна ли каждая цифра десятичной записи n. Ноль — чётная цифра.",
      input: "Одно целое n.",
      output: "Valid, если все цифры чётные, иначе Not valid. Регистр важен.",
      limits: "1 ≤ n ≤ 10¹⁰.",
      edges: [2048,2081,1,8,2000000000,9999999998],
      max: 10000000000,
      code: ["long long n;cin>>n;cout<<(hasOnlyEvenDigits(n)?\"Valid\":\"Not valid\")<<'\\n';"],
      headers: [],
      restored: false,
      method: "Реализуйте функцию bool hasOnlyEvenDigits(long long n) и вызовите её из main.",
      signature: "bool hasOnlyEvenDigits(long long n)",
      implementation: "while(n){if(n%2)return false;n/=10;}return true;",
      stub: "false",
      pick: r=>r(0,1)?Number("2"+Array.from({length:9},()=>"02468"[r(0,4)]).join("")):r(1,10000000000),
      answer: n=>/^[02468]+$/.test(String(n))?"Valid":"Not valid"
    }),
    make({
      id: 705,
      title: "Is a Number Usual?",
      description: "У числа должны быть только простые делители из множества {2, 3, 5}. Не обязательно, чтобы присутствовали все три.",
      input: "Одно целое num.",
      output: "Yes, если посторонних простых делителей нет, иначе No.",
      limits: "2 ≤ num ≤ 10⁸.",
      edges: [60,77,2,7,9765625,14],
      max: 100000000,
      code: ["int n;cin>>n;cout<<(isUsual(n)?\"Yes\":\"No\")<<'\\n';"],
      headers: ["#include <initializer_list>"],
      restored: false,
      method: "Реализуйте функцию bool isUsual(int num) и вызовите её из main.",
      signature: "bool isUsual(int num)",
      implementation: "for(int p:{2,3,5})while(num%p==0)num/=p;return num==1;",
      stub: "false",
      pick: r=>r(0,1)?2**r(1,8)*3**r(0,5)*5**r(0,4):r(2,100000000),
      answer: n=>{for(const p of [2,3,5])while(n%p===0)n/=p;return n===1?"Yes":"No";}
    })
  ]);
})();

'use strict';

// Lab 7 — часть 1. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  function make({id,title,description,input,output,limits,method,restored,headers,code,signature,implementation,stub,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? row.join(' ') : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:7,timeLimit:2,checker:id===707?'float':'exact',
      template:['#include <iostream>',...(headers||[]),'using namespace std;',signature+' {','    // TODO: реализуйте функцию.',stub===''?'    return;':'    return '+stub+';','}','int main() {',...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      statement:[
        ...(restored ? ['> ⚠ условие восстановлено, может отличаться от оригинала eJudge'] : []),
        description, '## Входные данные',input, '## Выходные данные',output,
        '## Ограничения',limits,
        ...(method ? ['## Ограничение по методу',method+' Автоматически не проверяется.'] : [])
      ].join('\n\n'),
      solution:['#include <iostream>',...(headers||[]),'using namespace std;',signature+' {','    '+implementation,'}','int main() {',
        ...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      tests
    };
  }
  registerProblems([
    make({
      id: 706,
      title: "Lucky ticket",
      description: "Сумма цифр должна делиться на последнюю цифру. Если последняя цифра 0, билет не считается счастливым.",
      input: "Одно целое n.",
      output: "Yes или No.",
      limits: "1 ≤ n ≤ 10⁹.",
      edges: [12,21,10,6,123,999999999],
      max: 1000000000,
      signature: "bool isLucky(int n)",
      stub: "false",
      implementation: "int k=n%10,s=0;while(n){s+=n%10;n/=10;}return k!=0&&s%k==0;",
      code: ["int n;cin>>n;cout<<(isLucky(n)?\"Yes\":\"No\")<<'\\n';"],
      headers: [],
      restored: true,
      method: "Реализуйте bool isLucky(int n) и вызовите её из main.",
      pick:r=>r(1,1e9),
      answer:n=>[...String(n)].reduce((s,c)=>s+Number(c),0)%(n%10)===0?"Yes":"No"
    }),
    make({
      id: 707,
      title: "Percent of girls",
      description: "Найдите процент девочек в группе из n человек, если девочек m.",
      input: "Целые n и m.",
      output: "Процент с тремя знаками после точки.",
      limits: "1 ≤ n ≤ 10⁶; 0 ≤ m ≤ n.",
      edges: [[3,1],[1,0],[1,1],[7,1],[100,50],[999999,0]],
      max: [1000000,999999],
      signature: "double percent(int n, int m)",
      stub: "0.0",
      implementation: "return m*100.0/n;",
      code: ["int n,m;cin>>n>>m;cout<<fixed<<setprecision(3)<<percent(n,m)<<'\\n';"],
      headers: ["#include <iomanip>"],
      restored: true,
      method: "Реализуйте double percent(int n, int m) и вызовите её из main.",
      pick:r=>{let n=r(1,1e6);return [n,r(0,n)];},
      answer:([n,m])=>(m*100/n).toFixed(3)
    }),
    make({
      id: 708,
      title: "Is It Prime?",
      description: "Проверьте, является ли число простым. 1 не простое.",
      input: "Целое x.",
      output: "Yes или No.",
      limits: "1 ≤ x ≤ 10⁶.",
      edges: [1,2,3,4,999983,998001],
      max: 1000000,
      signature: "bool isPrime(int num)",
      stub: "false",
      implementation: "if(num<2)return false;for(int i=2;i<=num/i;i++)if(num%i==0)return false;return true;",
      code: ["int n;cin>>n;cout<<(isPrime(n)?\"Yes\":\"No\")<<'\\n';"],
      headers: [],
      restored: true,
      method: "Реализуйте bool isPrime(int num) и вызовите её из main.",
      pick:r=>r(1,1e6),
      answer:n=>n>1&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(i=>n%i!==0)?"Yes":"No"
    }),
    make({
      id: 709,
      title: "Reverse the array",
      description: "Выведите элементы в обратном порядке.",
      input: "n, затем n целых чисел.",
      output: "Развёрнутый массив в одной строке через пробел.",
      limits: "1 ≤ n ≤ 100 000; |элемент| ≤ 10⁹.",
      edges: [[3,1,2,3],[1,0],[2,-1000000000,1000000000],[3,-1,0,2],[3,5,5,5],[2,1,0]],
      max: [100000,...Array.from({length:100000},(_,i)=>i%3)],
      signature: "void printReversed(const vector<int>& a)",
      stub: "",
      implementation: "for(size_t i=a.size();i>0;--i){if(i!=a.size())cout<<' ';cout<<a[i-1];}cout<<'\\n';",
      code: ["int n;cin>>n;vector<int>a(n);for(int&x:a)cin>>x;printReversed(a);"],
      headers: ["#include <vector>"],
      restored: true,
      method: "Реализуйте void printReversed(const vector<int>& a) и вызовите её из main.",
      pick:r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-100,100))]},
      answer:a=>a.slice(1).reverse().join(" ")
    }),
    make({
      id: 710,
      title: "Books",
      description: "Проверьте, есть ли среди книг идентификатор x.",
      input: "n, затем n идентификаторов, затем x.",
      output: "Yes или No.",
      limits: "0 ≤ n ≤ 10 000; 1 ≤ ID и x ≤ 10⁹.",
      edges: [[3,2,5,9,5],[0,1],[1,1,2],[2,7,7,7],[1,1000000000,1000000000],[3,1,2,3,4]],
      max: [10000,...Array(9999).fill(1),1000000000,1000000000],
      signature: "bool hasBook(const vector<int>& a, int x)",
      stub: "false",
      implementation: "for(int v:a)if(v==x)return true;return false;",
      code: ["int n,x;cin>>n;vector<int>a(n);for(int&v:a)cin>>v;cin>>x;cout<<(hasBook(a,x)?\"Yes\":\"No\")<<'\\n';"],
      headers: ["#include <vector>"],
      restored: true,
      method: "Реализуйте bool hasBook(const vector<int>& a, int x) и вызовите её из main.",
      pick:r=>{let n=r(0,25);return [n,...Array.from({length:n+1},()=>r(1,9))]},
      answer:a=>a.slice(1,-1).includes(a.at(-1))?"Yes":"No"
    })
  ]);
})();

'use strict';

// Lab 7 — часть 1. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  function make({id,title,description,input,output,limits,method,restored,headers,code,signature,implementation,stub,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? row.join(' ') : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:7,timeLimit:2,checker:id===707?'float':'exact',
      template:['#include <iostream>',...(headers||[]),'using namespace std;',signature+' {','    // TODO: реализуйте функцию.','    return '+stub+';','}','int main() {',...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      statement:[
        ...(restored ? ['> ⚠ условие восстановлено, может отличаться от оригинала eJudge'] : []),
        description, '## Входные данные',input, '## Выходные данные',output,
        '## Ограничения',limits,
        ...(method ? ['## Ограничение по методу',method+' Автоматически не проверяется.'] : [])
      ].join('\n\n'),
      solution:['#include <iostream>',...(headers||[]),'using namespace std;',signature+' {','    '+implementation,'}','int main() {',
        ...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      tests
    };
  }
  registerProblems([
    make({
      id: 711,
      title: "Difference between two arrays",
      description: "Найдите модуль поэлементной разности двух массивов.",
      input: "n, затем массив a и массив b по n элементов.",
      output: "n разностей через пробел.",
      limits: "1 ≤ n ≤ 10 000; |элемент| ≤ 10⁹.",
      edges: [[2,5,1,3,4],[1,-1000000000,1000000000],[1,0,0],[2,1,2,1,2],[2,0,-3,-1,1],[2,-1000000000,-1000000000,1000000000,1000000000]],
      max: [10000,...Array(20000).fill(1)],
      signature: "vector<long long> differences(const vector<int>& a, const vector<int>& b)",
      stub: "{}",
      implementation: "vector<long long>v;for(size_t i=0;i<a.size();++i){long long d=(long long)a[i]-b[i];v.push_back(d<0?-d:d);}return v;",
      code: ["int n;cin>>n;vector<int>a(n),b(n);for(int&x:a)cin>>x;for(int&x:b)cin>>x;auto v=differences(a,b);for(size_t i=0;i<v.size();++i){if(i)cout<<' ';cout<<v[i];}cout<<'\\n';"],
      headers: ["#include <vector>"],
      restored: true,
      method: "Реализуйте vector<long long> differences(const vector<int>& a, const vector<int>& b) и вызовите её из main.",
      pick:r=>{let n=r(1,30);return [n,...Array.from({length:n*2},()=>r(-9,9))]},
      answer:([n,...a])=>a.slice(0,n).map((x,i)=>Math.abs(x-a[n+i])).join(" ")
    }),
    make({
      id: 712,
      title: "How many elements are the same?",
      description: "Элементы можно переставлять. Найдите максимум равных пар между массивами; одно вхождение можно использовать лишь один раз.",
      input: "n, затем два массива из n целых чисел.",
      output: "Число пар.",
      limits: "1 ≤ n ≤ 10 000; |элемент| ≤ 10⁹.",
      edges: [[3,1,1,2,1,2,2],[1,8,9],[2,2,1,1,2],[1,-1,-1],[3,1,1,1,1,9,9],[2,-1000000000,1000000000,1000000000,-1000000000]],
      max: [10000,...Array(20000).fill(1)],
      signature: "int countMatches(const vector<int>& a, const vector<int>& b)",
      stub: "0",
      implementation: "map<int,int>m;for(int x:a)++m[x];int s=0;for(int x:b)if(m[x]>0){--m[x];++s;}return s;",
      code: ["int n;cin>>n;vector<int>a(n),b(n);for(int&x:a)cin>>x;for(int&x:b)cin>>x;cout<<countMatches(a,b)<<'\\n';"],
      headers: ["#include <vector>","#include <map>"],
      restored: true,
      method: "Реализуйте int countMatches(const vector<int>& a, const vector<int>& b) и вызовите её из main.",
      pick:r=>{let n=r(1,30);return [n,...Array.from({length:n*2},()=>r(-9,9))]},
      answer:([n,...a])=>{const m=new Map;for(const x of a.slice(0,n))m.set(x,(m.get(x)||0)+1);return a.slice(n).reduce((s,x)=>{let v=m.get(x)||0;if(v)m.set(x,v-1);return s+Number(v>0)},0);}
    }),
    make({
      id: 713,
      title: "Missing Group",
      description: "Перечислите мысленно отсутствующие номера от 1 до 1000 по возрастанию. Найдите X-й. Повторяющиеся присутствующие номера учитываются один раз.",
      input: "n, затем n номеров и число X.",
      output: "Искомый номер или −1, если отсутствующих меньше X.",
      limits: "0 ≤ n ≤ 1000; номера и X от 1 до 1000.",
      edges: [[3,1,1,3,1],[3,1,1,3,2],[0,1000],[0,1],[1,1000,1000],[1,1,999]],
      max: [1000,...Array.from({length:1000},(_,i)=>i+1),1],
      signature: "int findNthNumber(const vector<int>& a, int x)",
      stub: "-1",
      implementation: "bool have[1001]={};for(int v:a)have[v]=true;for(int i=1;i<=1000;i++)if(!have[i]&&--x==0)return i;return -1;",
      code: ["int n,x;cin>>n;vector<int>a(n);for(int&v:a)cin>>v;cin>>x;cout<<findNthNumber(a,x)<<'\\n';"],
      headers: ["#include <vector>"],
      restored: true,
      method: "Реализуйте int findNthNumber(const vector<int>& a, int x) и вызовите её из main.",
      pick:r=>{let n=r(0,50);return [n,...Array.from({length:n},()=>r(1,1000)),r(1,1000)]},
      answer:a=>{const s=new Set(a.slice(1,-1));return Array.from({length:1000},(_,i)=>i+1).filter(x=>!s.has(x))[a.at(-1)-1]??-1;}
    }),
    make({
      id: 714,
      title: "Array transpose",
      description: "Транспонируйте матрицу. Столбец j становится строкой j.",
      input: "n, m, затем n строк по m чисел.",
      output: "m строк по n чисел через пробел.",
      limits: "1 ≤ n,m ≤ 1000; |элемент| ≤ 10⁹. Сетевой стресс-тест 480×480, 1000×1000 отдельно локально.",
      edges: [[2,3,1,2,3,4,5,6],[1,1,0],[2,1,-1000000000,1000000000],[1,2,5,6],[2,2,0,0,0,0],[2,2,1,-1,8,0]],
      max: [480,480,...Array.from({length:480*480},(_,i)=>i%2)],
      signature: "vector<vector<int>> transpose(const vector<vector<int>>& a)",
      stub: "{}",
      implementation: "vector<vector<int>> t(a[0].size(),vector<int>(a.size()));for(size_t i=0;i<a.size();i++)for(size_t j=0;j<a[i].size();j++)t[j][i]=a[i][j];return t;",
      code: ["ios::sync_with_stdio(false);cin.tie(nullptr);int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&row:a)for(int&x:row)cin>>x;for(auto&row:transpose(a)){for(size_t j=0;j<row.size();j++){if(j)cout<<' ';cout<<row[j];}cout<<'\\n';}"],
      headers: ["#include <vector>"],
      restored: true,
      method: "Реализуйте vector<vector<int>> transpose(const vector<vector<int>>& a) и вызовите её из main.",
      pick:r=>{const n=r(1,8),m=r(1,8);return [n,m,...Array.from({length:n*m},()=>r(-9,9))]},
      answer:([n,m,...a])=>Array.from({length:m},(_,j)=>Array.from({length:n},(_,i)=>a[i*m+j]).join(" ")).join("\n")
    }),
    make({
      id: 715,
      title: "Valid string",
      description: "Проверьте, содержит ли строка не меньше n цифр ASCII. Цифры не обязаны стоять подряд.",
      input: "Полная строка s и число n на следующей строке.",
      output: "YES или NO.",
      limits: "Длина s и n от 0 до 100 000.",
      edges: ["a1b2\n2","1a2\n3","\n0","aaa\n0","1 2 3\n3","abc\n1"],
      max: "1".repeat(100000)+"\n100000",
      signature: "bool hasAtLeastDigits(const string& s, int n)",
      stub: "false",
      implementation: "int c=0;for(char x:s)c+=x>='0'&&x<='9';return c>=n;",
      code: ["string s;int n;getline(cin,s);cin>>n;cout<<(hasAtLeastDigits(s,n)?\"YES\":\"NO\")<<'\\n';"],
      headers: ["#include <string>"],
      restored: true,
      method: "Реализуйте bool hasAtLeastDigits(const string& s, int n) и вызовите её из main.",
      pick:r=>"a1".repeat(r(0,40))+"\n"+r(0,40),
      answer:s=>{let [a,n]=s.split("\n");return (a.match(/[0-9]/g)||[]).length>=Number(n)?"YES":"NO";}
    })
  ]);
})();

'use strict';

// Lab 7 — часть 1. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  function make({id,title,description,input,output,limits,method,restored,headers,code,signature,implementation,stub,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? row.join(' ') : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:7,timeLimit:2,checker:id===707?'float':'exact',
      template:['#include <iostream>',...(headers||[]),'using namespace std;',...(id===720 ? ['long long calculate(long long a, char op, long long b) { return 0; }','string encode(long long n) { return {}; }'] : []),signature+' {','    // TODO: реализуйте функцию.','    return '+stub+';','}','int main() {',...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      statement:[
        ...(restored ? ['> ⚠ условие восстановлено, может отличаться от оригинала eJudge'] : []),
        description, '## Входные данные',input, '## Выходные данные',output,
        '## Ограничения',limits,
        ...(method ? ['## Ограничение по методу',method+' Автоматически не проверяется.'] : [])
      ].join('\n\n'),
      solution:['#include <iostream>',...(headers||[]),'using namespace std;',...(id===720 ? ['const string codes[]={"ZER","ONE","TWO","THR","FOU","FIV","SIX","SEV","EIG","NIN"};', 'long long calculate(long long a,char op,long long b){return op==\'+\'?a+b:op==\'-\'?a-b:a*b;}', 'string encode(long long n){string out;bool neg=n<0;if(neg)n=-n;do{out=codes[n%10]+out;n/=10;}while(n);return neg?"-"+out:out;}'] : []),signature+' {','    '+implementation,'}','int main() {',
        ...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      tests
    };
  }
  registerProblems([
    make({
      id: 716,
      title: "Valid string --- 2",
      description: "Проверьте, есть ли подряд не менее n цифр ASCII. n=0 всегда подходит.",
      input: "Полная строка s, затем число n.",
      output: "Valid или Not valid.",
      limits: "Длина s и n от 0 до 100 000.",
      edges: ["ab122q\n3","1a2\n2","\n0","\n1","99\n3","abc\n0"],
      max: "1".repeat(100000)+"\n100000",
      signature: "bool hasDigitRun(const string& s, int n)",
      stub: "false",
      implementation: "if(n==0)return true;int c=0;for(char x:s){c=x>='0'&&x<='9'?c+1:0;if(c>=n)return true;}return false;",
      code: ["string s;int n;getline(cin,s);cin>>n;cout<<(hasDigitRun(s,n)?\"Valid\":\"Not valid\")<<'\\n';"],
      headers: ["#include <string>"],
      restored: true,
      method: "Реализуйте bool hasDigitRun(const string& s, int n) и вызовите её из main.",
      pick:r=>"a12".repeat(r(0,30))+"\n"+r(0,5),
      answer:s=>{let [a,n]=s.split("\n");return Math.max(0,...(a.match(/[0-9]+/g)||[]).map(x=>x.length))>=Number(n)?"Valid":"Not valid";}
    }),
    make({
      id: 717,
      title: "Ali",
      description: "Если вся строка равна 1, верните true; если равна 0, верните false. Иначе оставьте строку неизменной.",
      input: "Одна полная строка, включая пробелы.",
      output: "Результат преобразования.",
      limits: "Длина 0…100 000, печатный ASCII.",
      edges: ["1","0"," 1","0 ","","01"],
      max: "x".repeat(100000),
      signature: "string strToBool(string str)",
      stub: "{}",
      implementation: "if(str==\"1\")return \"true\";if(str==\"0\")return \"false\";return str;",
      code: ["string s;getline(cin,s);cout<<strToBool(s)<<'\\n';"],
      headers: ["#include <string>"],
      restored: true,
      method: "Реализуйте string strToBool(string str) и вызовите её из main.",
      pick:r=>Array.from({length:r(1,60)},()=>String.fromCharCode(r(32,126))).join(""),
      answer:s=>s==="1"?"true":s==="0"?"false":s
    }),
    make({
      id: 718,
      title: "Dec to Hex.",
      description: "Переведите N в шестнадцатеричную систему.",
      input: "Одно целое N.",
      output: "Запись без ведущих нулей, A…F заглавные; 0 выводится как 0.",
      limits: "0 ≤ N ≤ 10⁹.",
      edges: [0,15,16,255,1,1048576],
      max: 1000000000,
      signature: "string toHex(int n)",
      stub: "{}",
      implementation: "string s;do{s+=\"0123456789ABCDEF\"[n%16];n/=16;}while(n);reverse(s.begin(),s.end());return s;",
      code: ["int n;cin>>n;cout<<toHex(n)<<'\\n';"],
      headers: ["#include <string>","#include <algorithm>"],
      restored: true,
      method: "Реализуйте string toHex(int n) и вызовите её из main.",
      pick:r=>r(0,1e9),
      answer:n=>n.toString(16).toUpperCase()
    }),
    make({
      id: 719,
      title: "Bonapity",
      description: "Сравните пары слов без учёта регистра. Буквы b и p эквивалентны друг другу, как и i и e. Слова разной длины не эквивалентны.",
      input: "t, затем t пар английских слов, разделённых пробельными символами.",
      output: "Yes или No для каждой пары, по одному ответу на строку.",
      limits: "1 ≤ t ≤ 100; слова по 1…1000 букв.",
      edges: [[2,"Bi","pE","Bb","bb"],[1,"bit","pet"],[1,"x","p"],[1,"a","aa"],[1,"EEEE","IIII"],[1,"q","Q"]],
      max: [100,...Array.from({length:100},()=>["b".repeat(1000),"P".repeat(1000)]).flat()],
      signature: "bool equivalent(const string& a, const string& b)",
      stub: "false",
      implementation: "if(a.size()!=b.size())return false;auto f=[](unsigned char c){int x=tolower(c);return x=='p'?'b':x=='e'?'i':x;};for(size_t i=0;i<a.size();i++)if(f(a[i])!=f(b[i]))return false;return true;",
      code: ["int n;cin>>n;while(n--){string a,b;cin>>a>>b;cout<<(equivalent(a,b)?\"Yes\":\"No\")<<'\\n';}"],
      headers: ["#include <string>","#include <cctype>"],
      restored: true,
      method: "Реализуйте bool equivalent(const string& a, const string& b) и вызовите её из main.",
      pick:r=>[2,"b".repeat(r(1,40)),"P".repeat(r(1,40)),"HELLO","hillo"],
      answer:([n,...a])=>{let f=s=>s.toLowerCase().replaceAll("p","b").replaceAll("e","i");return Array.from({length:n},(_,i)=>f(a[2*i])===f(a[2*i+1])?"Yes":"No").join("\n");}
    }),
    make({
      id: 720,
      title: "String calculator with functions",
      description: "Вычислите выражение из двух закодированных неотрицательных целых. Коды цифр 0…9: ZER ONE TWO THR FOU FIV SIX SEV EIG NIN.",
      input: "Одно выражение без пробелов, с одним оператором +, - или *. Операнды — из 1…9 кодов цифр, ведущие нули разрешены.",
      output: "Коды результата без ведущих нулей (ZER для нуля). Для отрицательного результата сначала обычный знак -.",
      limits: "От 1 до 9 цифр в каждом операнде.",
      edges: ["ONE+TWO","ONE-THR","NIN*NIN","ZERZER*THR","ONE-ONE","NINNIN+ONE"],
      max: "NIN".repeat(9)+"*"+"NIN".repeat(9),
      signature: "long long decode(const string& s)",
      stub: "0",
      implementation: "long long n=0;for(size_t i=0;i<s.size();i+=3)for(int d=0;d<10;d++)if(s.compare(i,3,codes[d])==0){n=n*10+d;break;}return n;",
      code: ["string s;cin>>s;auto i=s.find_first_of(\"+-*\");cout<<encode(calculate(decode(s.substr(0,i)),s[i],decode(s.substr(i+1))))<<'\\n';"],
      headers: ["#include <string>"],
      restored: true,
      method: "Реализуйте и вызовите decode, calculate и encode.",
      pick:r=>{let c=["ZER","ONE","TWO","THR","FOU","FIV","SIX","SEV","EIG","NIN"],w=()=>Array.from({length:r(1,9)},()=>c[r(0,9)]).join("");return w()+"+-*"[r(0,2)]+w();},
      answer:s=>{let c=["ZER","ONE","TWO","THR","FOU","FIV","SIX","SEV","EIG","NIN"];let [a,o,b]=s.split(/([+*-])/);let d=x=>BigInt(x.match(/.../g).map(y=>c.indexOf(y)).join(""));let x=d(a),y=d(b),z=o==="+"?x+y:o==="-"?x-y:x*y;return [...String(z)].map(n=>n==="-"?"-":c[n]).join("");}
    })
  ]);
})();

'use strict';

// Lab 7 — часть 1. Части можно добавлять в конец этого файла.
(() => {
  const template = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  function make({id,title,description,input,output,limits,method,restored,headers,code,signature,implementation,stub,edges,pick,max,answer}) {
    const rng = mulberry32(id);
    const random = (lo,hi) => lo + Math.floor(rng() * (hi-lo+1));
    const tests = [...edges, ...Array.from({length:6},()=>pick(random)), max].map(row => ({
      input: (Array.isArray(row) ? row.join(' ') : String(row))+'\n',
      output: String(answer(row))+'\n'
    }));
    return {
      id:String(id),title,lab:7,timeLimit:2,checker:id===707?'float':'exact',
      template:['#include <iostream>',...(headers||[]),'using namespace std;',signature+' {','    // TODO: реализуйте функцию.','    return '+stub+';','}','int main() {',...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      statement:[
        ...(restored ? ['> ⚠ условие восстановлено, может отличаться от оригинала eJudge'] : []),
        description, '## Входные данные',input, '## Выходные данные',output,
        '## Ограничения',limits,
        ...(method ? ['## Ограничение по методу',method+' Автоматически не проверяется.'] : [])
      ].join('\n\n'),
      solution:['#include <iostream>',...(headers||[]),'using namespace std;',signature+' {','    '+implementation,'}','int main() {',
        ...code.map(line=>'    '+line),'    return 0;','}',''].join('\n'),
      tests
    };
  }
  registerProblems([
    make({
      id: 721,
      title: "Digits and Letters",
      description: "Подсчитайте цифры и английские буквы в полной строке ASCII. Остальные символы игнорируйте.",
      input: "Одна строка.",
      output: "Количество цифр, затем букв через пробел.",
      limits: "Длина 1…100.",
      edges: ["aB12?","123","ABC"," ","a b 0","-+=!"],
      max: "aZ01!".repeat(20),
      signature: "pair<int,int> countDigitsAndLetters(const string& s)",
      stub: "{}",
      implementation: "int d=0,l=0;for(unsigned char c:s){d+=isdigit(c)!=0;l+=isalpha(c)!=0;}return {d,l};",
      code: ["string s;getline(cin,s);auto [d,l]=countDigitsAndLetters(s);cout<<d<<' '<<l<<'\\n';"],
      headers: ["#include <string>","#include <utility>","#include <cctype>"],
      restored: true,
      method: "Реализуйте countDigitsAndLetters. Используйте isdigit и isalpha, передавая символ как unsigned char.",
      pick:r=>Array.from({length:r(1,60)},()=>String.fromCharCode(r(32,126))).join(""),
      answer:s=>[(s.match(/[0-9]/g)||[]).length,(s.match(/[a-z]/gi)||[]).length].join(" ")
    }),
    make({
      id: 722,
      title: "GCD",
      description: "Найдите наибольший общий делитель двух положительных целых чисел.",
      input: "Два целых числа a и b.",
      output: "Их НОД.",
      limits: "1 ≤ a,b ≤ 10⁹.",
      edges: [[12,18],[7,13],[1,1],[1,1000000000],[1000000000,2],[999999999,1000000000]],
      max: [1000000000,1000000000],
      signature: "int gcd(int a, int b)",
      stub: "0",
      implementation: "while(b){int r=a%b;a=b;b=r;}return a;",
      code: ["int a,b;cin>>a>>b;cout<<::gcd(a,b)<<'\\n';"],
      headers: [],
      restored: true,
      method: "Реализуйте функцию int gcd(int a, int b) алгоритмом Евклида.",
      pick:r=>[r(1,1e9),r(1,1e9)],
      answer:([a,b])=>{while(b)[a,b]=[b,a%b];return a;}
    })
  ]);
})();
