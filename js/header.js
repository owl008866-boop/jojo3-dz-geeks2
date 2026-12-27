
const holder = document.getElementById("header");
const root = holder.dataset.root;      
const active = holder.dataset.active;  

const links = [
  { id: "home", text: "Главная", href: root + "index.html" },
  { id: "heroes", text: "Герои", href: root + "pages/heroes.html" },
  { id: "stands", text: "Стенды", href: root + "pages/stands.html" },
  { id: "route", text: "Маршрут", href: root + "pages/route.html" },
  { id: "cards", text: "Карточки", href: root + "pages/cards.html" },
  { id: "enemies", text: "Враги", href: root + "pages/enemies.html" },
];

holder.innerHTML = `
  <header class="header">
    <a class="logo" href="${root}index.html">Stardust Crusaders</a>
    <nav class="nav">
      ${links.map(l => `<a href="${l.href}" class="${l.id === active ? "active" : ""}">${l.text}</a>`).join("")}
    </nav>
    <button type="button" id="theme-toggle" class="theme-toggle">Светлая тема</button>
  </header>`;
