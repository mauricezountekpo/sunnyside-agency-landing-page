const burger = document.querySelector(".top-bar__burger");
const menuPanel = document.querySelector(".menu-panel");
const menuLinks = document.querySelectorAll(
  ".menu-panel__link, .menu-panel__contact",
);

burger.addEventListener("click", () => {
  burger.classList.toggle("top-bar__burger--open");
  menuPanel.classList.toggle("menu-panel--open");
});

menuLinks.forEach((menuLink) => {
  menuLink.addEventListener("click", () => {
    burger.classList.remove("top-bar__burger--open");
    menuPanel.classList.remove("menu-panel--open");
  });
});
