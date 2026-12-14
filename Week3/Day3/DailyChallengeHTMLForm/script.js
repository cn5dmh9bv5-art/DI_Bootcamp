// ==========================================================
// Week 3 - Day 3 - Daily challenge : HTML Form
// ==========================================================
// On submit, retrieve the inputs and append them to the DOM as a JSON string.
// Output example: {"name":"John","lastname":"Doe"}

const form = document.getElementById("userForm");
const output = document.getElementById("output");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = {
    name: document.getElementById("name").value.trim(),
    lastname: document.getElementById("lastname").value.trim(),
  };

  output.textContent = JSON.stringify(data);
});
