const str = "hello";

const reversed = str.split("").reverse().join("");

console.log(reversed); // olleh

// Interview alternative:
// let result = "";
// for (let i = str.length - 1; i >= 0; i--) result += str[i];
