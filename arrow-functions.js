const name = 'Nawaz';

const user = {
    name: 'John Doe',
    age: 30,
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    },
    greetWithFunction: function() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    },
    greetWithArrow: () => {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

console.log(user.greet()); // Output: Hello, my name is John Doe and I am 30 years old.
console.log(user.greetWithFunction()); // Output: Hello, my name is John Doe and I am 30 years old.
console.log(user.greetWithArrow()); // Output: Hello, my name is undefined and I am undefined years old.