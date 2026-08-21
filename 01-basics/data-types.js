// Primitive types
const string = "hello";
const number = 42;
const boolean = true;
const undefinedValue = undefined;
const nullValue = null;
const symbolValue = Symbol("id");
const bigIntValue = 12345678901234567890n;

// Non-primitive/reference type
const object = { name: "Nawaz" };

console.log(typeof string);
console.log(typeof number);
console.log(typeof boolean);
console.log(typeof undefinedValue);
console.log(typeof nullValue); // historical JS behavior: "object"
console.log(typeof symbolValue);
console.log(typeof bigIntValue);
console.log(typeof object);
