// Simulated project data
const projects = [
  { title: "To-Do App", description: "A simple task manager using JavaScript." },
  { title: "Weather App", description: "Fetches live weather data using API." },
  { title: "Portfolio Site", description: "Personal website to showcase skills." },
  { title: "Blog Platform", description: "Mini blog with post creation & comments." }
];

// Dynamically display projects
window.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("project-list");
  projects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p>`;
    container.appendChild(card);
  });
});

// Basic contact form alert
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Message sent! (simulated)");
});
