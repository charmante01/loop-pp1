'use strict';

// Lab 6 — часть 1. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:6,timeLimit:2,checker:'exact',template,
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
      id: 601,
      title: "ToUpper",
      description: "Переведите английскую букву в верхний регистр. Заглавная буква не меняется.",
      input: "Одна буква ASCII.",
      output: "Одна заглавная английская буква.",
      limits: "a…z или A…Z.",
      edges: ["a","Z","z","A","m","M"],
      max: "z",
      code: ["char c;cin>>c;if(c>='a'&&c<='z')c=c-'a'+'A';cout<<c<<'\\n';"],
      pick: r=>String.fromCharCode(r(0,1)?r(65,90):r(97,122)),
      answer: s=>s.toUpperCase()
    }),
    make({
      id: 602,
      title: "74816.Equality",
      description: "Проверьте полное совпадение двух строк с учётом регистра и всех пробелов.",
      input: "Две строки. Каждая может быть пустой.",
      output: "YES, если строки совпали, иначе NO.",
      limits: "Длина каждой от 0 до 100 000; печатные символы ASCII.",
      edges: ["abc\nabc","abc\nABC","\n","a \na"," a\na","  \n  "],
      max: "a".repeat(100000)+"\n"+"a".repeat(100000),
      code: ["string a,b;getline(cin,a);getline(cin,b);cout<<(a==b?\"YES\":\"NO\")<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>{let a=Array.from({length:r(0,90)},()=>String.fromCharCode(r(32,126))).join("");return a+"\n"+(r(0,1)?a:a+" ");},
      answer: s=>{const [a,b]=s.split("\n");return a===b?"YES":"NO";}
    }),
    make({
      id: 603,
      title: "Dec to Hex",
      description: "Переведите число в одну шестнадцатеричную цифру.",
      input: "Целое N.",
      output: "Один символ 0…9 или A…F.",
      limits: "0 ≤ N < 16.",
      edges: [9,10,0,1,14,8],
      max: 15,
      code: ["int n;cin>>n;cout<<\"0123456789ABCDEF\"[n]<<'\\n';"],
      pick: r=>r(0,15),
      answer: n=>n.toString(16).toUpperCase()
    }),
    make({
      id: 604,
      title: "73765.From small to capital",
      description: "Замените строчные английские буквы заглавными. Оставьте пробелы, цифры и остальные символы как есть.",
      input: "Одна целая строка, возможно пустая.",
      output: "Преобразованная строка.",
      limits: "От 0 до 100 000 печатных символов ASCII.",
      edges: ["aBc Def 42!","  x y!  ","","AZ","123 -_=","z0ZAa"],
      max: "aZ 1!".repeat(20000),
      code: ["string s;getline(cin,s);for(char&c:s)if(c>='a'&&c<='z')c=c-'a'+'A';cout<<s<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,90)},()=>String.fromCharCode(r(32,126))).join(""),
      answer: s=>s.toUpperCase()
    }),
    make({
      id: 605,
      title: "Amount of capital and small",
      description: "Подсчитайте строчные и заглавные английские буквы. Прочие символы игнорируйте.",
      input: "Одна строка, возможно пустая.",
      output: "Два целых числа через пробел: сначала строчные, затем заглавные.",
      limits: "От 0 до 100 000 печатных символов ASCII.",
      edges: ["abC !! D1","AbCd","","123!","AAA","zzzz"],
      max: "azAZ!".repeat(20000),
      code: ["string s;getline(cin,s);int l=0,u=0;for(char c:s){l+=c>='a'&&c<='z';u+=c>='A'&&c<='Z';}cout<<l<<' '<<u<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,90)},()=>String.fromCharCode(r(32,126))).join(""),
      answer: s=>[(s.match(/[a-z]/g)||[]).length,(s.match(/[A-Z]/g)||[]).length].join(" ")
    })
  ]);
})();

'use strict';

