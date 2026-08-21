// Spread expands values.
const a = [1, 2];
const b = [3, 4];
const combined = [...a, ...b];

const user = { name: "Nawaz", role: "Developer" };
const updatedUser = { ...user, role: "Senior Developer" };

console.log(combined);
console.log(updatedUser);

// Rest collects remaining values.
function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}

console.log(sum(1, 2, 3, 4));
