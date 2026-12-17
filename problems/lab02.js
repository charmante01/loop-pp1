'use strict';

// Lab 2 — часть 1 (201–205). Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:2,timeLimit:2,checker:'exact',template,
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
      id:201,title:'Decimal cube',
      description:'Вычислите куб вещественного числа n.',
      input:'Одно вещественное число n. Дробная часть отделяется точкой.',
      output:'Выведите n³ ровно с шестью знаками после десятичной точки, включая нули в конце.',
      limits:'1 ≤ n ≤ 100.',
      headers:['#include <iomanip>'],
      code:['long double n;', 'cin >> n;', "cout << fixed << setprecision(6) << n * n * n << '\\n';"],
      edges:['1','2.5','1.25','1.001','99.999','1.000001'],
      pick:r=>(r(1000,99999)/1000).toFixed(3),max:'100',
      answer:s=>(Number(s)**3).toFixed(6)
    }),
    make({
      id:202,title:'Exchange Two Values',
      description:'Поменяйте местами значения переменных a и b.',
      input:'В одной строке даны два целых числа a и b через пробел.',
      output:'Выведите новые значения a и b в одной строке через пробел.',
      limits:'−100 ≤ a, b ≤ 100.',
      restored:true,
      method:'Не используйте swap() и не выводите исходные значения сразу в порядке b, a. Сначала обменяйте значения переменных, затем выведите a и b.',
      code:['int a, b;', 'cin >> a >> b;', 'const int saved = a;', 'a = b;', 'b = saved;', "cout << a << ' ' << b << '\\n';"],
      edges:[[3,5],[-7,4],[0,0],[1,1],[-100,-100],[0,100]],
      pick:r=>[r(-100,100),r(-100,100)],max:[-100,100],answer:([a,b])=>b+' '+a
    }),
    make({
      id:203,title:'Change Char',
      description:'Увеличьте ASCII-код заданного символа на 1 и выведите получившийся символ.',
      input:'Один печатный символ ASCII без пробела.',
      output:'Один символ, а не числовой код.',
      limits:'33 ≤ ASCII-код входного символа ≤ 125. Тогда результат остаётся печатным.',
      restored:true,
      code:['char ch;', 'cin >> ch;', "cout << static_cast<char>(ch + 1) << '\\n';"],
      edges:['A','9','!','Z','z','@'],
      pick:r=>String.fromCharCode(r(33,125)),max:'}',answer:c=>String.fromCharCode(c.charCodeAt(0)+1)
    }),
    make({
      id:204,title:'Odd or Even',
      description:'Определите, является ли ненулевое число чётным или нечётным. Для нуля выведите отдельный ответ.',
      input:'Одно целое число n.',
      output:'Выведите None для 0, Odd для нечётного числа, Even для положительного чётного числа. Регистр важен.',
      limits:'0 ≤ n ≤ 100.',
      code:['int n;', 'cin >> n;', "cout << (n == 0 ? \"None\" : n % 2 == 0 ? \"Even\" : \"Odd\") << '\\n';"],
      edges:[0,1,2,3,98,99],pick:r=>r(0,100),max:100,
      answer:n=>n===0?'None':n%2===0?'Even':'Odd'
    }),
    make({
      id:205,title:'Flip the Coin',
      description:'Изначально монета лежит стороной EAGLE вверх. Каждый бросок переворачивает её ровно один раз. Определите, какая сторона будет сверху после n бросков.',
      input:'Одно целое число n — количество бросков.',
      output:'Выведите EAGLE или TAILS. Регистр важен.',
      limits:'0 ≤ n ≤ 10⁹.',
      code:['long long n;', 'cin >> n;', "cout << (n % 2 == 0 ? \"EAGLE\" : \"TAILS\") << '\\n';"],
      edges:[0,1,2,3,999999998,999999999],pick:r=>r(0,1000000000),max:1000000000,
      answer:n=>n%2===0?'EAGLE':'TAILS'
    })
  ]);
})();

'use strict';

