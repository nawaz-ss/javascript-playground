const user = {
  name: "Nawaz",
  age: 30,
  greet() {
    console.log(`Hello ${this.name}`);
  }
};

console.log(user.name);
console.log(user["age"]);

user.city = "Hyderabad";
delete user.age;

user.greet();
console.log(user);
