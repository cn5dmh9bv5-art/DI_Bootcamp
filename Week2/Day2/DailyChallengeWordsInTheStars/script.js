// ==========================================================
// Week 2 - Day 2 - Daily Challenge : Words in the stars
// ==========================================================
// Example: "Hello, World, in, a, frame" ->
// *********
// * Hello *
// * World *
// * in    *
// * a     *
// * frame *
// *********

function wordsInFrame(words) {
  // The number of stars depends on the length of the longest word
  let longest = 0;
  for (const word of words) {
    if (word.length > longest) {
      longest = word.length;
    }
  }

  const border = "*".repeat(longest + 4);
  const lines = [border];
  for (const word of words) {
    lines.push(`* ${word.padEnd(longest, " ")} *`);
  }
  lines.push(border);

  return lines.join("\n");
}

const userInput = prompt("Enter several words separated by commas:") || "";
const words = userInput
  .split(",")
  .map((word) => word.trim())
  .filter((word) => word !== "");

console.log(words); // ["Hello", "World", "in", "a", "frame"]
console.log(wordsInFrame(words));