// Lab 6 — часть 2. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:6,timeLimit:2,checker:'exact',template,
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
      id: 606,
      title: "Amount of character",
      description: "Проверьте, встречается ли символ x в строке s ровно n раз. Регистр учитывается.",
      input: "Первая строка s, вторая — ровно один символ x (можно пробел), третья — число n.",
      output: "YES при точном совпадении количества, иначе NO.",
      limits: "Длина s от 0 до 100 000; печатный ASCII; 0 ≤ n ≤ 100 000.",
      edges: ["aba\na\n2","ab a\n \n1","\na\n0","aA\nA\n2","abc\nz\n0","  \n \n1"],
      max: "a".repeat(100000)+"\na\n100000",
      code: ["string s,x;int n;getline(cin,s);getline(cin,x);cin>>n;int c=0;for(char ch:s)c+=ch==x[0];cout<<(c==n?\"YES\":\"NO\")<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>{let s="ab ".repeat(r(1,30));return s+"\na\n"+(s.length/3+r(0,1))},
      answer: s=>{const [a,x,n]=s.split("\n");return [...a].filter(c=>c===x).length===Number(n)?"YES":"NO";}
    }),
    make({
      id: 607,
      title: "73916.Palindromes",
      description: "Проверьте палиндром с учётом регистра и всех пробелов. Пустая строка является палиндромом.",
      input: "Одна целая строка s.",
      output: "YES или NO.",
      limits: "Длина от 0 до 100 000, печатный ASCII.",
      edges: ["a b a","Aba","","x","  ","aa "],
      max: "a".repeat(100000),
      code: ["string s;getline(cin,s);bool p=true;for(size_t i=0;i<s.size()/2;++i)if(s[i]!=s[s.size()-i-1])p=false;cout<<(p?\"YES\":\"NO\")<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,60)},()=>String.fromCharCode(r(32,126))).join(""),
      answer: s=>s===[...s].reverse().join("")?"YES":"NO"
    }),
    make({
      id: 608,
      title: "Not a palindrome",
      description: "Можно ли получить палиндром ровно одной вставкой или одним удалением символа? Замена не разрешена. Уже готовый палиндром тоже подходит: можно вставить символ в центр, сохранив симметрию (для чётной длины), или удалить центральный символ (для нечётной).",
      input: "Одна строка s.",
      output: "YES, если такой ход существует, иначе NO.",
      limits: "Длина 0…100 000, печатный ASCII.",
      edges: ["abca","abcde","","aa","ab","abxcdba"],
      max: "a".repeat(49999)+"bc"+"a".repeat(49999),
      code: ["string s;getline(cin,s);int i=0,j=static_cast<int>(s.size())-1;auto pal=[&](int a,int b){while(a<b)if(s[a++]!=s[b--])return false;return true;};while(i<j&&s[i]==s[j]){++i;--j;}cout<<(i>=j||pal(i+1,j)||pal(i,j-1)?\"YES\":\"NO\")<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,40)},()=>"abc"[r(0,2)]).join(""),
      answer: s=>{let i=0,j=s.length-1;const p=(a,b)=>{while(a<b)if(s[a++]!==s[b--])return false;return true};while(i<j&&s[i]===s[j]){i++;j--;}return i>=j||p(i+1,j)||p(i,j-1)?"YES":"NO";}
    }),
    make({
      id: 609,
      title: "Capital Even",
      description: "На позициях с чётным индексом переведите строчные английские буквы в заглавные. Индексы с 0.",
      input: "Одна строка s.",
      output: "Полученная строка; остальные символы остаются на месте.",
      limits: "Длина 1…100 000, печатный ASCII.",
      edges: ["abcdef"," a bA?","a","Z","123","z9y!x"],
      max: "aZ-1".repeat(25000),
      code: ["string s;getline(cin,s);for(size_t i=0;i<s.size();i+=2)if(s[i]>='a'&&s[i]<='z')s[i]=s[i]-'a'+'A';cout<<s<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,60)},()=>String.fromCharCode(r(32,126))).join(""),
      answer: s=>[...s].map((c,i)=>i%2?c:c.toUpperCase()).join("")
    }),
    make({
      id: 610,
      title: "Copyandpaste",
      description: "Проверьте, равна ли t конкатенации k копий s для целого k ≥ 0. Пустая t соответствует нулю повторов.",
      input: "Две строки: непустая s, затем t.",
      output: "YES или NO.",
      limits: "Длины s и t не больше 100 000, печатный ASCII.",
      edges: ["ab\nababab","ab\naba","ab\n"," a\n a a","a\nA","aaa\naa"],
      max: "ab\n"+"ab".repeat(50000),
      code: ["string s,t;getline(cin,s);getline(cin,t);bool ok=t.size()%s.size()==0;for(size_t i=0;ok&&i<t.size();i++)if(t[i]!=s[i%s.size()])ok=false;cout<<(ok?\"YES\":\"NO\")<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>{let x="ab ".repeat(r(1,15));return x+"\n"+x.repeat(r(0,15))+(r(0,1)?"z":"");},
      answer: x=>{const [s,t]=x.split("\n");return t.length%s.length===0&&s.repeat(t.length/s.length)===t?"YES":"NO";}
    })
  ]);
})();

