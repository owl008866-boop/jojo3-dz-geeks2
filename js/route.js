const form = document.querySelector('#request-form');
const successBox = document.querySelector('#form-success');

const fields = [...form.elements].filter((el) => el.name);


const pad = (n) => String(n).padStart(2, '0');
const now = new Date();
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
form.elements.date.min = today;

const rules = {
  name: (value) => {
    if (!value) return 'Введите ваше имя';
    if (value.length <= 1) return 'В имени должно быть больше одного символа';
    return '';
  },
  phone: (value) => {
    if (!value) return 'Введите номер телефона';
    const digits = value.replace(/[\s()-]/g, '');
    if (!/^\+?\d{9,12}$/.test(digits)) return 'Некорректный номер телефона';
    return '';
  },
  stand: (value) => {
    if (!value) return 'Выберите Стенд';
    return '';
  },
  date: (value) => {
    if (!value) return 'Выберите дату отправления';
    if (value < today) return 'Дата не может быть в прошлом';
    return '';
  },
  comment: (value) => {
    if (value.length > 300) return 'Не больше 300 символов';
    return '';
  },
  agree: (value) => {
    if (!value) return 'Нужно согласие на обработку данных';
    return '';
  },
};

const getErrorBox = (field) => {
  return field.closest('.field').querySelector('.field-error');
};

const setError = (field, message) => {
  const box = getErrorBox(field);
  if (!box) return;
  box.textContent = message;
  box.style.display = message ? 'block' : 'none';
  field.classList.toggle('invalid', Boolean(message));
};

const validateField = (field) => {
  const rule = rules[field.name];
  if (!rule) return true;

  const value = field.type === 'checkbox'
    ? (field.checked ? 'on' : '')
    : field.value.trim();

  const message = rule(value);
  setError(field, message);
  return message === '';
};

fields.forEach((field) => {
  field.addEventListener('input', () => setError(field, ''));
  field.addEventListener('change', () => setError(field, ''));
});

const submitButton = form.querySelector('[type=submit]');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  successBox.style.display = 'none';

  const results = fields.map(validateField);
  if (results.includes(false)) return;

  const formValues = Object.fromEntries(new FormData(form).entries());
  const stand = form.elements.stand.selectedOptions[0].text;
  const text = [
    'Заявка на путешествие',
    `Имя: ${formValues.name}`,
    `Телефон: ${formValues.phone}`,
    `Стенд: ${stand}`,
    `Дата: ${formValues.date}`,
    `Комментарий: ${formValues.comment || 'нет'}`,
  ].join('\n');

  submitButton.disabled = true;
  try {
    await sendTelegram(text);
    successBox.textContent =
      `Йо-йо, ${formValues.name}! Мы свяжемся с вами по номеру ${formValues.phone}.`;
    form.reset();
  } catch (error) {
    console.error(error);
    successBox.textContent = 'Заявка не отправилась. Попробуйте ещё раз.';
  }
  successBox.style.display = 'block';
  submitButton.disabled = false;
});
