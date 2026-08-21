function isPalindrome(str) {
  const normalized = str.toLowerCase();
  return normalized === normalized.split("").reverse().join("");
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false
