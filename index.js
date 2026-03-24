containerEl = document.querySelector(".container");
btnEl = document.querySelector(".btn");

let numberOfSquares;

function createGrid(numberOfSquares) {
  const perRow = Math.sqrt(numberOfSquares);
  for (let i = 0; i < numberOfSquares; i++) {
    const div = document.createElement("div");
    div.style.width = `calc(100%/${perRow})`;
    div.addEventListener("mouseenter", () => {
      div.classList.add("hover");
    });

    div.addEventListener("mouseleave", () => {
      setTimeout(() => {
        div.classList.remove("hover");
      }, 1000);
    });

    div.classList.add("container__item");
    containerEl.appendChild(div);
  }
}

btnEl.addEventListener("click", () => {
  numberOfSquares = prompt("enter number of squares per row");
  containerEl.innerHTML = "";
  if (numberOfSquares > 100) numberOfSquares = 100;
  numberOfSquares *= numberOfSquares;
  createGrid(numberOfSquares);
});
