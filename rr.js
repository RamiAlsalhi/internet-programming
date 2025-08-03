const rect = document.getElementById("rectangle");
const moveBtn = document.getElementById("moveBtn");
const colors = ["red", "blue", "green", "orange"];
let pos = 0;

moveBtn.addEventListener("click", () => {
  // Clear all positions first
  rect.style.top = "";
  rect.style.bottom = "";
  rect.style.left = "";
  rect.style.right = "";

  pos = (pos + 1) % 4;
  rect.style.backgroundColor = colors[pos];

  if (pos === 0) {
    rect.style.left = "20px";
    rect.style.bottom = "20px";
  } else if (pos === 1) {
    rect.style.right = "20px";
    rect.style.bottom = "20px";
  } else if (pos === 2) {
    rect.style.right = "20px";
    rect.style.top = "20px";
  } else if (pos === 3) {
    rect.style.left = "20px";
    rect.style.top = "20px";
  }
}
);
