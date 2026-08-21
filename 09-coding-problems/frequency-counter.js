const values = ["a", "b", "a", "c", "b", "a"];

const frequency = values.reduce((acc, value) => {
  acc[value] = (acc[value] || 0) + 1;
  return acc;
}, {});

console.log(frequency);
// { a: 3, b: 2, c: 1 }
