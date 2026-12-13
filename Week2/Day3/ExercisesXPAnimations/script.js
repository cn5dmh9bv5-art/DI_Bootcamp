// ==========================================================
// Week 2 - Day 3 - Exercises XP : Animations
// ==========================================================


// ----------------------------------------------------------
// Exercise 1 : Timer
// ----------------------------------------------------------
const timerContainer = document.getElementById("container");

function addHelloParagraph() {
  const paragraph = document.createElement("p");
  paragraph.textContent = "Hello World";
  timerContainer.appendChild(paragraph);
}

// Part I - after 2 seconds, alert "Hello World"
setTimeout(function () {
  alert("Hello World");
}, 2000);

// Part II - after 2 seconds, add <p>Hello World</p> to the container
setTimeout(addHelloParagraph, 2000);

// Part III - every 2 seconds, add <p>Hello World</p> to the container.
// The interval is cleared when the user clicks on the button,
// or as soon as there are 5 paragraphs inside the container.
const intervalId = setInterval(function () {
  addHelloParagraph();
  if (timerContainer.querySelectorAll("p").length >= 5) {
    clearInterval(intervalId);
  }
}, 2000);

document.getElementById("clear").addEventListener("click", function () {
  clearInterval(intervalId);
});


// ----------------------------------------------------------
// Exercise 2 : Move the box
// Move the red box 1px to the right every millisecond until it
// reaches the right end of the container.
// ----------------------------------------------------------
let moveIntervalId = null;

function myMove() {
  const box = document.getElementById("animate");
  const boxContainer = document.getElementById("animationContainer");
  const maxPosition = boxContainer.clientWidth - box.offsetWidth; // 400 - 50 = 350
  let position = 0;

  clearInterval(moveIntervalId); // restart cleanly if clicked twice
  moveIntervalId = setInterval(function () {
    if (position >= maxPosition) {
      clearInterval(moveIntervalId);
    } else {
      position++;
      box.style.left = `${position}px`;
    }
  }, 1);
}
