const user = {
  profile: {
    name: "Nawaz"
  }
};

console.log(user.profile?.name); // Nawaz
console.log(user.address?.city); // undefined

// Function call
const obj = {
  greet() {
    return "Hello";
  }
};

console.log(obj.greet?.());
console.log(obj.missing?.());
