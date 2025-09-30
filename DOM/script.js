const heading = document.getElementById("heading");
const btn = document.getElementById("click");

btn.addEventListener("click", () => {
    heading.textContent = "You clicked the button!";
});