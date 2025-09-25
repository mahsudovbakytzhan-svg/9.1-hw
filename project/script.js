// 1 tapsyrma
let fruits = ["Яблоко","Банан","Апельсин"];
console.log(fruits);

// 2 tapsyrma
let fruits2 = ["Яблоко","Банан","Апельсин"];
fruits2.push("Груша");
console.log(fruits2);

// 3 tapsyrma
let fruits3 = ["Яблоко","Банан","Апельсин"];
fruits3.pop();
console.log(fruits3);
let fruits4 = ["Яблоко","Банан","Апельсин"];
fruits4.shift();
console.log(fruits4);

// 4 tapsyrma
let fruits5 = ["Яблоко","Банан","Апельсин"];
fruits.forEach((element) => console.log(element))

// 5 tapsyrma 
let fruits6 = ["Яблоко","Банан","Апельсин"];
let lengths = fruits6.map((item) => item .length);
console.log(lengths);

// 6 tapsyrma 
let numbers = [1,2,3,4,5,6,7,8,9,10]
let evenNumbers = numbers.filter((item) => item % 2 === 0);
console.log(evenNumbers);
// 7 tapsyrma
let numbers2 = [1,2,3,4,5,6,7,8,9,10];
let sum = numbers2.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum);
// 8 tapsyrma
let numbers3 = [1,2,3,4,5,6,7,8,9,10];
let sum2 = numbers3.find((num)=>num>5);
console.log(sum2);

//9 tapsyrma
let arr1 = [1, 2, 3]
let arr2 = [4, 5, 6]
let combined = arr1.concat(arr2);
console.log(combined);

// 10 tapsyrma
let fruits7 = ["Яблоко","Банан","Апельсин"];
let hasapple = fruits7.includes("Яблоко");
console.log(hasapple);

// 11 tapsyrma
let fruits8 = ["Яблоко","Банан","Апельсин"];
fruits8.reverse();
console.log(fruits8);
