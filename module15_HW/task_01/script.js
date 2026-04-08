const btn = document.querySelector(".js-btn");
const icon01 = document.querySelector(".icon-01");
const icon02 = document.querySelector(".icon-02");

btn.addEventListener("click", () => {
  icon01.classList.toggle("hidden");
  icon02.classList.toggle("hidden");
});
