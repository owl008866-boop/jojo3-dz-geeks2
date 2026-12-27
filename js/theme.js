// Ключ, под которым тема лежит в localStorage
const THEME_KEY = 'theme';

// 1. Читаем сохранённую тему. Если её нет, будет тёмная (как в дизайне сайта)
let theme = localStorage.getItem(THEME_KEY) || 'dark';

// 2. Сразу вешаем тему на <html>, чтобы страница не мигала
document.documentElement.dataset.theme = theme;

// 3. Когда HTML загрузился, подключаем кнопку
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('#theme-toggle');
  if (!button) return;

  const updateText = () => {
    button.textContent = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
  };
  updateText();

  button.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme); // 4. Запоминаем выбор
    updateText();
  });
});
