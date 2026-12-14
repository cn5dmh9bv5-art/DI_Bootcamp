// ==========================================================
// Week 3 - Day 4 - Daily challenge: Anagram
// ==========================================================
// Returns true if the first string is an anagram of the second one.
// Whitespace is removed and the comparison is case insensitive.

const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "")
    .split("")
    .sort()
    .join("");

function isAnagram(first, second) {
  return normalize(first) === normalize(second);
}

console.log(isAnagram("Astronomer", "Moon starer"));      // true
console.log(isAnagram("School master", "The classroom")); // true
console.log(isAnagram("The Morse Code", "Here come dots")); // true
console.log(isAnagram("Hello", "World"));                 // false
