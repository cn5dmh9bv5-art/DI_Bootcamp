// ==========================================================
// Week 3 - Day 4 - Mini-Project - Robo-Friends Search
// ==========================================================

const robots = [
  { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz", image: "https://robohash.org/1?200x200" },
  { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv", image: "https://robohash.org/2?200x200" },
  { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net", image: "https://robohash.org/3?200x200" },
  { id: 4, name: "Patricia Lebsack", username: "Karianne", email: "Julianne.OConner@kory.org", image: "https://robohash.org/4?200x200" },
  { id: 5, name: "Chelsey Dietrich", username: "Kamren", email: "Lucio_Hettinger@annie.ca", image: "https://robohash.org/5?200x200" },
  { id: 6, name: "Mrs. Dennis Schulist", username: "Leopoldo_Corkery", email: "Karley_Dach@jasper.info", image: "https://robohash.org/6?200x200" },
  { id: 7, name: "Kurtis Weissnat", username: "Elwyn.Skiles", email: "Telly.Hoeger@billy.biz", image: "https://robohash.org/7?200x200" },
  { id: 8, name: "Nicholas Runolfsdottir V", username: "Maxime_Nienow", email: "Sherwood@rosamond.me", image: "https://robohash.org/8?200x200" },
  { id: 9, name: "Glenna Reichert", username: "Delphine", email: "Chaim_McDermott@dana.io", image: "https://robohash.org/9?200x200" },
  { id: 10, name: "Clementina DuBuque", username: "Moriah.Stanton", email: "Rey.Padberg@karina.biz", image: "https://robohash.org/10?200x200" },
];

const robotList = document.getElementById("robotList");
const searchBox = document.getElementById("searchBox");
const noResult = document.getElementById("noResult");

// Create one card from a robot object (object destructuring)
const createCard = ({ name, email, image }) => {
  const card = document.createElement("div");
  card.classList.add("card");

  const img = document.createElement("img");
  img.src = image;
  img.alt = name;

  const title = document.createElement("h2");
  title.textContent = name;

  const mail = document.createElement("p");
  mail.textContent = email;

  card.append(img, title, mail);
  return card;
};

// Display a list of robots in the DOM
const displayRobots = (robotsToDisplay) => {
  robotList.innerHTML = "";
  robotsToDisplay.forEach((robot) => robotList.appendChild(createCard(robot)));
  noResult.hidden = robotsToDisplay.length > 0;
};

// Filter the robots whose name contains the search text
const filterRobots = (searchText) => {
  const text = searchText.trim().toLowerCase();
  return robots.filter(({ name }) => name.toLowerCase().includes(text));
};

searchBox.addEventListener("input", (event) => {
  displayRobots(filterRobots(event.target.value));
});

// Display all the robots when the page loads
displayRobots(robots);
