// Normal function
function add(a, b, c) {
  return a + b + c;
}

console.log(add(1, 2, 3));

// Curried function
function curriedAdd(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(curriedAdd(1)(2)(3));

// Arrow version
const multiply = a => b => c => a * b * c;

console.log(multiply(2)(3)(4));

// Currying is useful for partial application and reusable configurations.
