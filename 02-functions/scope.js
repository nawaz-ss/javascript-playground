// Global, function and block scope

const globalValue = "global";

function demo() {
  const functionValue = "function";

  if (true) {
    const blockValue = "block";
    console.log(globalValue, functionValue, blockValue);
  }

  // blockValue is unavailable here.
}

demo();

// Lexical scope:
// A function can access variables from the scope where it was CREATED,
// not where it is called.
function outer() {
  const message = "Hello";

  function inner() {
    console.log(message);
  }

  return inner;
}

const fn = outer();
fn(); // Hello
