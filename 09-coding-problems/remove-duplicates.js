const arr = [1, 2, 2, 3, 3, 4];

const unique = [...new Set(arr)];

console.log(unique); // [1,2,3,4]

// For objects, Set compares references, so use a key-based strategy
// when removing duplicate objects by a property.
