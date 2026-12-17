(() => {
  const template='#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n';
  const casesFor=pairs=>pairs.map(([s,t])=>({input:s+'\n',output:t+'\n'}));
  const demos=[
    {
      id:'101',title:'A+B',lab:1,timeLimit:2,checker:'exact',template,
      statement:[
        'Даны два целых числа. Найдите их сумму.',
        '## Входные данные',
        'В одной строке через пробел записаны два целых числа \u0060a\u0060 и \u0060b\u0060.',
        '## Выходные данные',
        'Выведите одно целое число: сумму \u0060a + b\u0060.',
        '## Ограничения',
        '- −10⁹ ≤ a, b ≤ 10⁹'
      ].join('\n'),
      solution:'#include <iostream>\nint main(){long long a,b;std::cin>>a>>b;std::cout<<a+b<<"\\n";}',
      tests:casesFor([['2 3','5'],['-7 4','-3'],['0 0','0'],['-42 -58','-100'],
        ['1000000000 1000000000','2000000000'],['-1000000000 1000000000','0']])
    },{
      id:'913',title:'Bracket sequence',lab:9,timeLimit:2,checker:'exact',template,
      statement:[
        'Проверьте, правильно ли расставлены круглые, квадратные и фигурные скобки.',
        'Каждая закрывающая скобка должна соответствовать последней ещё не закрытой открывающей скобке. В конце открытых скобок остаться не должно.',
        '## Входные данные','Одна непустая строка из символов \u0060()[]{}\u0060 без пробелов.',
        '## Выходные данные','Выведите \u0060YES\u0060 для правильной последовательности, иначе \u0060NO\u0060.',
        '## Ограничения','- Длина строки от 1 до 200 000 символов.',
        '> Равного количества открывающих и закрывающих скобок недостаточно.'
      ].join('\n'),
      solution:'#include <iostream>\n#include <string>\nint main(){std::string s,t;std::cin>>s;for(char c:s){if(c==\'(\')t+=\')\';else if(c==\'[\')t+=\']\';else if(c==\'{\')t+=\'}\';else if(t.empty()||t.back()!=c){std::cout<<"NO";return 0;}else t.pop_back();}std::cout<<(t.empty()?"YES":"NO");}',
      tests:casesFor([['([]){}','YES'],['([)]','NO'],[')','NO'],['((','NO'],['{}[]()','YES'],
        ['{[()]}','YES'],['[}','NO'],['('.repeat(100000)+')'.repeat(100000),'YES']])
    }
  ];
  // Реальные лабораторные загружаются раньше и имеют приоритет.
  registerProblems(demos.filter(p=>!window.hasProblem?.(p.id)));
})();
