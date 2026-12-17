'use strict';

// Lab 3 — часть 1. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:3,timeLimit:2,checker:'exact',template,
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
      id: 301,
      title: "Bitwise AND",
      description: "Вычислите побитовую операцию a & b.",
      input: "Два целых числа a и b через пробел.",
      output: "Одно целое число в десятичной записи: результат операции.",
      limits: "0 ≤ a, b ≤ 100.",
      edges: [[3,5],[0,0],[100,0],[99,100],[64,31],[15,15]],
      max: [100,100],
      code: ["unsigned a,b; cin >> a >> b;","cout << (a & b) << '\\n';"],
      method: "Используйте оператор &.",
      pick: r=>[r(0,100),r(0,100)],
      answer: ([a,b])=>String(BigInt(a) & BigInt(b))
    }),
    make({
      id: 302,
      title: "Bitwise OR",
      description: "Вычислите побитовую операцию a | b.",
      input: "Два целых числа a и b через пробел.",
      output: "Одно целое число в десятичной записи: результат операции.",
      limits: "1 ≤ a, b ≤ 100.",
      edges: [[3,5],[1,1],[100,1],[99,100],[64,31],[15,15]],
      max: [100,100],
      code: ["unsigned a,b; cin >> a >> b;","cout << (a | b) << '\\n';"],
      method: "Используйте оператор |.",
      pick: r=>[r(1,100),r(1,100)],
      answer: ([a,b])=>String(BigInt(a) | BigInt(b))
    }),
    make({
      id: 303,
      title: "Bitwise XOR",
      description: "Вычислите побитовую операцию a ^ b.",
      input: "Два целых числа a и b через пробел.",
      output: "Одно целое число в десятичной записи: результат операции.",
      limits: "0 ≤ a, b ≤ 100.",
      edges: [[3,5],[0,0],[100,0],[99,100],[64,31],[15,15]],
      max: [100,100],
      code: ["unsigned a,b; cin >> a >> b;","cout << (a ^ b) << '\\n';"],
      method: "Используйте оператор ^.",
      pick: r=>[r(0,100),r(0,100)],
      answer: ([a,b])=>String(BigInt(a) ^ BigInt(b))
    }),
    make({
      id: 304,
      title: "Bitwise Shift Right",
      description: "Вычислите побитовый сдвиг a >> b. Число b задаёт количество разрядов сдвига.",
      input: "Два целых числа a и b через пробел.",
      output: "Одно целое число в десятичной записи: результат операции.",
      limits: "1 ≤ a ≤ 10000000; 0 ≤ b ≤ 32.",
      edges: [[4,1],[7,0],[1,31],[1,32],[10000000,31],[10000000,0]],
      max: [10000000,32],
      code: ["unsigned long long a,b; cin >> a >> b;","cout << (a >> b) << '\\n';"],
      method: "Используйте оператор >>. Храните a в unsigned long long, чтобы сдвиг на 32 разряда был допустим.",
      pick: r=>[r(1,10000000),r(0,32)],
      answer: ([a,b])=>String(BigInt(a) >> BigInt(b))
    }),
    make({
      id: 305,
      title: "Bitwise Shift Left",
      description: "Вычислите побитовый сдвиг a << b. Число b задаёт количество разрядов сдвига.",
      input: "Два целых числа a и b через пробел.",
      output: "Одно целое число в десятичной записи: результат операции.",
      limits: "1 ≤ a ≤ 10000; 0 ≤ b ≤ 32.",
      edges: [[4,1],[7,0],[1,31],[1,32],[10000,31],[10000,0]],
      max: [10000,32],
      code: ["unsigned long long a,b; cin >> a >> b;","cout << (a << b) << '\\n';"],
      method: "Используйте оператор <<. Храните a в unsigned long long, чтобы сдвиг на 32 разряда был допустим.",
      pick: r=>[r(1,10000),r(0,32)],
      answer: ([a,b])=>String(BigInt(a) << BigInt(b))
    })
  ]);
})();

'use strict';

