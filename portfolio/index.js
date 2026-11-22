const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const projectCards = document.querySelectorAll(".project-card");

function filterProjects() {
  const query = searchInput.value.trim().toLowerCase();

  projectCards.forEach((card) => {
    const keywords = card.dataset.keywords.toLowerCase();
    const matches = keywords.includes(query) || query === "";
    card.classList.toggle("hidden", !matches);
  });
}

searchInput.addEventListener("input", filterProjects);
searchBtn.addEventListener("click", filterProjects);

