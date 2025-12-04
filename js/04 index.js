document.getElementById("changeBtn").addEventListener("click", () => {
  const box = document.getElementById("box");

  // Slumpa en färg
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);

  box.style.backgroundColor = randomColor;
});
