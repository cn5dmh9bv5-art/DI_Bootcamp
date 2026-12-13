// ==========================================================
// Week 2 - Day 3 - Daily Challenge : Letters
// ==========================================================
// The input only keeps letters: numbers and special characters
// are removed as soon as they are typed or pasted.

const input = document.getElementById("lettersOnly");

input.addEventListener("input", function () {
  // Remove every character that is not a letter (a-z, A-Z)
  input.value = input.value.replace(/[^a-zA-Z]/g, "");
});
