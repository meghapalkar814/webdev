const colors = ["#e74c3c", "#3498db", "#2ecc71", "#f39c12", "#9b59b6"];
const btn = document.getElementById("colorBtn");

btn.addEventListener("click", () => {
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  btn.style.backgroundColor = randomColor;
});