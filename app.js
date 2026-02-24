const pros = [
  {
    name: 'Шерзод Ибрагимов',
    category: 'Сантехника',
    city: 'Ташкент',
    rating: 4.9,
    price: 'от 180 000 сум',
    languages: ['Русский', 'Oʻzbekcha'],
    description: 'Установка смесителей, устранение протечек, монтаж бойлеров.'
  },
  {
    name: 'Муниса Камолова',
    category: 'Уборка',
    city: 'Самарканд',
    rating: 4.8,
    price: 'от 150 000 сум',
    languages: ['Русский'],
    description: 'Генеральная уборка квартир и офисов. Эко-средства по запросу.'
  },
  {
    name: 'Жасур Норбоев',
    category: 'Электрика',
    city: 'Бухара',
    rating: 4.7,
    price: 'от 220 000 сум',
    languages: ['Oʻzbekcha'],
    description: 'Монтаж проводки, замена автоматов, диагностика щитков.'
  },
  {
    name: 'Дилфуза Рахимова',
    category: 'Репетиторство',
    city: 'Наманган',
    rating: 5.0,
    price: 'от 120 000 сум/час',
    languages: ['Русский', 'English'],
    description: 'Английский для школьников и взрослых, подготовка к IELTS.'
  }
];

const categoryFilter = document.querySelector('#categoryFilter');
const cityFilter = document.querySelector('#cityFilter');
const keywordFilter = document.querySelector('#keywordFilter');
const prosList = document.querySelector('#prosList');
const emptyState = document.querySelector('#emptyState');
const template = document.querySelector('#proCardTemplate');
const dialog = document.querySelector('#requestDialog');
const form = document.querySelector('#requestForm');

const unique = (items) => [...new Set(items)].sort((a, b) => a.localeCompare(b, 'ru'));

function initFilters() {
  unique(pros.map((p) => p.category)).forEach((category) => {
    categoryFilter.insertAdjacentHTML('beforeend', `<option value="${category}">${category}</option>`);
  });

  unique(pros.map((p) => p.city)).forEach((city) => {
    cityFilter.insertAdjacentHTML('beforeend', `<option value="${city}">${city}</option>`);
  });
}

function render() {
  const category = categoryFilter.value;
  const city = cityFilter.value;
  const keyword = keywordFilter.value.trim().toLowerCase();

  const filtered = pros.filter((pro) => {
    const matchesCategory = category === 'all' || pro.category === category;
    const matchesCity = city === 'all' || pro.city === city;
    const haystack = `${pro.name} ${pro.category} ${pro.description}`.toLowerCase();
    const matchesKeyword = !keyword || haystack.includes(keyword);

    return matchesCategory && matchesCity && matchesKeyword;
  });

  prosList.innerHTML = '';

  filtered.forEach((pro) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.querySelector('.pro-name').textContent = pro.name;
    card.querySelector('.pro-rating').textContent = `★ ${pro.rating}`;
    card.querySelector('.pro-meta').textContent = `${pro.category} · ${pro.city} · ${pro.price}`;
    card.querySelector('.pro-desc').textContent = pro.description;

    const chips = card.querySelector('.chips');
    pro.languages.forEach((lang) => {
      chips.insertAdjacentHTML('beforeend', `<span>${lang}</span>`);
    });

    prosList.append(card);
  });

  emptyState.classList.toggle('hidden', filtered.length > 0);
}

function handleCreateRequest(event) {
  event.preventDefault();

  const payload = Object.fromEntries(new FormData(form).entries());
  const existing = JSON.parse(localStorage.getItem('ustatop.requests') || '[]');
  existing.push({ ...payload, createdAt: new Date().toISOString() });
  localStorage.setItem('ustatop.requests', JSON.stringify(existing));

  form.reset();
  dialog.close();
  alert('Заявка сохранена! Скоро исполнители начнут откликаться.');
}

['#openRequest', '#openRequestTop'].forEach((selector) => {
  document.querySelector(selector).addEventListener('click', () => dialog.showModal());
});

document.querySelector('#closeDialog').addEventListener('click', () => dialog.close());
form.addEventListener('submit', handleCreateRequest);
[categoryFilter, cityFilter, keywordFilter].forEach((el) => el.addEventListener('input', render));

initFilters();
render();
