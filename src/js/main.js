function logItems(array) {
    for (let i = 0; i < array.length; i++) {
        console.log(`${i + 1} - ${array[i]}`);
    }
}

logItems(['Mango', 'Poly', 'Ajax']);


function calculateEngravingPrice(message, pricePerWord) {
    const words = message.split(' ');
    return words.length * pricePerWord;
}

console.log(calculateEngravingPrice('JavaScript is awesome', 10));


function findLongestWord(string) {
    const words = string.split(' ');
    let longestWord = '';

    for (const word of words) {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }

    return longestWord;
}

console.log(findLongestWord('The quick brown fox jumped over the lazy dog'));


function formatString(string) {
    if (string.length <= 40) {
        return string;
    } else {
        return string.slice(0, 40) + '...';
    }
}

console.log(formatString('Curabitur ligula sapien, tincidunt non.'));
console.log(formatString('Vestibulum facilisis, purus nec pulvinar iaculis.'));


function checkForSpam(message) {
    const normalizedMessage = message.toLowerCase();

    return (
        normalizedMessage.includes('spam') ||
        normalizedMessage.includes('sale')
    );
}

console.log(checkForSpam('Latest technology news'));
console.log(checkForSpam('Get best SALE offers now!'));
console.log(checkForSpam('Amazing SpAm deal'));



let input;
const numbers = [];
let total = 0;

while (true) {
    input = prompt('Введіть число');

    if (input === null) {
        break;
    }

    const number = Number(input);

    if (isNaN(number)) {
        alert('Було введено не число, попробуйте ще раз');
        continue;
    }

    numbers.push(number);
}

if (numbers.length > 0) {
    for (const number of numbers) {
        total += number;
    }

    console.log(`Загальна сума чисел дорівнює ${total}`);
}



const logins = ['Mango', 'Poly', 'Ajax'];

function isLoginValid(login) {
    return login.length >= 4 && login.length <= 16;
}

function isLoginUnique(allLogins, login) {
    return !allLogins.includes(login);
}

function addLogin(allLogins, login) {
    if (!isLoginValid(login)) {
        return 'Помилка! Логін повинен бути від 4 до 16 символів';
    }

    if (!isLoginUnique(allLogins, login)) {
        return 'Такий логін уже використовується!';
    }

    allLogins.push(login);
    return 'Логін успішно доданий!';
}

console.log(addLogin(logins, 'Kiwi'));
console.log(addLogin(logins, 'Ajax'));
console.log(addLogin(logins, 'A'));
console.log(logins);