// Create aan array and write all the array operations that are available in JavaScript so when I refer this page I can revie the array operations in JavaScript.
// Array Operations in JavaScript

const fruits = ["apple", "banana", "orange"];

// Array Operations
console.log(fruits.length); // Output: 3
console.log(fruits[0]); // Output: apple
console.log(fruits[1]); // Output: banana
console.log(fruits[2]); // Output: orange

fruits.push("grape");
console.log(fruits); // Output: ['apple', 'banana', 'orange', 'grape']

fruits.pop();
console.log(fruits); // Output: ['apple', 'banana', 'orange']

fruits.shift();
console.log(fruits); // Output: ['banana', 'orange']

fruits.unshift("kiwi");
console.log(fruits); // Output: ['kiwi', 'banana', 'orange']

const index = fruits.indexOf("banana");
console.log(index); // Output: 1

fruits.splice(1, 1);
console.log(fruits); // Output: ['kiwi', 'orange']

const sliced = fruits.slice(0, 1);
console.log(sliced); // Output: ['kiwi']

const joined = fruits.join(", ");
console.log(joined); // Output: kiwi, orange

const reversed = fruits.reverse();
console.log(reversed); // Output: ['orange', 'kiwi']

const sorted = fruits.sort();
console.log(sorted); // Output: ['kiwi', 'orange']

const filtered = fruits.filter((fruit) => fruit.startsWith("o"));
console.log(filtered); // Output: ['orange']

const map = fruits.map((fruit) => fruit.toUpperCase());
console.log(map); // Output: ['KIWI', 'ORANGE']

const find = fruits.find((fruit) => fruit === "kiwi");
console.log(find); // Output: 'kiwi'

const every = fruits.every((fruit) => fruit.length > 3);
console.log(every); // Output: true

const some = fruits.some((fruit) => fruit.length > 5);
console.log(some); // Output: false

const reduce = fruits.reduce((acc, fruit) => acc + " " + fruit, "");
console.log(reduce); // Output: ' kiwi orange'
