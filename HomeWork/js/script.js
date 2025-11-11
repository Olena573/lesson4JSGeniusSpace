// 1. Перепишіть функцію, використовуючи '?' або '||'
/* function checkAge(age) {
if (age > 18) {
return true;
} else {
return confirm('Батьки дозволили?');
}
}
*/

function checkAge(age) {
    return age > 18 ?  true : confirm('Батьки дозволили?');
}

/* 2. Напишіть функцію min(a, b), 
яка повертає менше з двох чисел a та b.
*/

function min(a, b) {
    if (a > b) {
        return a;
    } else if (a < b) {
        return b;
    } else {
        return "A and b are equal."
    }

}

/* 3. Перепишіть з використанням стрілкових функцій
Замініть Функціональні Вирази на стрілкові функції у коді нижче:
function ask(question, yes, no) {
if (confirm(question)) yes();
else no();
}
ask(
"Ви згодні?"
,
function() { alert("Ви погодились."); },
function() { alert("Ви скасували виконання."); }
);

*/

function ask(question, yes, no) {
    confirm(question) ? yes() : no()
}
    ask("Ви згодні?",
        function () { alert("Ви погодились."); },
        function () { alert("Ви скасували виконання."); } )


