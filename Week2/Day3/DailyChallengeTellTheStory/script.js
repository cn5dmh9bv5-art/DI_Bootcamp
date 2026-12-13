// ==========================================================
// Week 2 - Day 3 - Daily challenge: Tell the story (Mad Libs)
// ==========================================================

const form = document.getElementById("libform");
const storySpan = document.getElementById("story");
const shuffleButton = document.getElementById("shuffle-button");

let words = null;          // the values entered by the user
let currentStoryIndex = -1;

// Each template builds a story from the user's words
const storyTemplates = [
  (w) => `${w.person} found a ${w.adjective} ${w.noun} in ${w.place} and decided to ${w.verb} all day long.`,
  (w) => `In ${w.place}, nobody could ${w.verb} like ${w.person}, especially with a ${w.adjective} ${w.noun}.`,
  (w) => `One morning, ${w.person} woke up in ${w.place} next to a ${w.adjective} ${w.noun} that wanted to ${w.verb}.`,
  (w) => `The ${w.adjective} ${w.noun} of ${w.place} taught ${w.person} how to ${w.verb} in just one day.`,
];

function displayStory(index) {
  currentStoryIndex = index;
  storySpan.textContent = storyTemplates[index](words);
}

form.addEventListener("submit", function (event) {
  // Prevent the page from reloading on submit
  event.preventDefault();

  const values = {
    noun: document.getElementById("noun").value.trim(),
    adjective: document.getElementById("adjective").value.trim(),
    person: document.getElementById("person").value.trim(),
    verb: document.getElementById("verb").value.trim(),
    place: document.getElementById("place").value.trim(),
  };

  // Make sure the values are not empty
  for (const key in values) {
    if (values[key] === "") {
      storySpan.textContent = "Please fill in all the fields!";
      words = null;
      return;
    }
  }

  words = values;
  displayStory(0);
});

// Bonus: show a different random story with the same values
shuffleButton.addEventListener("click", function () {
  if (words === null) {
    storySpan.textContent = "Please fill in the form and click on 'Lib it!' first.";
    return;
  }

  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * storyTemplates.length);
  } while (newIndex === currentStoryIndex);

  displayStory(newIndex);
});