'use strict';

// Lab 6 — часть 3. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:6,timeLimit:2,checker:'exact',template,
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
      id: 611,
      title: "74868.Shift",
      description: "Замените каждую строчную английскую букву следующей в алфавите, z превращается в a.",
      input: "Одно слово из a…z.",
      output: "Преобразованное слово.",
      limits: "Длина 1…100 000.",
      edges: ["xyz","z","a","az","hello","zzz"],
      max: "z".repeat(100000),
      code: ["string s;cin>>s;for(char&c:s)c=c=='z'?'a':c+1;cout<<s<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,80)},()=>String.fromCharCode(r(97,122))).join(""),
      answer: s=>[...s].map(c=>c==="z"?"a":String.fromCharCode(c.charCodeAt(0)+1)).join("")
    }),
    make({
      id: 612,
      title: "Last",
      description: "Найдите алфавитно наибольшую букву слова.",
      input: "Непустое слово из a…z.",
      output: "Одна самая большая буква.",
      limits: "Длина 1…100 000.",
      edges: ["abzxy","a","zz","bcab","gdf","aaaa"],
      max: "a".repeat(99999)+"z",
      code: ["string s;cin>>s;char c=s[0];for(char x:s)if(x>c)c=x;cout<<c<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,80)},()=>String.fromCharCode(r(97,122))).join(""),
      answer: s=>[...s].reduce((x,y)=>x>y?x:y)
    }),
    make({
      id: 613,
      title: "First and last occurrence",
      description: "Найдите первое и последнее вхождение t в s. Нумерация с нуля.",
      input: "Слово s и одна строчная буква t, разделённые пробельными символами.",
      output: "Один индекс, если вхождение ровно одно; два индекса через пробел, если вхождений больше; пустая строка, если вхождений нет.",
      limits: "Длина s от 1 до 100; только a…z.",
      edges: [["banana","a"],["banana","b"],["banana","z"],["a","a"],["zz","z"],["abb","b"]],
      max: ["a".repeat(100),"a"],
      code: ["string s;char t;cin>>s>>t;auto i=s.find(t),j=s.rfind(t);if(i!=string::npos){cout<<i;if(j!=i)cout<<' '<<j;}cout<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>[Array.from({length:r(1,100)},()=>"abcd"[r(0,3)]).join(""),"abcdz"[r(0,4)]],
      answer: ([s,t])=>{let i=s.indexOf(t),j=s.lastIndexOf(t);return i<0?"":i===j?String(i):i+" "+j;}
    }),
    make({
      id: 614,
      title: "Longest pattern",
      description: "Найдите самый длинный непрерывный блок одинаковых букв. При равенстве выберите самый левый.",
      input: "Непустое слово из a…z.",
      output: "Буква и длина блока через пробел.",
      limits: "Длина 1…100 000.",
      edges: ["aabbbccc","aa","z","abab","baabb","tttttt"],
      max: "z".repeat(100000),
      code: ["string s;cin>>s;char best=s[0];size_t m=1,k=0;for(size_t i=0;i<s.size();++i){if(i==0||s[i]!=s[i-1])k=0;++k;if(k>m){m=k;best=s[i];}}cout<<best<<' '<<m<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,80)},()=>String.fromCharCode(r(97,122))).join(""),
      answer: s=>{let a=s.match(/(.)\1*/g).reduce((x,y)=>x.length>=y.length?x:y);return a[0]+" "+a.length;}
    }),
    make({
      id: 615,
      title: "Remove vowels",
      description: "Удалите английские гласные a, e, i, o, u в обоих регистрах. y не удаляйте.",
      input: "Одна целая строка.",
      output: "Строка без указанных букв, сохраняя пробелы и знаки.",
      limits: "Длина 0…100 000, печатный ASCII.",
      edges: ["Hello, World!","AEIOU"," y Y ","","123","a z e"],
      max: "AEzou-".repeat(16666)+"y  !",
      code: ["string s;getline(cin,s);for(char c:s)if(string(\"AEIOUaeiou\").find(c)==string::npos)cout<<c;cout<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,60)},()=>String.fromCharCode(r(32,126))).join(""),
      answer: s=>s.replace(/[aeiou]/gi,"")
    })
  ]);
})();

