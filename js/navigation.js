const currentPage = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll(".topnav a");

navLinks.forEach((link) => {
  if (link.getAttribute("href")?.split("/").pop() === currentPage) {
    link.classList.add("active");
  }
});

const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;
const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.getElementById("primary-navigation");

if (localStorage.getItem("pylearn-theme") === "dark") {
  root.dataset.theme = "dark";
}

function updateThemeToggle() {
  const isDark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    `Switch to ${isDark ? "light" : "dark"} theme`
  );
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
  themeToggle.querySelector(".theme-label").textContent = isDark ? "Light" : "Dark";
}

updateThemeToggle();

themeToggle.addEventListener("click", () => {
  const isDark = root.dataset.theme !== "dark";
  root.dataset.theme = isDark ? "dark" : "light";
  localStorage.setItem("pylearn-theme", isDark ? "dark" : "light");
  updateThemeToggle();
});

if (menuToggle && primaryNavigation) {
  function closeMenu() {
    primaryNavigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    primaryNavigation.classList.toggle("is-open", !isOpen);
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}
