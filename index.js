containerEl = document.querySelector(".container");

for (let i = 0; i < 256; i++) {
  const div = document.createElement("div");
  div.classList.add("container__item")
  containerEl.appendChild(div);
}