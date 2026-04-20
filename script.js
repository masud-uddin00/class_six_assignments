// problem-1

function celsiusToFahrenheit(celsius) {
    let fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit;
}

console.log(celsiusToFahrenheit(20)); 


//Problem-2- count repeated numbers in an array

let numbers = [5, 6, 11, 12, 98, 5];
let find = 5;
let count = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] == find) {
        count++;
    }
}

console.log(count); 


//Problem-3 - count vowels number in string

function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("Programming"));



//pProblem-4-
 
function findLongestWord(sentence) {
    let words = sentence.split(" ");
    let longest = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }

    return longest;
}
console.log(findLongestWord("I am learning Programming to become a programmer"));



//problem-5-random number between 10 and 20
let randomNum = Math.floor(Math.random() * 11) + 10;

console.log(randomNum);



//problem-6- find the smallest number in an array
const heights2 = [167, 190, 120, 165, 137];

let min = heights2[0];

for (let i = 1; i < heights2.length; i++) {
    if (heights2[i] < min) {
        min = heights2[i];
    }
}

console.log(min); 


//problem-7- find the smallest name in an array
const names = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

let smallest = names[0];

for (let i = 1; i < names.length; i++) {
    if (names[i].length < smallest.length) {
        smallest = names[i];
    }
}

console.log(smallest); 


//problem-8- calculate the total budget for electronics items
function calculateElectronicsBudget(laptopQty, tabletQty, mobileQty) {
    let total = (laptopQty * 35000) +
                (tabletQty * 15000) +
                (mobileQty * 20000);

    return total;
}

console.log(calculateElectronicsBudget(2, 0, 1));




//problem-9- avarage phone price
function findAveragePhonePrice(phones) {
    let total = 0;

    for (let i = 0; i < phones.length; i++) {
        total = total + phones[i].price;
    }

    let average = total / phones.length;
    return average;
}


const phones = [
    { model: "PhoneA", brand: "Iphone", price: 95000 },
    { model: "PhoneB", brand: "Samsung", price: 40000 },
    { model: "PhoneC", brand: "Oppo", price: 26000 },
    { model: "PhoneD", brand: "Nokia", price: 35000 },
    { model: "PhoneE", brand: "Iphone", price: 105000 },
    { model: "PhoneF", brand: "HTC", price: 48000 }
];


let result = findAveragePhonePrice(phones);
console.log(result);