// Lab 3 — часть 2. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:3,timeLimit:2,checker:'exact',template,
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
      id: 306,
      title: "Venom vs Carnage",
      description: "Инвертируйте значащие биты: 8 → 7, 7 → 0.",
      input: "n",
      output: "Результат.",
      limits: "1 ≤ n ≤ 1000",
      edges: [8,7,1,2,511,512],
      max: 1000,
      code: ["unsigned n,m=0;cin>>n;for(unsigned x=n;x;x>>=1)m=(m<<1)|1;cout<<(n^m)<<'\\n';"],
      method: "Используйте побитовые операции, без фиксированной ширины.",
      pick: r=>r(1,1000),
      answer: n=>2**n.toString(2).length-1-n
    }),
    make({
      id: 307,
      title: "Bit Count",
      description: "Посчитайте единицы в восьмибитной записи.",
      input: "x",
      output: "Количество единиц.",
      limits: "1 ≤ x ≤ 255",
      edges: [1,3,8,127,128,254],
      max: 255,
      code: ["unsigned x;int c=0;cin>>x;for(int i=0;i<8;++i)c+=(x>>i)&1u;cout<<c<<'\\n';"],
      pick: r=>r(1,255),
      answer: x=>x.toString(2).replaceAll("0","").length
    }),
    make({
      id: 308,
      title: "Bit Flip",
      description: "Инвертируйте ровно девять битов, включая ведущие нули.",
      input: "n",
      output: "Десятичный результат.",
      limits: "0 ≤ n ≤ 511",
      edges: [0,1,255,256,510,341],
      max: 511,
      code: ["unsigned n;cin>>n;cout<<(n^511u)<<'\\n';"],
      method: "Используйте XOR с маской 511.",
      pick: r=>r(0,511),
      answer: n=>511-n
    }),
    make({
      id: 309,
      title: "Rightmost Set Bit",
      description: "Найдите позицию правой единицы, считая от младшего бита с нуля.",
      input: "n",
      output: "Индекс бита.",
      limits: "1 ≤ n ≤ 127",
      edges: [1,6,2,32,64,126],
      max: 127,
      code: ["unsigned n;cin>>n;int i=0;while(!(n&1u)){++i;n>>=1;}cout<<i<<'\\n';"],
      pick: r=>r(1,127),
      answer: n=>n.toString(2).match(/0*$/)[0].length
    }),
    make({
      id: 310,
      title: "From zero to hero",
      description: "Подсчитайте все цифры 0 в десятичных записях заданных положительных чисел.",
      input: "Сначала n, затем n целых чисел.",
      output: "Суммарное число нулей.",
      limits: "1 ≤ n ≤ 1000; 1 ≤ каждое число ≤ 10⁹",
      edges: [[1,100],[3,101,3,20],[1,1],[1,1000000000],[2,10010,10101],[3,9,99,999]],
      max: [1000,...Array(1000).fill(1000000000)],
      code: ["int n,c=0;cin>>n;while(n--){int x;cin>>x;while(x){if(x%10==0)++c;x/=10;}}cout<<c<<'\\n';"],
      restored: true,
      pick: r=>{const n=r(1,15);return [n,...Array.from({length:n},()=>r(1,1e9))]},
      answer: row=>row.slice(1).join("").replace(/[^0]/g,"").length
    })
  ]);
})();

'use strict';

// Lab 3 — часть 3. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:3,timeLimit:2,checker:'exact',template,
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
      id: 311,
      title: "Is it the power of two?",
      description: "Проверьте, является ли n степенью двойки (1 = 2⁰).",
      input: "Одно целое n.",
      output: "YES или NO.",
      limits: "1 ≤ n ≤ 10⁸",
      edges: [1,2,3,67108864,67108863,67108865],
      max: 100000000,
      code: ["unsigned n;cin>>n;cout<<((n&(n-1u))==0?\"YES\":\"NO\")<<'\\n';"],
      method: "Используйте выражение n & (n − 1).",
      pick: r=>r(0,1)?2**r(0,26):r(1,1e8),
      answer: n=>Number.isInteger(Math.log2(n))?"YES":"NO"
    }),
    make({
      id: 312,
      title: "Binary to Decimal",
      description: "Переведите двоичную запись в десятичное число. Допускаются ведущие нули.",
      input: "Строка из 0 и 1.",
      output: "Десятичное число без ведущих нулей.",
      limits: "Длина от 1 до 18.",
      edges: ["0","1","00101","000000000000000000","100000000000000000","1010"],
      max: "111111111111111111",
      code: ["string s;cin>>s;unsigned n=0;for(char c:s)n=2*n+c-'0';cout<<n<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      pick: r=>r(0,262143).toString(2).padStart(18,"0"),
      answer: s=>parseInt(s,2)
    }),
    make({
      id: 313,
      title: "Sum",
      description: "Сравните суммы цифр на нечётных и чётных позициях (с 1). Для пустой строки обе суммы равны 0.",
      input: "Одна строка из десятичных цифр, возможно пустая.",
      output: "YES при равенстве сумм, иначе NO.",
      limits: "Длина от 0 до 100.",
      edges: ["","1","11","0211","1010","0"],
      max: "9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999",
      code: ["string s;getline(cin,s);int d=0;for(size_t i=0;i<s.size();++i)d+=(i%2?-1:1)*(s[i]-'0');cout<<(d==0?\"YES\":\"NO\")<<'\\n';"],
      headers: ["#include <string>"],
      pick: r=>Array.from({length:r(0,100)},()=>r(0,9)).join(""),
      answer: s=>[...s].reduce((a,c,i)=>a+(i%2?-1:1)*Number(c),0)===0?"YES":"NO"
    }),
    make({
      id: 314,
      title: "Suitcase code for master Van",
      description: "Из суммы цифр с чётным значением вычтите сумму цифр с нечётным значением. Ноль добавляет 0; ответ может быть отрицательным.",
      input: "Четырёхзначное целое N.",
      output: "Одно целое со знаком.",
      limits: "1000 ≤ N ≤ 9999",
      edges: [1000,1234,2468,1357,8080,9000],
      max: 9999,
      code: ["int n,d=0;cin>>n;while(n){int c=n%10;d+=c%2?-c:c;n/=10;}cout<<d<<'\\n';"],
      restored: true,
      pick: r=>r(1000,9999),
      answer: n=>[...String(n)].reduce((a,c)=>a+(Number(c)%2?-1:1)*Number(c),0)
    }),
    make({
      id: 315,
      title: "Dec to Hex",
      description: "Переведите число в одну шестнадцатеричную цифру.",
      input: "Целое n.",
      output: "Один символ из 0–9, A–F.",
      limits: "0 ≤ n ≤ 15",
      edges: [0,1,8,9,10,14],
      max: 15,
      code: ["int n;cin>>n;cout<<\"0123456789ABCDEF\"[n]<<'\\n';"],
      pick: r=>r(0,15),
      answer: n=>n.toString(16).toUpperCase()
    })
  ]);
})();

