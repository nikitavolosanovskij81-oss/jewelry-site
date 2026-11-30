/* Главная: блок новинок */
var arrivals = document.getElementById('new-arrivals');

arrivals.innerHTML = PRODUCTS
  .filter(function (p) { return p.isNew; })
  .slice(0, 3)
  .map(cardHTML)
  .join('');

  /* ===== Раздел «Your favourites» ===== */
function renderFavourites() {
  var box = document.getElementById('favourites-list');
  var ids = getFavourites();
  var list = PRODUCTS.filter(function (p) {
    return ids.indexOf(p.id) !== -1;
  });
  box.innerHTML = list.length
    ? list.map(cardHTML).join('')
    : '<p class="empty-note">You have no favourites yet. Tap the heart on any product.</p>';
}

// Вызывается из app.js после каждого клика по сердечку
function onFavouritesChange() {
  renderFavourites();
}

renderFavourites();