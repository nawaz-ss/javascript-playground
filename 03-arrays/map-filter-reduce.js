const numbers = [1, 2, 3, 4, 5];

// map -> transforms every item
const doubled = numbers.map(num => num * 2);

// filter -> keeps matching items
const evens = numbers.filter(num => num % 2 === 0);

// reduce -> accumulates into one result
const sum = numbers.reduce((acc, curr) => acc + curr, 0);

console.log(doubled); // [2,4,6,8,10]
console.log(evens);   // [2,4]
console.log(sum);     // 15

// Reduce flow for [1,2,3]:
// initial acc = 0
// 0 + 1 -> 1
// 1 + 2 -> 3
// 3 + 3 -> 6
