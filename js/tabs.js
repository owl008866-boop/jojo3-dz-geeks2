// Tab Slider: вкладки + кнопки «Назад / Вперёд»
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");
const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");
const counter = document.querySelector("#counter");

let current = 0;

function showTab(index) {
  // зацикливаем: после последней вкладки идёт первая
  current = (index + tabButtons.length) % tabButtons.length;

  tabButtons.forEach((btn, i) => {
    btn.classList.toggle("active", i === current);
    btn.setAttribute("aria-selected", i === current);
  });

  tabPanels.forEach((panel, i) => {
    panel.classList.toggle("active", i === current);
  });

  counter.textContent = `${current + 1} / ${tabButtons.length}`;
}

tabButtons.forEach((btn, i) => {
  btn.addEventListener("click", () => showTab(i));
});

prevBtn.addEventListener("click", () => showTab(current - 1));
nextBtn.addEventListener("click", () => showTab(current + 1));

showTab(0);
