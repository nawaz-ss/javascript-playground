const arr = [1, [2, [3, 4]], 5];

console.log(arr.flat());        // [1,2,[3,4],5]
console.log(arr.flat(2));       // [1,2,3,4,5]
console.log(arr.flat(Infinity)); // flatten all nesting levels

// flat() does not mutate the original array.
console.log(arr); // unchanged