'use strict';

// Lab 3 — часть 4. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:3,timeLimit:2,checker:'exact',template,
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
      id: 316,
      title: "Decimal to Binary",
      description: "Переведите десятичное число в систему счисления с основанием 2.",
      input: "Целое n.",
      output: "Запись без ведущих нулей. Для нуля выведите 0.",
      limits: "0 ≤ n ≤ 10⁹",
      edges: [0,1,15,16,255,536870912],
      max: 1000000000,
      code: ["unsigned n;cin>>n;string s;do{s+=\"0123456789ABCDEF\"[n%2];n/=2;}while(n);reverse(s.begin(),s.end());cout<<s<<'\\n';"],
      headers: ["#include <string>","#include <algorithm>"],
      pick: r=>r(0,1e9),
      answer: n=>n.toString(2).toUpperCase()
    }),
    make({
      id: 317,
      title: "Decimal to Hexadecimal",
      description: "Переведите десятичное число в систему счисления с основанием 16.",
      input: "Целое n.",
      output: "Запись без ведущих нулей. Для нуля выведите 0. Буквы A–F заглавные.",
      limits: "0 ≤ n ≤ 10⁹",
      edges: [0,1,15,16,255,536870912],
      max: 1000000000,
      code: ["unsigned n;cin>>n;string s;do{s+=\"0123456789ABCDEF\"[n%16];n/=16;}while(n);reverse(s.begin(),s.end());cout<<s<<'\\n';"],
      headers: ["#include <string>","#include <algorithm>"],
      pick: r=>r(0,1e9),
      answer: n=>n.toString(16).toUpperCase()
    }),
    make({
      id: 318,
      title: "Bit: check, set, clear",
      description: "Проверьте, установите и сбросьте бит k. Каждую операцию выполняйте от исходного n, не от результата предыдущей.",
      input: "Два целых числа n и k. Индекс k отсчитывается справа с нуля.",
      output: "Три десятичных числа через пробел: значение бита (0 или 1), n с установленным битом, n со сброшенным битом.",
      limits: "0 ≤ n ≤ 10⁹; 0 ≤ k ≤ 30.",
      edges: [[0,0],[5,2],[5,1],[0,30],[1000000000,0],[1000000000,29]],
      max: [1000000000,30],
      code: ["unsigned long long n;unsigned k;cin>>n>>k;const auto m=1ULL<<k;cout<<((n&m)?1:0)<<' '<<(n|m)<<' '<<(n&~m)<<'\\n';"],
      restored: true,
      pick: r=>[r(0,1e9),r(0,30)],
      answer: ([n,k])=>{const x=BigInt(n),m=1n<<BigInt(k);return [x&m?1:0,x|m,x&~m].join(" ");}
    })
  ]);
})();
