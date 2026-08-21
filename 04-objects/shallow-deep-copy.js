const original = {
  name: "Nawaz",
  address: {
    city: "Hyderabad"
  }
};

// Shallow copy: nested reference is shared.
const shallow = { ...original };
shallow.address.city = "Pune";

console.log(original.address.city); // Pune

// Deep copy
const original2 = {
  name: "Nawaz",
  address: {
    city: "Hyderabad"
  }
};

const deep = structuredClone(original2);
deep.address.city = "Pune";

console.log(original2.address.city); // Hyderabad

// JSON.parse(JSON.stringify(obj)) is an older workaround,
// but it has limitations with Date, Map, Set, undefined, functions, etc.
