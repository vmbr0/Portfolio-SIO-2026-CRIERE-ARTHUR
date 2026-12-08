const filterButtons = document.querySelectorAll("[data-filter]");
const projectItems = document.querySelectorAll("[data-type]");
const filterStatus = document.getElementById("filter-status");

filterButtons.forEach((button) =>
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    let shown = 0;
    projectItems.forEach((card) => {
      card.hidden = filter !== "Tous" && filter !== card.dataset.type;
      if (!card.hidden) shown++;
    });
    if (filterStatus) {
      filterStatus.textContent = shown + " projet" + (shown > 1 ? "s" : "") + " affiché" + (shown > 1 ? "s" : "");
    }
  }),
);
