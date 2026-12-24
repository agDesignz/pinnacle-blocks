const benefitsList = document.querySelector(".benefits__list");

benefitsList.addEventListener("click", (e) => {
  !e.target.closest("div.show") &&
    benefitsList.querySelector(".show")?.classList.remove("show");
  e.target.closest("div.benefit-item").classList.toggle("show");
});
