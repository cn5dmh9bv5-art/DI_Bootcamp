// ==========================================================
// Week 2 - Day 2 - Exercises XP - DOM exercises (5, 6, 7)
// ==========================================================


// ----------------------------------------------------------
// Exercise 5 : Users
// ----------------------------------------------------------
// Retrieve the div and console.log it
const container = document.getElementById("container");
console.log(container);

const lists = document.querySelectorAll(".list");

// Change the name "Pete" to "Richard"
lists[0].children[1].textContent = "Richard";

// Delete the second <li> of the second <ul>
lists[1].children[1].remove();

// Change the name of the first <li> of each <ul> to your name
for (const list of lists) {
  list.firstElementChild.textContent = "Alon";
}

// Add a class called student_list to both of the <ul>'s
for (const list of lists) {
  list.classList.add("student_list");
}

// Add the classes university and attendance to the first <ul>
lists[0].classList.add("university", "attendance");

// Add a "light blue" background color and some padding to the <div>
container.style.backgroundColor = "lightblue";
container.style.padding = "10px";

// Do not display the <li> that contains the text node "Dan"
for (const li of document.querySelectorAll(".list li")) {
  if (li.textContent === "Dan") {
    li.style.display = "none";
  }
}

// Add a border to the <li> that contains the text node "Richard"
for (const li of document.querySelectorAll(".list li")) {
  if (li.textContent === "Richard") {
    li.style.border = "1px solid black";
  }
}

// Change the font size of the whole body
document.body.style.fontSize = "18px";

// Bonus: if the background color of the div is "light blue",
// alert "Hello x and y" (x and y are the users of the first list)
if (container.style.backgroundColor === "lightblue") {
  const users = lists[0].querySelectorAll("li");
  alert(`Hello ${users[0].textContent} and ${users[1].textContent}`);
}


// ----------------------------------------------------------
// Exercise 6 : Change the navbar
// ----------------------------------------------------------
const navBar = document.getElementById("navBar");
navBar.setAttribute("id", "socialNetworkNavigation");

const navList = navBar.querySelector("ul");
const newLi = document.createElement("li");
const logoutText = document.createTextNode("Logout");
newLi.appendChild(logoutText);
navList.appendChild(newLi);

const firstLi = navList.firstElementChild;
const lastLi = navList.lastElementChild;
console.log(firstLi.textContent); // "Profile"
console.log(lastLi.textContent);  // "Logout"


// ----------------------------------------------------------
// Exercise 7 : My Book List
// ----------------------------------------------------------
const allBooks = [
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    image: "https://covers.openlibrary.org/b/isbn/9780062315007-M.jpg",
    alreadyRead: true,
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-M.jpg",
    alreadyRead: false,
  },
];

const section = document.querySelector(".listBooks");

for (const book of allBooks) {
  const bookDiv = document.createElement("div");

  const bookDetails = document.createElement("p");
  bookDetails.textContent = `${book.title} written by ${book.author}`;
  if (book.alreadyRead) {
    bookDetails.style.color = "red";
  }

  const bookImage = document.createElement("img");
  bookImage.src = book.image;
  bookImage.alt = book.title;
  bookImage.style.width = "100px";

  bookDiv.appendChild(bookDetails);
  bookDiv.appendChild(bookImage);
  section.appendChild(bookDiv);
}
