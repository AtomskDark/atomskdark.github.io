"use strict";
const filters = document.querySelectorAll("[data-filter]");
const leads = document.querySelectorAll("#queue li");
const count = document.querySelector("#queue-count");
filters.forEach(button => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  filters.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  let visible = 0;
  leads.forEach(lead => {
    lead.hidden = filter !== "all" && lead.dataset.kind !== filter;
    if (!lead.hidden) visible++;
  });
  count.textContent = "Showing " + visible + " illustrative lead" + (visible === 1 ? "" : "s");
}));
