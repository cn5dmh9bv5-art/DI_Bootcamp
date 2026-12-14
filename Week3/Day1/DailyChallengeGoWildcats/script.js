// ==========================================================
// Week 3 - Day 1 - Daily challenge : Go Wildcats
// ==========================================================

const gameInfo = [
  { username: "john", team: "red", score: 5, items: ["ball", "book", "pen"] },
  { username: "becky", team: "blue", score: 10, items: ["tape", "backpack", "pen"] },
  { username: "susy", team: "red", score: 55, items: ["ball", "eraser", "pen"] },
  { username: "tyson", team: "green", score: 1, items: ["book", "pen"] },
];

// 1. All the usernames with an exclamation point, using forEach
const usernames = [];
gameInfo.forEach((player) => {
  usernames.push(`${player.username}!`);
});
console.log(usernames); // ["john!", "becky!", "susy!", "tyson!"]

// 2. Usernames of the players with a score bigger than 5, using forEach
const winners = [];
gameInfo.forEach((player) => {
  if (player.score > 5) {
    winners.push(player.username);
  }
});
console.log(winners); // ["becky", "susy"]

// 3. Total score of the users
const totalScore = gameInfo.reduce((total, player) => total + player.score, 0);
console.log(totalScore); // 71
