const user = {
  name: "Nawaz",
  age: 30,
  address: {
    city: "Hyderabad"
  }
};

const { name, age } = user;
const { address: { city } } = user;

console.log(name, age, city);

const colors = ["red", "green", "blue"];
const [first, second] = colors;

console.log(first, second);
