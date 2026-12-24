console.log('Домашнє завдання 14');

/*
 * Завдання 1. Показати префіксний і постфіксний ++ та --.
 * Вивести результат виразу і значення змінної після кожного кроку.
 */

// TODO: i
console.log('Завдання 1.');
console.log('Префіксний інкремент та декремент');
let number = 20;
console.log('++number:', ++number);
console.log('number:', number);
console.log('--number:', --number);
console.log('number:', number);
console.log('Постфіксний інкремент та декремент');
let number1 = 30;
console.log('number1++:', number1++);
console.log('number1:', number1);
let number2 = 40;
console.log('number2--:', number2--);
console.log('number2:', number2);

/*
 * Завдання 2. Почати з myTest = 20 і послідовно показати +=, -=, *=, /=, %=.
 * Після кожної дії вивести нове значення. Для віднімання використати ASCII -=.
 */

// TODO: myTest
console.log('Завдання 2.');
let myTest = 20;
myTest += 15;
console.log('+= 15:', myTest);
myTest -= 5;
console.log('-= 5:', myTest);
myTest *= 5;
console.log('*=5:', myTest);
myTest /= 4;
console.log('/=4:', myTest);
myTest %= 3;
console.log('%=3:', myTest);
/*
 * Завдання 3. Зберегти Math.PI, округлити 89.279, обчислити 3 ** 5,
 * створити випадкове навчальне ціле число 0..10 включно.
 */
console.log('Завдання 3.');
// TODO: myPi, myRound, myPow, myRandom
let myPi = Math.PI;
console.log('Math.PI:', myPi);

let myRound = 89.279;
console.log('Math.round:', Math.round(myRound));
console.log('Math.ceil:', Math.ceil(myRound));
console.log('Math.floor:', Math.floor(myRound));

let myPow = 3 ** 5;
console.log('3 ** 5:', myPow);

let myRandom = Math.floor(Math.random()*11);
console.log('myRandom(1, 10):', myRandom);
/*
 * Завдання 4. Створити рядок товару, прибрати крайові пробіли,
 * знайти підрядок та створити опис шаблонним літералом.
 * Додати приклади trim, includes, slice або replaceAll.
 */

// TODO: normalizedName, position, hasWord, description
console.log('Завдання 4.');
let myProdactName = ' Сухий корм для собак та вологий корм для собак. ';
console.log('myProdactName:', myProdactName);
let normalizedName = myProdactName.trim();
console.log('normalizedName:', normalizedName);
let searchWord = 'корм';
let position = normalizedName.indexOf(searchWord);
console.log('position searchWord "корм":', position);
let hasWord = normalizedName.includes(searchWord);
console.log(hasWord);
let partRow = normalizedName.slice(6, 20);
console.log('slice(6, 20):', partRow);
let replaceWord = normalizedName.replaceAll('собак', 'цуценят');
console.log('replaceWord (собак, цуценят):', replaceWord);
let description = `Фраза: "${normalizedName}". Слово "${searchWord}" знайдено у двох місцях, далі замінено і вийшло "${replaceWord}".`;
console.log('Шаблонний рядок:', description);

/*
 * Завдання 5. Порівняти результати 0 || 10 і 0 ?? 10.
 */

// TODO: logicalDefault, nullishDefault
console.log('Завдання 5.');
let number3 = 0;
let number4 = 10;
let logicalDefault = number3 || number4;
console.log('||:', logicalDefault);
let nullishDefault = number3 ?? number4;
console.log('??:', nullishDefault);

/*
 * Реалізувати getRandomInt(min, max) для цілих меж min <= max.
 * Результат – випадкове ціле число, включно з обома межами.
 * Перевірка: кілька викликів для 1..10, 40..50 і 1..100.
 */
console.log('Реалізація функції getRandomInt');
function getRandomInt(min, max) {
  // TODO
  return Math.floor(Math.random()*(max-min+1) + min);
}

console.log('getRandomInt(1, 10):', getRandomInt(1, 10));
console.log('getRandomInt(40, 50):', getRandomInt(40, 50));
console.log('getRandomInt(1, 100):', getRandomInt(1, 100));

/*
 * Math.random() не повертає 1. Для рівномірного цілого результату
 * використати Math.floor, не Math.round.
 */

/*
 * Реалізувати greetByName(msg, name).
 * Результат поєднує повідомлення та ім'я через кому і пробіл.
 * Перевірка: greetByName('Hi', 'John') повертає 'Hi, John'.
 */
console.log('Реалізація функції greetByName');

function greetByName(msg, name) {
  // TODO
  return `${msg}, ${name}`;
}
console.log('greetByName:', greetByName('Hi', 'John.'));

/*
 * Реалізувати sumBigIntegers(numStr1, numStr2).
 * Аргументи – десяткові рядки; результат – сума типу BigInt.
 * Перевірка: два значення '9007199254740991' дають 18014398509481982n.
 */
console.log('Реалізація функції sumBigIntegers');

function sumBigIntegers(numStr1, numStr2) {
  // TODO: перетворити кожен рядок на BigInt і повернути суму
  return BigInt(numStr1) + BigInt(numStr2);
}
console.log('sumBigIntegers:', sumBigIntegers('9007199254740991', '9007199254740991'));