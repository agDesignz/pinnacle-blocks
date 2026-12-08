class Menu {
  constructor() {
    this.menu = document.querySelector(".menu");
    this.content = document.querySelector(".menu__content");
    this.toggleBtn = document.querySelector(".menu__toggle");
    this.events();
  }

  events() {
    this.menu.addEventListener("click", (e) => {
      e.target.closest(".menu__toggle") &&
        this.content.classList.toggle("menu__content--show");
    });
  }
}

new Menu();
