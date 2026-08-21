// == allows type coercion
console.log(5 == "5"); // true

// === checks value and type without coercion
console.log(5 === "5"); // false

console.log(null == undefined);  // true
console.log(null === undefined); // false

// Interview recommendation:
// Prefer === unless you deliberately need coercion.
