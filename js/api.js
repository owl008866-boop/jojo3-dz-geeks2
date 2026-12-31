const API_URL = 'https://api.tenrai.org/v1/anime/20899/characters';
const apiGrid = document.querySelector('#api-cards');
const apiStatus = document.querySelector('#api-status');

function createCard({ character, role }) {
  const card = document.createElement('article');
  card.className = 'jj-card';
  card.style.setProperty('--c', role === 'Main' ? '#6c3fd1' : '#e0368a');

  // API отдаёт имя в виде "Фамилия, Имя"
  const name = character.name.split(', ').reverse().join(' ');

  const img = document.createElement('img');
  img.src = character.images?.jpg?.image_url ?? '';
  img.alt = name;
  img.loading = 'lazy';
  img.onerror = () => img.remove();

  const title = document.createElement('h3');
  title.textContent = name;

  const text = document.createElement('p');
  text.textContent = role === 'Main' ? 'Главный персонаж' : 'Второстепенный персонаж';

  card.append(img, title, text);
  return card;
}

async function getCharacters() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`Ошибка ${response.status}`);
    const { data } = await response.json();

    // сначала главные герои, всего 12 карточек
    const list = [...data]
      .sort((a, b) => (b.role === 'Main') - (a.role === 'Main'))
      .slice(0, 12);

    apiGrid.append(...list.map(createCard));
    apiStatus.textContent = list.length ? '' : 'Персонажи не найдены.';
  } catch (error) {
    console.error(error);
    apiStatus.textContent = 'Не удалось загрузить персонажей. Обновите страницу.';
  }
}

getCharacters();
