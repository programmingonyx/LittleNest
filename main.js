const links = document.querySelectorAll(".filter-link");
const cards = document.querySelectorAll(".featured");

links.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const category = link.getAttribute("data-category");

    cards.forEach(card => {
      card.style.display = 
        category === "all" || card.classList.contains(category)
          ? "grid"
          : "none";
    });
  });
});