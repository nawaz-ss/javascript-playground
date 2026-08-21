function Person(name) {
  this.name = name;
}

Person.prototype.greet = function () {
  return `Hello ${this.name}`;
};

const p1 = new Person("Nawaz");

console.log(p1.greet());
console.log(Object.getPrototypeOf(p1) === Person.prototype);

// JavaScript uses prototypal inheritance.
// Property lookup can continue through the prototype chain.
