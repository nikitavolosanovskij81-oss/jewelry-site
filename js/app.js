var CATEGORY_LABELS = { rings: 'Rings', earrings: 'Earrings', necklaces: 'Necklaces' };
var METAL_LABELS = { gold: 'Gold', silver: 'Silver' };
var FAV_KEY = 'forged-in-light-favourites';

/* ===== Избранное: хранится в localStorage как массив id ===== */
function getFavourites() {
  try {
    var raw = localStorage.getItem(FAV_KEY);
    var arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function saveFavourites(ids) {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(ids));
  } catch (e) {}
}

function isFavourite(id) {
  return getFavourites().indexOf(id) !== -1;
}

function toggleFavourite(id) {
  var ids = getFavourites();
  var i = ids.indexOf(id);
  if (i === -1) { ids.push(id); } else { ids.splice(i, 1); }
  saveFavourites(ids);
}

/* ===== Карточка товара ===== */
function cardHTML(p) {
  var fav = isFavourite(p.id);
  return '' +
'<article class="card" data-id="' + p.id + '">' +
      '<img src="' + p.image + '" alt="' + p.alt + '" width="400" height="500" loading="lazy">' +
      '<button class="fav-btn" type="button" data-id="' + p.id + '"' +
        ' aria-pressed="' + fav + '" aria-label="Add ' + p.name + ' to favourites">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">' +
          '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>' +
        '</svg>' +
      '</button>' +
      '<div class="card-body">' +
'<h3><button class="card-open" type="button">' + p.name + '</button></h3>' +
        '<p class="card-meta">' + CATEGORY_LABELS[p.category] + ' · ' + METAL_LABELS[p.metal] + '</p>' +
        '<p class="card-price">$' + p.price + '</p>' +
      '</div>' +
    '</article>';
}
/* ===== Клик по сердечку (один обработчик на всю страницу) ===== */
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.fav-btn');
  if (!btn) return;
  var id = Number(btn.dataset.id);
  toggleFavourite(id);

  // Обновляем все сердечки этого товара на странице
  var fav = isFavourite(id);
  document.querySelectorAll('.fav-btn[data-id="' + id + '"]').forEach(function (b) {
    b.setAttribute('aria-pressed', fav);
  });

  // Если страница хочет что-то обновить (например, список избранного), она определит эту функцию
  if (typeof onFavouritesChange === 'function') {
    onFavouritesChange();
  }
});

/* ===== Модальное окно с подробностями ===== */
var modalEl = null;
var lastFocused = null;

function buildModal() {
  modalEl = document.createElement('div');
  modalEl.className = 'modal';
  modalEl.hidden = true;
  modalEl.innerHTML = '' +
    '<div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
      '<button class="modal-close" type="button" aria-label="Close details">&times;</button>' +
      '<img class="modal-img" id="modal-img" src="" alt="" width="400" height="500">' +
      '<div class="modal-info">' +
        '<p class="eyebrow" id="modal-meta"></p>' +
        '<h2 id="modal-title"></h2>' +
        '<p class="card-price" id="modal-price"></p>' +
        '<p id="modal-desc"></p>' +
        '<a class="btn btn-primary" id="modal-order" href="checkout.html">Order</a>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modalEl);

  // Клик по фону или по крестику закрывает окно
  modalEl.addEventListener('click', function (e) {
    if (e.target === modalEl || e.target.closest('.modal-close')) {
      closeModal();
    }
  });
}

function openModal(id) {
  var product = PRODUCTS.filter(function (p) { return p.id === id; })[0];
  if (!product) return;
  if (!modalEl) buildModal();

  var img = document.getElementById('modal-img');
  img.src = product.image;
  img.alt = product.alt;
  document.getElementById('modal-meta').textContent =
    CATEGORY_LABELS[product.category] + ' · ' + METAL_LABELS[product.metal];
  document.getElementById('modal-title').textContent = product.name;
  document.getElementById('modal-price').textContent = '$' + product.price;
  document.getElementById('modal-desc').textContent = product.description;
  document.getElementById('modal-order').href = 'checkout.html?item=' + product.id;

  lastFocused = document.activeElement;
  modalEl.hidden = false;
  document.body.classList.add('modal-open');
  modalEl.querySelector('.modal-close').focus();
}

function closeModal() {
  if (!modalEl || modalEl.hidden) return;
  modalEl.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocused) lastFocused.focus();
}

// Открытие: по кнопке с data-open или по клику на карточку
document.addEventListener('click', function (e) {
  var opener = e.target.closest('[data-open]');
  if (opener) {
    openModal(Number(opener.dataset.open));
    return;
  }
  if (e.target.closest('.fav-btn')) return;   // сердечко не открывает окно
  var card = e.target.closest('.card');
  if (card && card.dataset.id) {
    openModal(Number(card.dataset.id));
  }
});

// Esc закрывает окно, Tab не выходит за его пределы
document.addEventListener('keydown', function (e) {
  if (!modalEl || modalEl.hidden) return;
  if (e.key === 'Escape') {
    closeModal();
    return;
  }
  if (e.key === 'Tab') {
    var items = modalEl.querySelectorAll('button, a[href]');
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});