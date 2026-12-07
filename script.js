
const button = document.getElementById("toggleButton");
const tip = document.getElementById("tip");

button.addEventListener("click", () => {
    tip.classList.toggle("hidden");
});