'use strict';

// Lab 6 — часть 4. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:6,timeLimit:2,checker:'exact',template,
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
      id: 616,
      title: "See the truth",
      description: "Печатайте только слова без цифр ASCII. Пунктуация и порядок сохраняются.",
      input: "Одна строка токенов, разделённых пробельными символами.",
      output: "Каждый подходящий токен с новой строки; если их нет — ни одного токена.",
      limits: "Длина строки от 0 до 100 000.",
      edges: ["a1 foo ? bar2","no hello!","123 3x","","a\tb c2","Test, yes!!"],
      max: "abc 123x! ".repeat(10000),
      code: ["string s;bool out=false;while(cin>>s)if(s.find_first_of(\"0123456789\")==string::npos)cout<<s<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,40)},(_,i)=>r(0,1)?"a-"+i:"foo!").join(" "),
      answer: s=>s.split(/\s+/).filter(x=>x&&!/[0-9]/.test(x)).join("\n")
    }),
    make({
      id: 617,
      title: "Boris the Chef",
      description: "Сложите ASCII-коды всех символов, включая пробелы.",
      input: "Одна строка печатного ASCII.",
      output: "It is tasty! при сумме строго больше 300, иначе Oh, no!. Точные фразы: It is tasty! и Oh, no!",
      limits: "Длина 0…100 000.",
      edges: ["ddd","dde","abc","abc ","","zzzz"],
      max: "z".repeat(100000),
      code: ["string s;getline(cin,s);int sum=0;for(unsigned char c:s)sum+=c;cout<<(sum>300?\"It is tasty!\":\"Oh, no!\")<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,60)},()=>String.fromCharCode(r(32,126))).join(""),
      answer: s=>[...s].reduce((a,c)=>a+c.charCodeAt(0),0)>300?"It is tasty!":"Oh, no!"
    }),
    make({
      id: 618,
      title: "74856.Order",
      description: "Проверьте, идут ли буквы в неубывающем порядке. Равные соседние буквы допустимы; пустая строка тоже упорядочена.",
      input: "Строка из строчных латинских букв.",
      output: "YES или NO.",
      limits: "Длина 0…100 000.",
      edges: ["aabz","ba","","aaa","az","za"],
      max: "z".repeat(100000),
      code: ["string s;getline(cin,s);bool ok=true;for(size_t i=1;i<s.size();i++)if(s[i-1]>s[i])ok=false;cout<<(ok?\"YES\":\"NO\")<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>{let s=Array.from({length:r(1,40)},()=>"abc"[r(0,2)]);return (r(0,1)?s.sort():s).join("")},
      answer: s=>s===[...s].sort().join("")?"YES":"NO"
    }),
    make({
      id: 619,
      title: "Dimash that's too bad",
      description: "Найдите адреса с ровно одним @, непустым логином и точным доменом gmail.com (с учётом регистра).",
      input: "n, затем n адресов без пробелов.",
      output: "Логины подходящих адресов, каждый на своей строке, в исходном порядке.",
      limits: "1 ≤ n ≤ 100; каждый адрес не длиннее 1000 печатных символов.",
      edges: [[4,"a@gmail.com","b@mail.com","@gmail.com","c@GMAIL.COM"],[3,"ok@gmail.com","a@sub.gmail.com","x@gmail.com.kz"],[1,"x@@gmail.com"],[1,"not_email"],[1,"user@gmail.com"],[2,"a@gmail.com","a@gmail.com"]],
      max: [100,...Array.from({length:100},(_,i)=>"x".repeat(990)+(i%2?"@gmail.com":"@email.com"))],
      code: ["int n;cin>>n;string s;bool out=false;while(n--&&cin>>s){auto i=s.find('@');if(i!=string::npos&&i!=0&&s.substr(i+1)==\"gmail.com\"){cout<<s.substr(0,i)<<'\\n';out=true;}}if(!out)cout<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>{let n=r(1,30);return [n,...Array.from({length:n},(_,i)=>"x"+i+(r(0,1)?"@gmail.com":"@mail.com"))]},
      answer: a=>a.slice(1).map(s=>s.match(/^([^@]+)@gmail\.com$/)?.[1]).filter(Boolean).join("\n")
    }),
    make({
      id: 620,
      title: "String calculator",
      description: "Сложите два неотрицательных числа, записанных триграммами ZER ONE TWO THR FOU FIV SIX SEV EIG NIN для цифр 0…9. Ведущие нули на входе допустимы.",
      input: "Одно выражение a+b без пробелов; каждый операнд содержит от 1 до 1000 кодов цифр.",
      output: "Сумма в тех же кодах, без ведущих нулей, кроме ZER для нуля.",
      limits: "Не более 1000 цифр в каждом операнде.",
      edges: ["ONE+TWO","NIN+ONE","ZERZER+ZER","ZERONE+ZERNIN","NINNIN+ONE","NINNINNIN+NINNINNIN"],
      max: "NIN".repeat(1000)+"+"+"NIN".repeat(1000),
      code: ["string c[]={\"ZER\",\"ONE\",\"TWO\",\"THR\",\"FOU\",\"FIV\",\"SIX\",\"SEV\",\"EIG\",\"NIN\"},s;cin>>s;auto decode=[&](string x){string d;for(size_t i=0;i<x.size();i+=3)for(int j=0;j<10;j++)if(x.compare(i,3,c[j])==0){d+='0'+j;break;}return d;};auto p=s.find('+');auto a=decode(s.substr(0,p)),b=decode(s.substr(p+1));int i=(int)a.size()-1,j=(int)b.size()-1,k=0;string d;while(i>=0||j>=0||k){int x=k+(i>=0?a[i--]-'0':0)+(j>=0?b[j--]-'0':0);d+='0'+x%10;k=x/10;}while(d.size()>1&&d.back()=='0')d.pop_back();for(auto it=d.rbegin();it!=d.rend();++it)cout<<c[*it-'0'];cout<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: "Складывайте цифры с переносом: число может не поместиться в стандартный целый тип.",
      pick: r=>{let a=["ZER","ONE","TWO","THR","FOU","FIV","SIX","SEV","EIG","NIN"];let w=()=>Array.from({length:r(1,40)},()=>a[r(0,9)]).join("");return w()+"+"+w();},
      answer: s=>{let c=["ZER","ONE","TWO","THR","FOU","FIV","SIX","SEV","EIG","NIN"],a=s.split("+").map(x=>BigInt(x.match(/.../g).map(d=>c.indexOf(d)).join("")));return [...String(a[0]+a[1])].map(n=>c[n]).join("");}
    })
  ]);
})();

