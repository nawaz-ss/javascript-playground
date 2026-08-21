// A closure is a function together with access to its lexical environment.

function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Common uses:
// - data privacy
// - factory functions
// - callbacks
// - memoization
// - maintaining state
