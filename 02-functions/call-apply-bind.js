const person = { name: "Nawaz" };

function greet(city, country) {
  console.log(`Hi ${this.name} from ${city}, ${country}`);
}

// call: invoke now, arguments separately
greet.call(person, "Hyderabad", "India");

// apply: invoke now, arguments as an array
greet.apply(person, ["Hyderabad", "India"]);

// bind: return a new function; invoke later
const boundGreet = greet.bind(person, "Hyderabad", "India");
boundGreet();

// Quick rule:
// call  -> now + comma-separated arguments
// apply -> now + array of arguments
// bind  -> later + returns a new function