// Lab 2 — часть 2 (206–210). Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:2,timeLimit:2,checker:'exact',template,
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
      id:206,title:'Which One?',
      description:'Сравните два целых числа a и b.',
      input:'В одной строке даны a и b через пробел.',
      output:'Выведите 1, если a больше b, 2, если b больше a, или 0, если они равны.',
      limits:'−1000 ≤ a, b ≤ 1000.',
      code:['int a, b;', 'cin >> a >> b;', "cout << (a == b ? 0 : a > b ? 1 : 2) << '\\n';"],
      edges:[[3,1],[-5,3],[0,0],[-3,-9],[-1000,-1000],[-1000,1000]],
      pick:r=>[r(-1000,1000),r(-1000,1000)],max:[1000,-1000],
      answer:([a,b])=>a===b?0:a>b?1:2
    }),
    make({
      id:207,title:'Palindrome',
      description:'Четырёхзначное число является палиндромом, если его цифры одинаково читаются слева направо и справа налево.',
      input:'Одно положительное четырёхзначное целое число n.',
      output:'Выведите YES, если n — палиндром, иначе NO.',
      limits:'1000 ≤ n ≤ 9999.',
      restored:true,
      code:['int n;', 'cin >> n;', 'const bool same = n / 1000 == n % 10 && n / 100 % 10 == n / 10 % 10;', "cout << (same ? \"YES\" : \"NO\") << '\\n';"],
      edges:[1221,1234,1000,1001,1111,1011],
      pick:r=>{const a=r(1,9),b=r(0,9);return r(0,1)?1001*a+110*b:r(1000,9999);},max:9999,
      answer:n=>String(n)===[...String(n)].reverse().join('')?'YES':'NO'
    }),
    make({
      id:208,title:'Super numbers',
      description:'Число считается суперчислом, если оно нечётное или если оно чётное и лежит в диапазоне от 6 до 20 включительно.',
      input:'Одно целое число n.',
      output:'Выведите Super для суперчисла, иначе Not Super.',
      limits:'1 ≤ n ≤ 100.',
      code:['int n;', 'cin >> n;', "cout << (n % 2 != 0 || (n >= 6 && n <= 20) ? \"Super\" : \"Not Super\") << '\\n';"],
      edges:[1,4,6,20,22,99],pick:r=>r(1,100),max:100,
      answer:n=>n%2||n>=6&&n<=20?'Super':'Not Super'
    }),
    make({
      id:209,title:'Leap Year',
      description:'Определите, является ли указанный год високосным по григорианскому правилу. Год високосный, если делится на 400 или делится на 4, но не на 100.',
      input:'Одно целое число — номер года.',
      output:'Выведите YES для високосного года, иначе NO.',
      limits:'1 ≤ год ≤ 30 000.',
      code:['int year;', 'cin >> year;', "cout << (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0) ? \"YES\" : \"NO\") << '\\n';"],
      edges:[2000,1900,1,4,2023,29996],pick:r=>r(1,30000),max:30000,
      answer:y=>y%400===0||y%4===0&&y%100!==0?'YES':'NO'
    }),
    make({
      id:210,title:'Triangle',
      description:'Определите, можно ли построить невырожденный треугольник с тремя данными длинами сторон. Сумма любых двух сторон должна быть строго больше третьей.',
      input:'Три целых числа a, b и c через пробел.',
      output:'Выведите Yes, если треугольник существует, иначе No. Регистр важен.',
      limits:'1 ≤ a, b, c ≤ 1000.',
      code:['int a, b, c;', 'cin >> a >> b >> c;', "cout << (a + b > c && a + c > b && b + c > a ? \"Yes\" : \"No\") << '\\n';"],
      edges:[[3,4,5],[1,1,2],[1,1,1],[1000,1,1],[6,3,3],[3,6,3]],
      pick:r=>[r(1,1000),r(1,1000),r(1,1000)],max:[1000,1000,1000],
      answer:row=>{const [a,b,c]=[...row].sort((x,y)=>x-y);return a+b>c?'Yes':'No';}
    })
  ]);
})();

'use strict';

