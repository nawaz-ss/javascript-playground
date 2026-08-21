// var, let, const

var a = 10;
let b = 20;
const c = 30;

b = 25; // allowed
// c = 35; // TypeError

// var is function-scoped; let/const are block-scoped.
function scopeDemo() {
  if (true) {
    var x = "var";
    let y = "let";
    const z = "const";
  }

  console.log(x); // var escapes the block
  // console.log(y); // ReferenceError
  // console.log(z); // ReferenceError
}

scopeDemo();

// Important: const prevents reassignment, not object mutation.
const user = { name: "Nawaz" };
user.name = "John"; // allowed
console.log(user);
