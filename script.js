const players = [
  { name: "Léo-Mathis Morel", position: "Gardien", club: "FC des Étoiles" },
  { name: "Enziano Costa", position: "Défenseur", club: "Olympique des Brumes" },
  { name: "Maëlix Bernard", position: "Milieu", club: "Sporting des Falaises" },
  { name: "Théo-Raphaël Diallo", position: "Attaquant", club: "AS des Aurores" },
  { name: "Noalentin Laurent", position: "Milieu", club: "Union des Vents" },
  { name: "Lucasandre Petit", position: "Défenseur", club: "Racing des Nuages" },
  { name: "Yanisandro Mbala", position: "Attaquant", club: "Club des Comètes" },
  { name: "Hugoël Martin", position: "Gardien", club: "Étoile du Rivage" },
  { name: "Rayan-Simon Dubois", position: "Défenseur", club: "FC des Étoiles" },
  { name: "Amandin Roche", position: "Milieu", club: "Olympique des Brumes" },
  { name: "Eliott-Naël Fontaine", position: "Attaquant", club: "Sporting des Falaises" },
  { name: "Sami-Auguste Colin", position: "Gardien", club: "AS des Aurores" },
  { name: "Théovan Leroy", position: "Défenseur", club: "Union des Vents" },
  { name: "Marius-Jules Garnier", position: "Milieu", club: "Racing des Nuages" },
  { name: "Kilian-Noé Meyer", position: "Attaquant", club: "Club des Comètes" },
  { name: "Bastien-Alexis Caron", position: "Milieu", club: "Étoile du Rivage" }
];

const grid = document.querySelector("#players-grid");

function initials(name) {
  return name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpper";
}

function render(filter = "Tous") {
  const filtered = filter === "Tous" ? players : players.filter(player => player.position === filter);
  grid.innerHTML = filtered.map((player, index) => `
    <article class="player-card">
      <div class="player-visual">
        <div class="player-avatar">${initials(player.name)}</div>
        <span class="player-number">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="player-info">
        <h3>${player.name}</h3>
        <div class="player-meta"><span>${player.position}</span><span>${player.club}</span></div>
      </div>
    </article>
  `).join("");
}

render();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    render(button.dataset.filter);
  });
});

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}));
