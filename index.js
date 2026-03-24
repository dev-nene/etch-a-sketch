containerEl = document.querySelector(".container");

for (let i = 0; i < 256; i++) {
  const div = document.createElement("div");
  div.addEventListener("mouseenter", () => {
    div.classList.add("hover")
  })
  div.addEventListener("mouseleave", () => {
    setTimeout(() => {
      div.classList.remove("hover")
    }, 1000);
  })
  div.classList.add("container__item")
  containerEl.appendChild(div);
}

