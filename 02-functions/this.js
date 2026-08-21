// `this` depends on how a function is called.

const user = {
  name: "Nawaz",
  regularFunction() {
    console.log(this.name);
  }
};

user.regularFunction(); // Nawaz

const fn = user.regularFunction;
fn(); // undefined in strict mode / global object behavior otherwise

// Arrow functions do not create their own `this`.
const obj = {
  name: "Nawaz",
  arrow: () => console.log(this)
};

obj.arrow(); // lexical `this`, not obj