'use strict';

// Lab 6 — часть 5. Части можно добавлять в конец этого файла.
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
      id:String(id),title,lab:6,timeLimit:2,checker:'exact',template,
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
      id: 621,
      title: "Concatenate",
      description: "Соедините два слова без разделителя.",
      input: "Два слова через пробел.",
      output: "В первой строке объединённое слово, во второй его длина.",
      limits: "Длины 1…100; латинские буквы.",
      edges: [["foo","bar"],["a","Z"],["z","z"],["word","X"],["abc","DEF"],["a","b"]],
      max: ["a".repeat(100),"B".repeat(100)],
      code: ["string a,b;cin>>a>>b;cout<<a+b<<'\\n'<<a.size()+b.size()<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>["a".repeat(r(1,100)),"B".repeat(r(1,100))],
      answer: ([a,b])=>(a+b)+"\n"+(a.length+b.length)
    }),
    make({
      id: 622,
      title: "Substring",
      description: "Выведите часть слова с позиции l по позицию r включительно. Нумерация с 1.",
      input: "Слово s, затем l и r.",
      output: "Выбранная подстрока.",
      limits: "1 ≤ l ≤ r ≤ |s| ≤ 100 000; печатный ASCII без пробельных символов.",
      edges: [["abcde",2,4],["abc",3,3],["a",1,1],["-1!",1,3],["Ab",1,1],["word",1,4]],
      max: ["a".repeat(99999)+"z",1,100000],
      code: ["string s;size_t l,r;cin>>s>>l>>r;cout<<s.substr(l-1,r-l+1)<<'\\n';"],
      restored: true,
      headers: ["#include <string>"],
      method: undefined,
      pick: r=>{let n=r(1,100),l=r(1,n);return ["az".repeat(n).slice(0,n),l,r(l,n)]},
      answer: ([s,l,r])=>s.slice(l-1,r)
    }),
    make({
      id: 623,
      title: "Word Count",
      description: "Подсчитайте слова в одной строке. Словом считается непрерывная последовательность непробельных символов.",
      input: "Одна строка из 1…100 слов. Допускаются пробелы и табуляции между словами и по краям.",
      output: "Количество слов.",
      limits: "Длина каждого слова от 1 до 1000.",
      edges: ["one two","   one\t two  three ","x","1 ! ?","A\tB","a  a"],
      max: Array(100).fill("a".repeat(1000)).join(" "),
      code: ["string s,w;getline(cin,s);istringstream in(s);int n=0;while(in>>w)++n;cout<<n<<'\\n';"],
      restored: true,
      headers: ["#include <string>","#include <sstream>"],
      method: undefined,
      pick: r=>Array.from({length:r(1,100)},()=>"a".repeat(r(1,10))).join("  "),
      answer: s=>s.trim().split(/\s+/).length
    }),
    make({
      id: 624,
      title: "Sum in a Line",
      description: "Сложите все числа в строке. Отдельного числа n нет.",
      input: "Одна строка из 1…100 целых чисел через пробельные символы.",
      output: "Сумма.",
      limits: "Модуль каждого числа не больше 10⁹.",
      edges: [[1,2,3],[-5,1,-2],[0],[1000000000,1000000000,1000000000],[-1000000000,-1000000000,-1000000000],[-1000000000,1000000000]],
      max: Array(100).fill(1000000000),
      code: ["long long s=0,x;while(cin>>x)s+=x;cout<<s<<'\\n';"],
      restored: true,
      headers: [],
      method: "Используйте long long для суммы.",
      pick: r=>Array.from({length:r(1,100)},()=>r(-1e9,1e9)),
      answer: a=>a.reduce((x,y)=>x+y,0)
    })
  ]);
})();
