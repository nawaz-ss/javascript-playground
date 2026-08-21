/*
JavaScript execution model:

Global Execution Context
    |
    +-- Memory/Environment setup
    |
    +-- Execute code

Each function call creates a Function Execution Context.

Important concepts:
- lexical environment
- variable environment
- scope chain
- this binding
- call stack

Example:
*/

const globalValue = "global";

function outer() {
  const outerValue = "outer";

  function inner() {
    const innerValue = "inner";
    console.log(globalValue, outerValue, innerValue);
  }

  inner();
}

outer();
