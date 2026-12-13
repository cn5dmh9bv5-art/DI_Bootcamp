// ==========================================================
// Week 2 - Day 3 - Exercises XP
// ==========================================================


// ----------------------------------------------------------
// Exercise 1 : Change the article
// ----------------------------------------------------------
// Retrieve the h1 using a DOM property and console.log it
const article = document.querySelector("article");
const h1 = article.firstElementChild;
console.log(h1);

// Remove the last paragraph in the <article> tag
article.lastElementChild.remove();

// Change the background color of the h2 to red when it's clicked on
const h2 = document.querySelector("article h2");
h2.addEventListener("click", function () {
  h2.style.backgroundColor = "red";
});

// Hide the h3 when it's clicked on
const h3 = document.querySelector("article h3");
h3.addEventListener("click", function () {
  h3.style.display = "none";
});

// Button that makes the text of all the paragraphs bold
const boldButton = document.getElementById("boldButton");
boldButton.addEventListener("click", function () {
  const paragraphs = document.querySelectorAll("article p");
  for (const paragraph of paragraphs) {
    paragraph.style.fontWeight = "bold";
  }
});

// Bonus: on hover of the h1, random font size between 0 and 100px
h1.addEventListener("mouseover", function () {
  const randomSize = Math.floor(Math.random() * 101);
  h1.style.fontSize = `${randomSize}px`;
});

// Bonus: on hover of the 2nd paragraph, fade out
const secondParagraph = document.querySelectorAll("article p")[1];
secondParagraph.addEventListener("mouseover", function () {
  secondParagraph.classList.add("fade-out");
});


// ----------------------------------------------------------
// Exercise 2 : Work with forms
// ----------------------------------------------------------
// Retrieve the form and console.log it
const userForm = document.getElementById("userForm");
console.log(userForm);

// Retrieve the inputs by their id and console.log them
const firstNameInput = document.getElementById("fname");
const lastNameInput = document.getElementById("lname");
console.log(firstNameInput, lastNameInput);

// Retrieve the inputs by their name attribute and console.log them
const firstNameByName = document.getElementsByName("firstname")[0];
const lastNameByName = document.getElementsByName("lastname")[0];
console.log(firstNameByName, lastNameByName);

// On submit: add an li per input value to <ul class="usersAnswer">
userForm.addEventListener("submit", function (event) {
  // preventDefault() stops the browser from reloading the page
  // (the default behaviour of a form submit), so we keep our data.
  event.preventDefault();

  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();

  if (firstName === "" || lastName === "") {
    alert("Please fill in both fields.");
    return;
  }

  const usersAnswer = document.querySelector(".usersAnswer");
  usersAnswer.innerHTML = "";
  for (const value of [firstName, lastName]) {
    const li = document.createElement("li");
    li.textContent = value;
    usersAnswer.appendChild(li);
  }
});


// ----------------------------------------------------------
// Exercise 3 : Transform the sentence
// ----------------------------------------------------------
let allBoldItems;

function getBoldItems() {
  allBoldItems = document.querySelectorAll("#sentence strong");
}

function highlight() {
  for (const item of allBoldItems) {
    item.style.color = "blue";
  }
}

function returnItemsToDefault() {
  for (const item of allBoldItems) {
    item.style.color = "black";
  }
}

getBoldItems();
const sentence = document.getElementById("sentence");
sentence.addEventListener("mouseover", highlight);
sentence.addEventListener("mouseout", returnItemsToDefault);


// ----------------------------------------------------------
// Exercise 4 : Volume of a sphere
// V = 4/3 * PI * r^3
// ----------------------------------------------------------
const sphereForm = document.getElementById("MyForm");
sphereForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const radius = parseFloat(document.getElementById("radius").value);
  const volumeInput = document.getElementById("volume");

  if (isNaN(radius) || radius < 0) {
    volumeInput.value = "Please enter a valid radius";
    return;
  }

  const volume = (4 / 3) * Math.PI * Math.pow(radius, 3);
  volumeInput.value = volume.toFixed(4);
});
