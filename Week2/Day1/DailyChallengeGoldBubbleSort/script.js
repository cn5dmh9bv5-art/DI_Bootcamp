// ==========================================================
// Week 2 - Day 1 - Daily challenge GOLD: Bubble Sort
// ==========================================================

const numbers = [5, 0, 9, 1, 7, 4, 2, 6, 3, 8];

// Convert the array to a string with .toString()
console.log(numbers.toString()); // 5,0,9,1,7,4,2,6,3,8

// Convert the array to a string with .join() and different separators
console.log(numbers.join("+")); // 5+0+9+1+7+4+2+6+3+8
console.log(numbers.join(" ")); // 5 0 9 1 7 4 2 6 3 8
console.log(numbers.join(""));  // 5091742638

// Bonus: Bubble Sort in descending order, without built-in sort methods
// The outer loop repeats the passes, the inner loop compares neighbours.
for (let i = 0; i < numbers.length - 1; i++) {
  for (let j = 0; j < numbers.length - 1 - i; j++) {
    // If the current number is smaller than the next one, swap them
    if (numbers[j] < numbers[j + 1]) {
      const temp = numbers[j];      // temporary variable
      numbers[j] = numbers[j + 1];
      numbers[j + 1] = temp;
    }
  }
  // After each pass, the smallest remaining number is at the end
  console.log(`After pass ${i + 1}:`, numbers);
}

console.log(numbers); // [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
