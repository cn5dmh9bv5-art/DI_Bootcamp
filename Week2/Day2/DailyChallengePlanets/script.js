// ==========================================================
// Week 2 - Day 2 - Daily challenge: Planets
// ==========================================================
// An array of objects is used (instead of a simple array) because
// each planet also has a number of moons (Bonus).

const planets = [
  { name: "Mercury", moons: 0 },
  { name: "Venus", moons: 0 },
  { name: "Earth", moons: 1 },
  { name: "Mars", moons: 2 },
  { name: "Jupiter", moons: 4 },
  { name: "Saturn", moons: 5 },
  { name: "Uranus", moons: 3 },
  { name: "Neptune", moons: 2 },
];

const section = document.querySelector(".listPlanets");

for (const planet of planets) {
  // Create the planet
  const planetDiv = document.createElement("div");
  planetDiv.classList.add("planet", planet.name.toLowerCase());
  planetDiv.textContent = planet.name;

  // Bonus: create the moons, placed around the planet
  for (let i = 0; i < planet.moons; i++) {
    const moonDiv = document.createElement("div");
    moonDiv.classList.add("moon");

    const angle = (2 * Math.PI * i) / planet.moons;
    const radius = 75; // distance from the center of the planet
    moonDiv.style.left = `${50 + radius * Math.cos(angle)}px`;
    moonDiv.style.top = `${50 + radius * Math.sin(angle)}px`;

    planetDiv.appendChild(moonDiv);
  }

  section.appendChild(planetDiv);
}