// Lab 2 — часть 3. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:2,timeLimit:2,checker:'exact',template,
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
      id: 211,
      title: "Isosceles triangle",
      description: "Определите, образуют ли три стороны невырожденный равнобедренный треугольник. Равносторонний тоже подходит.",
      input: "Три целых числа a, b, c через пробел.",
      output: "Yes для равнобедренного треугольника, иначе No.",
      limits: "1 ≤ a, b, c ≤ 10.",
      edges: [[3,3,5],[2,2,4],[2,2,2],[1,2,3],[3,2,3],[1,10,10]],
      max: [10,10,10],
      code: ["int a,b,c; cin >> a >> b >> c;","cout << ((a==b||b==c||c==a)&&a+b>c&&a+c>b&&b+c>a ? \"Yes\" : \"No\") << '\\n';"],
      pick: r=>[r(1,10),r(1,10),r(1,10)],
      answer: row=>{const [a,b,c]=[...row].sort((x,y)=>x-y);return a+b>c&&(a===b||b===c)?"Yes":"No";}
    }),
    make({
      id: 212,
      title: "Don't forget about attendance",
      description: "Проверьте, посетил ли студент хотя бы 80% занятий.",
      input: "Два целых числа: n — всего занятий, m — посещено.",
      output: "YES, если порог достигнут, иначе NO.",
      limits: "1 ≤ m ≤ n ≤ 200.",
      edges: [[5,4],[10,7],[1,1],[200,159],[200,160],[7,6]],
      max: [200,200],
      code: ["int n,m; cin >> n >> m;","cout << (5*m>=4*n ? \"YES\" : \"NO\") << '\\n';"],
      pick: r=>{const n=r(1,200);return [n,r(1,n)];},
      answer: ([n,m])=>5*m>=4*n?"YES":"NO"
    }),
    make({
      id: 213,
      title: "Is there any chance?",
      description: "Проверьте три требования: сумма всех баллов не ниже 70, сумма mid и end не ниже 30, final не ниже 20.",
      input: "Три целых числа mid, end и final через пробел.",
      output: "Выведите YES! при выполнении всех условий, иначе NO. В отрицательном ответе точка обязательна.",
      limits: "0 ≤ mid, end, final ≤ 100.",
      edges: [[20,10,40],[20,9,100],[25,26,19],[20,10,39],[40,10,20],[0,0,0]],
      max: [100,100,100],
      code: ["int m,e,f; cin >> m >> e >> f;","cout << (m+e+f>=70&&m+e>=30&&f>=20 ? \"YES!\" : \"NO.\") << '\\n';"],
      pick: r=>[r(0,100),r(0,100),r(0,100)],
      answer: ([m,e,f])=>m+e+f>=70&&m+e>=30&&f>=20?"YES!":"NO."
    }),
    make({
      id: 214,
      title: "Sum",
      description: "Вычислите сумму всех целых чисел от 1 до n включительно.",
      input: "Одно целое число n.",
      output: "Одно целое число: сумма.",
      limits: "1 ≤ n ≤ 1000.",
      edges: [1,2,3,10,999,500],
      max: 1000,
      code: ["int n; cin >> n;","cout << n*(n+1)/2 << '\\n';"],
      pick: r=>r(1,1000),
      answer: n=>n*(n+1)/2
    }),
    make({
      id: 215,
      title: "Sum of Numbers",
      description: "Найдите сумму элементов последовательности.",
      input: "Сначала целое n, затем n целых чисел, разделённых пробельными символами.",
      output: "Одно целое число: сумма.",
      limits: "1 ≤ n ≤ 100 000; −10⁹ ≤ элемент ≤ 10⁹.",
      edges: [[1,0],[2,8,-3],[3,1000000000,1000000000,1000000000],[3,-1000000000,-1000000000,-1000000000],[2,-1000000000,1000000000],[1,-1]],
      max: [100000,...Array.from({length:100000},(_,i)=>1)],
      code: ["int n; cin >> n;","long long result=0;","for(int i=0;i<n;++i){long long x; cin >> x; result+=x;}","cout << result << '\\n';"],
      method: "Храните сумму в long long: она может не поместиться в int.",
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-1e9,1e9))];},
      answer: row=>row.slice(1).reduce((s,x)=>s+x,0)
    })
  ]);
})();

'use strict';

