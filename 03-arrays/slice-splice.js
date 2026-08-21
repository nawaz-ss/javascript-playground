const original = [1, 2, 3, 4, 5];

// slice(start, end): does NOT mutate
console.log(original.slice(1, 4)); // [2,3,4]
console.log(original);             // unchanged

console.log(original.slice(-2));   // [4,5]

// splice(start, deleteCount, ...items): MUTATES
const arr = [1, 2, 3, 4, 5];

const removed = arr.splice(2, 2);
console.log(removed); // [3,4]
console.log(arr);     // [1,2,5]

arr.splice(2, 0, 3, 4);
console.log(arr);     // [1,2,3,4,5]

arr.splice(1, 1, 20);
console.log(arr);     // [1,20,3,4,5]
