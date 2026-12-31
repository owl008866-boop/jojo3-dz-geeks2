
document.addEventListener('DOMContentLoaded', () => {

  if (document.querySelector('#request-form')) return;

  const TITLE = 'Оставьте заявку';
  const TEXT = 'Заполните поля, и мы свяжемся с вами.';
  const ACCENT = '#2563eb';
  const DELAY = 5000;

  document.head.insertAdjacentHTML('beforeend', `
    <style>
      .modal { position: fixed; inset: 0; z-index: 1000; display: none;
        align-items: center; justify-content: center; padding: 16px;
        background: rgba(0, 0, 0, .6); }
      .modal.is-open { display: flex; }
      .modal__window { position: relative; box-sizing: border-box; width: 100%;
        max-width: 400px; max-height: 90vh; overflow-y: auto; padding: 32px;
        border-radius: 12px; background: #fff; color: #1f2937; }
      .modal__window input, .modal__send { box-sizing: border-box; width: 100%;
        margin-top: 12px; padding: 12px; border: 1px solid #ccc;
        border-radius: 8px; font: inherit; }
      .modal__send { border-color: ${ACCENT}; background: ${ACCENT}; color: #fff; cursor: pointer; }
      .modal__close { position: absolute; top: 8px; right: 12px; border: 0;
        background: none; color: inherit; font-size: 28px; cursor: pointer; }
    </style>`);

  document.body.insertAdjacentHTML('beforeend', `
    <div class="modal">
      <div class="modal__window" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button type="button" class="modal__close" aria-label="Закрыть">&times;</button>
        <h2 id="modal-title">${TITLE}</h2>
        <p>${TEXT}</p>
        <input type="text" placeholder="Ваше имя">
        <input type="tel" placeholder="Ваш телефон">
        <button type="button" class="modal__send">Отправить</button>
        <p class="modal__status" aria-live="polite"></p>
      </div>
    </div>`);

  const modal = document.querySelector('.modal');
  const closeButton = modal.querySelector('.modal__close');

  const openModal = () => {
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden'; 
    closeButton.focus();
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  const [nameInput, phoneInput] = modal.querySelectorAll('input');
  const sendButton = modal.querySelector('.modal__send');
  const status = modal.querySelector('.modal__status');

  sendButton.addEventListener('click', async () => {
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    if (name.length < 2 || !/^\+?\d{9,12}$/.test(phone.replace(/[\s()-]/g, ''))) {
      status.textContent = 'Введите имя и корректный номер телефона.';
      return;
    }
    sendButton.disabled = true;
    try {
      await sendTelegram(`Заявка с сайта\nИмя: ${name}\nТелефон: ${phone}`);
      status.textContent = 'Заявка отправлена.';
      nameInput.value = phoneInput.value = '';
    } catch (error) {
      console.error(error);
      status.textContent = 'Не отправилось. Попробуйте ещё раз.';
    }
    sendButton.disabled = false;
  });

  const timer = setTimeout(openModal, DELAY);

  document.querySelectorAll('[data-modal-open]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      clearTimeout(timer);
      openModal();
    });
  });


  closeButton.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
});