// Lab 2 — часть 4. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:2,timeLimit:2,checker:'exact',template,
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
      id: 216,
      title: "Positive Numbers",
      description: "Подсчитайте строго положительные элементы. Ноль не считается.",
      input: "n, затем n целых чисел.",
      output: "Количество элементов больше нуля.",
      limits: "1 ≤ n ≤ 100 000; −10⁹ ≤ элемент ≤ 10⁹.",
      edges: [[1,0],[3,-2,1,2],[3,1,1,1],[4,0,-5,0,-2],[2,-1000000000,1000000000],[1,-1]],
      max: [100000,...Array.from({length:100000},(_,i)=>i%2)],
      code: ["int n,count=0; cin >> n;","while(n--){long long x; cin >> x; if(x>0) ++count;}","cout << count << '\\n';"],
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-1e9,1e9))];},
      answer: row=>row.slice(1).filter(x=>x>0).length
    }),
    make({
      id: 217,
      title: "Is it the power of two?",
      description: "Определите, можно ли представить n как 2 в целой неотрицательной степени. Число 1 соответствует степени 0.",
      input: "Одно целое n.",
      output: "YES, если n является степенью двойки, иначе NO.",
      limits: "1 ≤ n ≤ 10⁸.",
      edges: [1,2,3,67108864,67108863,67108865],
      max: 100000000,
      code: ["long long n,p=1; cin >> n;","while(p<n) p*=2;","cout << (p==n ? \"YES\" : \"NO\") << '\\n';"],
      method: "Используйте цикл, а не побитовый трюк.",
      pick: r=>r(0,1)?2**r(0,26):r(1,100000000),
      answer: n=>Number.isInteger(Math.log2(n))?"YES":"NO"
    }),
    make({
      id: 218,
      title: "Maximum Number",
      description: "Найдите максимальный элемент последовательности.",
      input: "n, затем n целых чисел.",
      output: "Одно целое число: максимум.",
      limits: "1 ≤ n ≤ 100 000; −10⁹ ≤ элемент ≤ 10⁹.",
      edges: [[1,-1000000000],[3,-5,-1,-3],[3,1,2,3],[4,7,7,0,-2],[2,-1000000000,1000000000],[1,0]],
      max: [100000,...Array.from({length:100000},(_,i)=>i===99999?1000000000:0)],
      code: ["int n; long long best; cin >> n >> best;","for(int i=1;i<n;++i){long long x; cin >> x; if(x>best) best=x;}","cout << best << '\\n';"],
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-1e9,1e9))];},
      answer: row=>row.slice(1).reduce((s,x)=>Math.max(s,x),-Infinity)
    }),
    make({
      id: 219,
      title: "Position of Maximum",
      description: "Найдите позицию первого вхождения максимума. Нумерация начинается с 1.",
      input: "n, затем n целых чисел.",
      output: "Один целочисленный индекс.",
      limits: "1 ≤ n ≤ 100 000; −10⁹ ≤ элемент ≤ 10⁹.",
      edges: [[1,7],[4,2,8,8,1],[4,-9,-8,-7,-6],[2,0,0],[2,1000000000,-1000000000],[3,-1000000000,-1000000000,-1000000000]],
      max: [100000,...Array.from({length:100000},(_,i)=>i===99999?1000000000:-1)],
      code: ["int n,pos=1; long long best; cin >> n >> best;","for(int i=2;i<=n;++i){long long x; cin >> x; if(x>best){best=x;pos=i;}}","cout << pos << '\\n';"],
      restored: true,
      pick: r=>{const n=r(1,30);return [n,...Array.from({length:n},()=>r(-4,4))];},
      answer: row=>{let p=1;for(let i=2;i<row.length;i++)if(row[i]>row[p])p=i;return p;}
    }),
    make({
      id: 220,
      title: "2Power",
      description: "Перечислите степени двойки начиная с 1, не превосходящие N.",
      input: "Одно целое N.",
      output: "Степени двойки в порядке возрастания, в одной строке через пробел.",
      limits: "1 ≤ N ≤ 100.",
      edges: [1,2,3,63,64,65],
      max: 100,
      code: ["int n; cin >> n;","for(int p=1;p<=n;p*=2){if(p!=1) cout << ' '; cout << p;}","cout << '\\n';"],
      restored: true,
      pick: r=>r(1,100),
      answer: n=>Array.from({length:1+Math.floor(Math.log2(n))},(_,i)=>2**i).join(" ")
    })
  ]);
})();

