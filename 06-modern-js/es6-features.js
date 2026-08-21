// let / const
// Arrow functions
// Template literals
// Destructuring
// Default parameters
// Rest / spread
// Classes
// Modules
// Promises
// for...of
// Map / Set

const name = "Nawaz";
const greeting = `Hello ${name}`;

const square = n => n * n;

function greet(user = "Guest") {
  return `Hello ${user}`;
}

console.log(greeting);
console.log(square(5));
console.log(greet());
