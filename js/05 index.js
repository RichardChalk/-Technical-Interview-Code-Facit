document.getElementById("showBtn").addEventListener("click", () => {
  const name = document.getElementById("nameInput").value;
  document.getElementById("output").textContent = "Hej " + name + "!";
});
