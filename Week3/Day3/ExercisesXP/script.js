// ==========================================================
// Week 3 - Day 3 - Exercises XP
// ==========================================================
// Exercise 1 (GET)  -> form-get.html
//   The data appears in the URL, in the query string:
//   form-get.html?name=Alon&message=Hello+world
//
// Exercise 2 (POST) -> form-post.html
//   The data does not appear in the URL. It is sent in the body of the
//   request: DevTools > Network > click on the request > Payload (Form Data).


// ----------------------------------------------------------
// Exercise 3 : JSON Mario
// ----------------------------------------------------------
const marioGame = {
  detail: "An amazing game!",
  characters: {
    mario: {
      description: "Small and jumpy. Likes princesses.",
      height: 10,
      weight: 3,
      speed: 12,
    },
    bowser: {
      description: "Big and green, Hates princesses.",
      height: 16,
      weight: 6,
      speed: 4,
    },
    princessPeach: {
      description: "Beautiful princess.",
      height: 12,
      weight: 2,
      speed: 2,
    },
  },
};

// Convert the JS object into a JSON string
const marioJSON = JSON.stringify(marioGame);
console.log(marioJSON);
// The nested objects are also converted: they become nested JSON objects
// inside the same string (keys are wrapped in double quotes).

// Convert and pretty print (indentation of 2 spaces)
const marioPrettyJSON = JSON.stringify(marioGame, null, 2);
console.log(marioPrettyJSON);

// Breakpoint: open the DevTools > Sources, the debugger statement below
// pauses the code so we can check the values of the JSON in the Scope panel.
debugger;
