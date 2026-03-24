containerEl = document.querySelector(".container");
btnEl = document.querySelector(".btn");

let numberOfSquares;

function createGrid(numberOfSquares) {
  const perRow = Math.sqrt(numberOfSquares);
  for (let i = 0; i < numberOfSquares; i++) {
    const div = document.createElement("div");
    div.style.width = `calc(100%/${perRow})`;

    div.addEventListener("mouseenter", () => {
      if (!div.dataset.color) {
        const r = Math.floor(Math.random() * 255);
        const g = Math.floor(Math.random() * 255);
        const b = Math.floor(Math.random() * 255);
        div.dataset.color = `rgb(${r}, ${g}, ${b})`;
        div.style.backgroundColor = div.dataset.color;
      }

      let opacity = Number(div.dataset.opacity) || 0;

      if (opacity < 1) {
        opacity += 0.1;
        div.dataset.opacity = opacity;
        div.style.opacity = opacity;
      }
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
