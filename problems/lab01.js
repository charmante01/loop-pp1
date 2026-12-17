'use strict';

(() => {
  const TEMPLATE = '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Напишите решение здесь.\n    return 0;\n}\n';
  const RESTORED = '> ⚠ условие восстановлено, может отличаться от оригинала eJudge';
  const solution = (body, headers = '#include <iostream>') =>
    [headers, 'using namespace std;', '', 'int main() {', ...body.map(s => '    ' + s), '    return 0;', '}', ''].join('\n');
  const fmt = x => (Object.is(x, -0) ? 0 : x).toFixed(6);
  const pair = pick => [pick(), pick()];
  const triple = pick => [pick(), pick(), pick()];
  const toInput = row => (Array.isArray(row) ? row.join(' ') : String(row)) + '\n';
  function seeded(id) {
    let state = Number(id) >>> 0;
    return () => {
      state = (state + 0x6D2B79F5) >>> 0;
      let v = Math.imul(state ^ (state >>> 15), state | 1);
      v ^= v + Math.imul(v ^ (v >>> 7), v | 61);
      return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
    };
  }

  function task(o) {
    const rng = seeded(o.id);
    const rand = (lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
    // Ожидаемые ответы здесь уже известны: для каждого запуска нужен только код ученика.
    const tests = [...o.edges, ...Array.from({length: 6}, () => o.random(rand)), o.max]
      .map(row => ({input: toInput(row), output: String(o.expected(row)) + '\n'}));
    return {
      id: String(o.id), title: o.title, lab: 1, timeLimit: 2, checker: o.checker || 'exact',
      template: TEMPLATE, solution: o.solution, tests,
      statement: [
        o.restored ? RESTORED : '', o.description,
        '## Входные данные', o.input,
        '## Выходные данные', o.output,
        '## Ограничения', o.limits,
        ...(o.method ? ['## Ограничение по методу', o.method + ' Автоматически не проверяется.'] : []),
        '## Пример',
        '```text\n' + tests[0].input + '```',
        'Ожидаемый вывод:',
        '```text\n' + tests[0].output + '```'
      ].filter(Boolean).join('\n\n')
    };
  }

  registerProblems([
    task({
      id: 101, title: 'A+B',
      description: 'Найдите сумму двух целых чисел.',
      input: 'Два целых числа a и b, разделённые пробелом.',
      output: 'Одно целое число: a + b.',
      limits: '−10 000 ≤ a, b ≤ 10 000.',
      solution: solution(['int a, b;', 'cin >> a >> b;', 'cout << a + b << "\\n";']),
      edges: [[2,3],[-7,4],[0,0],[-10000,-10000],[-10000,10000],[0,9999]],
      random: r => pair(() => r(-10000,10000)), max: [10000,10000], expected: ([a,b]) => a+b
    }),
    task({
      id: 102, title: 'A-B',
      description: 'Из первого числа вычтите второе. Ответ может быть отрицательным.',
      input: 'Два целых числа a и b, разделённые пробелом.',
      output: 'Одно целое число: a − b.',
      limits: '−10 000 ≤ a, b ≤ 10 000.',
      solution: solution(['int a, b;', 'cin >> a >> b;', 'cout << a - b << "\\n";']),
      edges: [[2,5],[-4,-9],[0,0],[-10000,10000],[10000,10000],[0,-10000]],
      random: r => pair(() => r(-10000,10000)), max: [10000,-10000], expected: ([a,b]) => a-b
    }),
    task({
      id: 103, title: 'Rectangle Area',
      description: 'Вычислите площадь прямоугольника по длинам его сторон.',
      input: 'Два целых числа a и b: длина и ширина.',
      output: 'Одно целое число: площадь a × b.',
      limits: '1 ≤ a, b ≤ 1 000.',
      solution: solution(['int a, b;', 'cin >> a >> b;', 'cout << a * b << "\\n";']),
      edges: [[3,4],[1,1],[1,1000],[1000,1],[999,1000],[30,30]],
      random: r => pair(() => r(1,1000)), max: [1000,1000], expected: ([a,b]) => a*b
    }),
    task({
      id: 104, title: 'Rectangle Width', restored: true,
      description: 'По площади a и длине b найдите целую часть ширины. В этой версии, если площадь не делится на длину нацело, дробную часть нужно отбросить.',
      input: 'Два положительных целых числа a и b: площадь и длина.',
      output: 'Одно целое число: результат целочисленного деления a на b. Если a меньше b, ответ равен 0.',
      limits: '1 ≤ a, b ≤ 1 000 000.',
      solution: solution(['int a, b;', 'cin >> a >> b;', 'cout << a / b << "\\n";']),
      edges: [[15,3],[7,2],[1,1],[1,1000000],[1000000,1],[999999,1000]],
      random: r => pair(() => r(1,1000000)), max: [1000000,1000000], expected: ([a,b]) => Math.floor(a/b)
    }),
    task({
      id: 105, title: 'Calculate remainder',
      description: 'Найдите остаток от деления a на b.',
      input: 'Два положительных целых числа a и b.',
      output: 'Одно целое число: a % b.',
      limits: '1 ≤ a, b ≤ 100.',
      solution: solution(['int a, b;', 'cin >> a >> b;', 'cout << a % b << "\\n";']),
      edges: [[17,5],[5,17],[1,1],[100,1],[99,100],[100,99]],
      random: r => pair(() => r(1,100)), max: [100,100], expected: ([a,b]) => a%b
    }),
    task({
      id: 106, title: 'First and last digit',
      description: 'Для трёхзначного числа найдите цифру сотен и цифру единиц.',
      input: 'Одно целое число n.',
      output: 'Две цифры через один пробел: сначала первая, затем последняя.',
      limits: '100 ≤ n ≤ 999.',
      solution: solution(['int n;', 'cin >> n;', 'cout << n / 100 << " " << n % 10 << "\\n";']),
      edges: [731,100,101,909,990,555],
      random: r => r(100,999), max: 999, expected: n => Math.floor(n/100)+' '+n%10
    }),
    task({
      id: 107, title: 'Separate with a pipe',
      description: 'Выведите первое и второе числа с вертикальной чертой между ними.',
      input: 'Два целых числа a и b.',
      output: 'Строка вида a|b. До и после символа | пробелов нет.',
      limits: '−100 ≤ a, b ≤ 100.',
      solution: solution(['int a, b;', 'cin >> a >> b;', "cout << a << '|' << b << '\\n';"]),
      edges: [[-3,7],[7,-3],[0,0],[-100,-100],[-100,100],[100,0]],
      random: r => pair(() => r(-100,100)), max: [100,100], expected: ([a,b]) => a+'|'+b
    }),
    task({
      id: 108, title: 'Exchange Two Values',
      description: 'Обменяйте значения двух переменных a и b. После обмена выведите их в порядке a, b.',
      input: 'Два целых числа: начальные значения a и b.',
      output: 'Два целых числа через один пробел: новые значения a и b.',
      limits: '−100 ≤ a, b ≤ 100.',
      method: 'Не используйте swap(). Нельзя ограничиться выводом b, a без изменения переменных.',
      solution: solution(['int a, b;', 'cin >> a >> b;', 'int temp = a;', 'a = b;', 'b = temp;', 'cout << a << " " << b << "\\n";']),
      edges: [[-2,7],[7,-2],[0,0],[100,-100],[-100,100],[-4,-4]],
      random: r => pair(() => r(-100,100)), max: [100,100], expected: ([a,b]) => b+' '+a
    }),
    task({
      id: 109, title: "Almaz's work", checker: 'float', restored: true,
      description: 'Алмаз за m часов выкапывает h метров. Считайте, что он работает с постоянной скоростью. Найдите, сколько метров он выкопает за t часов.',
      input: 'Три положительных целых числа в порядке h, m, t.',
      output: 'Вычислите h × t / m как вещественное число и выведите его с 6 цифрами после десятичной точки.',
      limits: '1 ≤ h, m, t ≤ 1 000.',
      solution: solution(['int h, m, t;', 'cin >> h >> m >> t;', 'cout << fixed << setprecision(6) << (static_cast<long double>(h) * t / m) << "\\n";'], '#include <iostream>\n#include <iomanip>'),
      edges: [[3,2,5],[1,3,1],[1,1,1],[1,1000,1],[1000,1,1000],[1,2,1]],
      random: r => triple(() => r(1,1000)), max: [1000,1000,1000], expected: ([h,m,t]) => fmt(h*t/m)
    }),
    task({
      id: 110, title: 'Programing language', restored: true,
      description: 'Из t студентов n знают C++, а m знают Python. Каждый студент знает хотя бы один из этих языков. Найдите число студентов, которые знают оба.',
      input: 'Три целых числа в порядке n, m, t.',
      output: 'Одно целое число: n + m − t.',
      limits: '0 ≤ t ≤ 10⁹; 0 ≤ n, m ≤ t; n + m ≥ t.',
      solution: solution(['long long n, m, t;', 'cin >> n >> m >> t;', 'cout << n + m - t << "\\n";']),
      edges: [[7,6,10],[0,0,0],[0,5,5],[6,4,10],[7,7,7],[1,1000000000,1000000000]],
      random: r => { const t=r(1,1000000000), n=r(0,t); return [n,r(t-n,t),t]; },
      max: [1000000000,1000000000,1000000000], expected: ([n,m,t]) => n+m-t
    }),
    task({
      id: 111, title: 'Average of Three', checker: 'float',
      description: 'Найдите среднее арифметическое трёх целых чисел. Не отбрасывайте дробную часть.',
      input: 'Три целых числа a, b и c.',
      output: 'Значение (a + b + c) / 3 с 6 цифрами после десятичной точки.',
      limits: '−10 000 ≤ a, b, c ≤ 10 000.',
      solution: solution(['int a, b, c;', 'cin >> a >> b >> c;', 'cout << fixed << setprecision(6) << (a + b + c) / 3.0L << "\\n";'], '#include <iostream>\n#include <iomanip>'),
      edges: [[1,2,2],[-1,-2,-2],[0,0,0],[-10000,-10000,-10000],[-10000,0,10000],[1,0,0]],
      random: r => triple(() => r(-10000,10000)), max: [10000,10000,10000], expected: ([a,b,c]) => fmt((a+b+c)/3)
    }),
    task({
      id: 112, title: 'Celsius to Fahrenheit', checker: 'float',
      description: 'Переведите температуру из градусов Цельсия в градусы Фаренгейта по формуле F = C × 9 / 5 + 32.',
      input: 'Одно вещественное число C. Десятичный разделитель — точка.',
      output: 'Температура F с 6 цифрами после десятичной точки.',
      limits: '−1 000 ≤ C ≤ 1 000.',
      solution: solution(['long double c;', 'cin >> c;', 'cout << fixed << setprecision(6) << (c * 9.0L / 5.0L + 32) << "\\n";'], '#include <iostream>\n#include <iomanip>'),
      edges: [0,-40,-1000,100,-273.15,12.125],
      random: r => r(-1000000,1000000)/1000, max: 1000, expected: c => fmt(c*9/5+32)
    }),
    task({
      id: 113, title: 'Circle: Area and Perimeter', checker: 'float', restored: true,
      description: 'По радиусу r вычислите площадь круга πr² и длину окружности 2πr. Используйте точное приближение π, например acos(−1).',
      input: 'Одно вещественное число r. Десятичный разделитель — точка.',
      output: 'В одной строке через пробел сначала площадь, затем длина окружности. Для каждого числа выведите 6 цифр после десятичной точки.',
      limits: '0 ≤ r ≤ 100.',
      solution: solution(['long double r;', 'cin >> r;', 'const long double pi = acos(-1.0L);', 'cout << fixed << setprecision(6) << pi * r * r << " " << 2 * pi * r << "\\n";'], '#include <iostream>\n#include <iomanip>\n#include <cmath>'),
      edges: [1,0,0.0001,2,99.999,0.5],
      random: r => r(1,99999)/1000, max: 100,
      expected: r => fmt(Math.PI*r*r)+' '+fmt(2*Math.PI*r)
    }),
    task({
      id: 114, title: 'Distance Between Two Points', checker: 'float', restored: true,
      description: 'Найдите евклидово расстояние между двумя точками: квадратный корень из суммы квадратов разностей координат.',
      input: 'Четыре целых числа в порядке x1, y1, x2, y2. Они могут быть разделены пробелами или переводами строки.',
      output: 'Расстояние с 6 цифрами после десятичной точки.',
      limits: 'Каждая координата лежит в диапазоне от −1 000 до 1 000.',
      solution: solution(['long long x1, y1, x2, y2;', 'cin >> x1 >> y1 >> x2 >> y2;', 'const long long dx = x2 - x1, dy = y2 - y1;', 'cout << fixed << setprecision(6) << sqrt(static_cast<long double>(dx * dx + dy * dy)) << "\\n";'], '#include <iostream>\n#include <iomanip>\n#include <cmath>'),
      edges: [[0,0,3,4],[0,0,1,1],[0,0,0,0],[-3,7,-3,7],[-1000,50,1000,50],[20,10,20,-5]],
      random: r => Array.from({length:4},()=>r(-1000,1000)), max: [-1000,-1000,1000,1000],
      expected: ([x1,y1,x2,y2]) => fmt(Math.sqrt((x2-x1)**2+(y2-y1)**2))
    }),
    task({
      id: 115, title: 'Power',
      description: 'Вычислите целую степень aᵇ. При b = 0 ответ равен 1.',
      input: 'Два целых числа: основание a и показатель b.',
      output: 'Одно целое число: aᵇ.',
      limits: '1 ≤ a ≤ 20; 0 ≤ b ≤ 9.',
      solution: solution(['long long a, result = 1;', 'int b;', 'cin >> a >> b;', 'for (int i = 0; i < b; ++i) result *= a;', 'cout << result << "\\n";']),
      edges: [[3,4],[5,0],[1,0],[1,9],[20,1],[19,9]],
      random: r => [r(1,20),r(0,9)], max: [20,9], expected: ([a,b]) => a**b
    }),
    task({
      id: 116, title: 'Distance on a Number Line',
      description: 'Найдите расстояние между a и b на числовой прямой независимо от порядка этих чисел.',
      input: 'Два целых числа a и b.',
      output: 'Одно неотрицательное целое число: |a − b|.',
      limits: '−10⁹ ≤ a, b ≤ 10⁹.',
      solution: solution(['long long a, b;', 'cin >> a >> b;', 'cout << abs(a - b) << "\\n";'], '#include <iostream>\n#include <cstdlib>'),
      edges: [[-5,2],[2,-5],[0,0],[-1000000000,-1000000000],[1000000000,1000000000],[0,-1000000000]],
      random: r => pair(() => r(-1000000000,1000000000)), max: [-1000000000,1000000000], expected: ([a,b]) => Math.abs(a-b)
    }),
    task({
      id: 117, title: 'Minimum and Maximum', restored: true,
      description: 'Найдите наименьшее и наибольшее из трёх целых чисел. Числа могут совпадать.',
      input: 'Три целых числа a, b и c.',
      output: 'Два целых числа через один пробел: минимум, затем максимум.',
      limits: '−10⁹ ≤ a, b, c ≤ 10⁹.',
      method: 'Используйте min() и max().',
      solution: solution(['long long a, b, c;', 'cin >> a >> b >> c;', 'cout << min({a, b, c}) << " " << max({a, b, c}) << "\\n";'], '#include <iostream>\n#include <algorithm>'),
      edges: [[8,-2,5],[0,0,0],[-4,-9,-2],[8,8,3],[5,5,5],[1000000000,-1000000000,-1000000000]],
      random: r => triple(() => r(-1000000000,1000000000)), max: [-1000000000,0,1000000000],
      expected: row => Math.min(...row)+' '+Math.max(...row)
    }),
    task({
      id: 118, title: 'Character to ASCII Code',
      description: 'Найдите десятичный ASCII-код символа. Например, цифра 0, как символ, имеет код 48.',
      input: 'Один печатный ASCII-символ c, не пробел.',
      output: 'Одно целое число: ASCII-код c в десятичной системе.',
      limits: '33 ≤ ASCII-код c ≤ 126.',
      solution: solution(['char c;', 'cin >> c;', 'cout << static_cast<int>(static_cast<unsigned char>(c)) << "\\n";']),
      edges: ['A','!','0','z','|','\\'],
      random: r => String.fromCharCode(r(33,126)), max: '~', expected: c => c.charCodeAt(0)
    }),
    task({
      id: 119, title: 'ASCII Code to Character',
      description: 'По десятичному ASCII-коду выведите соответствующий символ. Например, коду 48 соответствует символ 0.',
      input: 'Одно целое число n.',
      output: 'Один соответствующий ASCII-символ, без кавычек и без вывода самого кода.',
      limits: '33 ≤ n ≤ 126.',
      solution: solution(['int n;', 'cin >> n;', 'cout << static_cast<char>(n) << "\\n";']),
      edges: [65,33,48,122,124,92],
      random: r => r(33,126), max: 126, expected: n => String.fromCharCode(n)
    }),
    task({
      id: 120, title: 'Letter Shift',
      description: 'Сдвиньте строчную латинскую букву вперёд на k позиций. После z снова идёт a. Сдвиг на 26 позиций возвращает исходную букву.',
      input: 'Строчная латинская буква c, затем целое число k, через пробел.',
      output: 'Одна строчная латинская буква после сдвига.',
      limits: 'c — от a до z; 0 ≤ k ≤ 10⁹.',
      solution: solution(['char c;', 'long long k;', 'cin >> c >> k;', 'const int shifted = static_cast<int>((c - \'a\' + k % 26) % 26);', "cout << static_cast<char>('a' + shifted) << '\\n';"]),
      edges: [['z',1],['a',0],['z',26],['x',3],['q',52],['m',999999999]],
      random: r => [String.fromCharCode(97+r(0,25)),r(0,1000000000)],
      max: ['z',1000000000], expected: ([c,k]) => String.fromCharCode(97+(c.charCodeAt(0)-97+k%26)%26)
    })
  ]);
})();
