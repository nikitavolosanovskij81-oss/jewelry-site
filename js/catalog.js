var grid = document.getElementById('catalog-grid');
var counter = document.getElementById('result-count');
var emptyState = document.getElementById('empty-state');
var searchInput = document.getElementById('search');
var resetButton = document.getElementById('reset-filters');
var buttons = document.querySelectorAll('[data-filter]');

// Текущие значения фильтров и поиска
var state = { category: 'all', metal: 'all', query: '' };

function render() {
  var q = state.query.trim().toLowerCase();
  var list = PRODUCTS.filter(function (p) {
    var okCategory = state.category === 'all' || p.category === state.category;
    var okMetal = state.metal === 'all' || p.metal === state.metal;
    var okQuery = q === '' || p.name.toLowerCase().indexOf(q) !== -1;
    return okCategory && okMetal && okQuery;
  });
  grid.innerHTML = list.map(cardHTML).join('');
  counter.textContent = 'Found: ' + list.length;
  emptyState.hidden = list.length > 0;
}

buttons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    var group = btn.dataset.filter;
    state[group] = btn.dataset.value;
    buttons.forEach(function (b) {
      if (b.dataset.filter === group) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
    });
    render();
  });
});

// Поиск срабатывает при каждом вводе символа
searchInput.addEventListener('input', function () {
  state.query = searchInput.value;
  render();
});

// Сброс: возвращаем всё к значениям по умолчанию
resetButton.addEventListener('click', function () {
  state = { category: 'all', metal: 'all', query: '' };
  searchInput.value = '';
  buttons.forEach(function (b) {
    b.setAttribute('aria-pressed', b.dataset.value === 'all' ? 'true' : 'false');
  });
  render();
});

render();