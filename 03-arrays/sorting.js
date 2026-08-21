const numbers = [10, 5, 100, 20];

// Default sort converts values to strings.
console.log([...numbers].sort()); // [10,100,20,5]

// Numeric ascending
console.log([...numbers].sort((a, b) => a - b));

// Numeric descending
console.log([...numbers].sort((a, b) => b - a));

// sort() mutates the array, so use [...numbers] if you need the original.
