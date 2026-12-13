// ==========================================================
// Week 2 - Day 4 - Mini Project - Coloring Game
// ==========================================================

const colors = [
  "red", "orange", "yellow",
  "lime", "green", "cyan",
  "blue", "navy", "purple",
  "magenta", "pink", "brown",
  "gray", "black", "white",
];

const ROWS = 30;
const COLUMNS = 40;

const palette = document.getElementById("palette");
const canvas = document.getElementById("canvas");
const currentColorSwatch = document.getElementById("currentColor");
const clearButton = document.getElementById("clear");

let selectedColor = "black";
let isDrawing = false; // true while the mouse button is held down

// ---------- Build the grid of colors ----------
for (const color of colors) {
  const colorDiv = document.createElement("div");
  colorDiv.classList.add("color");
  colorDiv.style.backgroundColor = color;
  colorDiv.dataset.color = color;

  // The user chooses a color by clicking on it
  colorDiv.addEventListener("click", function () {
    selectColor(colorDiv);
  });

  palette.appendChild(colorDiv);
}

function selectColor(colorDiv) {
  document.querySelectorAll(".color").forEach((div) => div.classList.remove("selected"));
  colorDiv.classList.add("selected");
  selectedColor = colorDiv.dataset.color;
  currentColorSwatch.style.backgroundColor = selectedColor;
}

// Select black by default
selectColor(document.querySelector('.color[data-color="black"]'));

// ---------- Build the grid of blank squares ----------
for (let i = 0; i < ROWS * COLUMNS; i++) {
  const square = document.createElement("div");
  square.classList.add("square");

  // Start drawing when the mouse button is pressed on a square
  square.addEventListener("mousedown", function (event) {
    event.preventDefault(); // prevent native drag behaviour
    isDrawing = true;
    square.style.backgroundColor = selectedColor;
  });

  // Keep drawing while the mouse moves over the squares with the button held
  square.addEventListener("mouseover", function () {
    if (isDrawing) {
      square.style.backgroundColor = selectedColor;
    }
  });

  canvas.appendChild(square);
}

// Stop drawing when the mouse button is released anywhere on the page
document.addEventListener("mouseup", function () {
  isDrawing = false;
});

// ---------- Clear the drawing ----------
clearButton.addEventListener("click", function () {
  document.querySelectorAll(".square").forEach((square) => {
    square.style.backgroundColor = "white";
  });
});
