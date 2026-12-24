const benefitsList = document.querySelector(".benefits__list");

benefitsList.addEventListener("click", (e) => {
  !e.target.closest("li.show") &&
    benefitsList.querySelector(".show")?.classList.remove("show");
  e.target.closest("li.benefit-item").classList.toggle("show");
});
