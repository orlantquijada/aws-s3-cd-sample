const menu = document.querySelector(".menu-button");
const nav = document.querySelector(".nav-links");
if (menu && nav) {
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.querySelector(".menu-icon").toggleAttribute("hidden", open);
    menu.querySelector(".close-icon").toggleAttribute("hidden", !open);
    menu.querySelector(".sr-only").textContent = open
      ? "Close menu"
      : "Open menu";
  };
  menu.addEventListener("click", () =>
    setMenu(!nav.classList.contains("is-open")),
  );
  nav
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
}
