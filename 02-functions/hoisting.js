// Function declarations are hoisted.
sayHello();

function sayHello() {
  console.log("Hello");
}

// var is hoisted and initialized with undefined.
console.log(varValue); // undefined
var varValue = 10;

// let/const are hoisted but remain in the Temporal Dead Zone
// until their declaration is executed.

// console.log(letValue); // ReferenceError
let letValue = 20;

// Function expressions are not callable before initialization.
// const greet = function () {};
