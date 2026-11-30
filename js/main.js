// Mobile menu toggle
const toggle = document.querySelector(".nav__toggle");
const nav = document.querySelector(".nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav--open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Current year in the footer
const year = document.querySelector("[data-year]");
if (year) {
  year.textContent = new Date().getFullYear();
}