'use strict';

// Lab 2 — часть 5. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:2,timeLimit:2,checker:'exact',template,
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
      id: 221,
      title: "Round, Ceil, Floor",
      description: "Вычислите округление к ближайшему целому (ровно половина округляется от нуля), округление вверх и округление вниз.",
      input: "Одно вещественное число x.",
      output: "Три целых числа в одной строке через пробел: round(x), ceil(x), floor(x).",
      limits: "−10⁶ ≤ x ≤ 10⁶.",
      edges: [-2.5,2.5,-0.1,0,999999.75,-1000000],
      max: 1000000,
      code: ["long double x; cin >> x;","cout << static_cast<long long>(round(x)) << ' ' << static_cast<long long>(ceil(x)) << ' ' << static_cast<long long>(floor(x)) << '\\n';"],
      restored: true,
      headers: ["#include <cmath>"],
      pick: r=>r(-4000000,4000000)/4,
      answer: x=>[Math.sign(x)*Math.floor(Math.abs(x)+0.5),Math.ceil(x),Math.floor(x)].join(" ")
    }),
    make({
      id: 222,
      title: "Square Threshold",
      description: "Найдите наименьшее положительное целое i, для которого i² ≥ n.",
      input: "Одно целое n.",
      output: "Минимальное подходящее i.",
      limits: "1 ≤ n ≤ 10¹².",
      edges: [1,2,4,5,999998000001,999998000002],
      max: 1000000000000,
      code: ["long long n; cin >> n;","for(long long i=1;;++i){if(i*i>=n){cout << i << '\\n';break;}}"],
      method: "Используйте цикл и break; для квадрата используйте long long.",
      pick: r=>r(1,1e12),
      answer: n=>Math.ceil(Math.sqrt(n))
    }),
    make({
      id: 223,
      title: "Sum Without Threes",
      description: "Просуммируйте числа от 1 до n, исключив числа, кратные трём.",
      input: "Одно целое n.",
      output: "Искомая сумма.",
      limits: "1 ≤ n ≤ 10⁶.",
      edges: [1,2,3,4,6,999999],
      max: 1000000,
      code: ["int n; cin >> n;","long long sum=0;","for(int i=1;i<=n;++i){if(i%3==0) continue;sum+=i;}","cout << sum << '\\n';"],
      method: "Используйте continue для пропуска кратных трём, а сумму храните в long long.",
      pick: r=>r(1,1e6),
      answer: n=>{const k=Math.floor(n/3);return (n*(n+1)-3*k*(k+1))/2;}
    }),
    make({
      id: 224,
      title: "Digit Count",
      description: "Определите количество цифр в десятичной записи n. У нуля одна цифра.",
      input: "Одно неотрицательное целое n.",
      output: "Количество цифр.",
      limits: "0 ≤ n ≤ 10¹⁸.",
      edges: ["0","9","10","99","100","999999999999999999"],
      max: "1000000000000000000",
      code: ["long long n; cin >> n;","int count=0;","do{++count;n/=10;}while(n);","cout << count << '\\n';"],
      pick: r=>String(BigInt(r(0,999999999))*1000000000n+BigInt(r(0,999999999))),
      answer: s=>s.length
    }),
    make({
      id: 225,
      title: "Logic Operators",
      description: "Вычислите четыре выражения: a && b, a || c, !a, a XOR b. Для входов 0 и 1 XOR можно записать как a ^ b.",
      input: "Три числа a, b, c через пробел.",
      output: "Четыре числа 0 или 1 в одной строке через пробел в указанном порядке.",
      limits: "a, b, c ∈ {0, 1}.",
      edges: [[0,0,0],[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]],
      max: [1,1,1],
      code: ["int a,b,c; cin >> a >> b >> c;","cout << (a&&b) << ' ' << (a||c) << ' ' << !a << ' ' << (a^b) << '\\n';"],
      restored: true,
      pick: r=>[r(0,1),r(0,1),r(0,1)],
      answer: ([a,b,c])=>[a&&b,a||c,1-a,a===b?0:1].join(" ")
    })
  ]);
})();
