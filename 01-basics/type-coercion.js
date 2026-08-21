// Implicit coercion
console.log("5" + 2); // "52"
console.log("5" - 2); // 3
console.log("5" * 2); // 10
console.log(true + 1); // 2

// Explicit conversion
console.log(Number("123")); // 123
console.log(String(123));   // "123"
console.log(Boolean(1));    // true
console.log(Boolean(0));    // false

// Interview note:
// + with a string performs concatenation;
// -, *, / generally coerce operands to numbers.
