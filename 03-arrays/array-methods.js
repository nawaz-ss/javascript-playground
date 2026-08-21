const arr = [1, 2, 3];

// Mutating methods
arr.push(4);       // add at end
arr.pop();         // remove from end
arr.unshift(0);    // add at beginning
arr.shift();       // remove from beginning

// Non-mutating methods
const copied = arr.slice();
const combined = arr.concat([4, 5]);

console.log(arr);
console.log(copied);
console.log(combined);

// Other important methods:
// find, findIndex, some, every, includes, flat, flatMap,
// map, filter, reduce, sort, reverse, splice
