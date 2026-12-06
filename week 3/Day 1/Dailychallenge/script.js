

const planets = [
  { name: "Mercury", color: "#9e9e9e", moons: 0 },
  { name: "Venus", color: "#e6b85c", moons: 0 },
  { name: "Earth", color: "#2b7de9", moons: 1 },
  { name: "Mars", color: "#d94e28", moons: 2 },
  { name: "Jupiter", color: "#c88a5b", moons: 4 }, 
  { name: "Saturn", color: "#e2c77c", moons: 3 },  
  { name: "Uranus", color: "#6ec6d8", moons: 2 },  
  { name: "Neptune", color: "#3b5bdb", moons: 2 }, 
];


const style = document.createElement("style");
style.textContent = `
  .listPlanets {
    display: flex;
    flex-wrap: wrap;
    gap: 50px;
    padding: 30px;
  }
  .planet {
    color: white;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;
document.head.appendChild(style);

const section = document.querySelector(".listPlanets");


for (const planet of planets) {
  const planetDiv = document.createElement("div");
  const colorClass = `planet-${planet.name.toLowerCase()}`;

  
  style.textContent += `\n  .${colorClass} { background-color: ${planet.color}; }`;

  planetDiv.classList.add("planet", colorClass);
  planetDiv.textContent = planet.name;

 
  for (let i = 0; i < planet.moons; i++) {
    const moonDiv = document.createElement("div");
    moonDiv.classList.add("moon");

    
    const angle = (2 * Math.PI * i) / planet.moons;
    const radius = 70;
    const centerOffset = 50 - 15; 

    moonDiv.style.left = `${centerOffset + Math.cos(angle) * radius}px`;
    moonDiv.style.top = `${centerOffset + Math.sin(angle) * radius}px`;

    planetDiv.appendChild(moonDiv);
  }

  section.appendChild(planetDiv);
}