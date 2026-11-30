/* Общие функции для всех страниц */
var CATEGORY_LABELS = { rings: 'Rings', earrings: 'Earrings', necklaces: 'Necklaces' };
var METAL_LABELS = { gold: 'Gold', silver: 'Silver' };

function cardHTML(p) {
  return '<article class="card">' +
    '<img src="' + p.image + '" alt="' + p.alt + '" width="400" height="500" loading="lazy">' +
    '<div class="card-body">' +
      '<h3>' + p.name + '</h3>' +
      '<p class="card-meta">' + CATEGORY_LABELS[p.category] + ' · ' + METAL_LABELS[p.metal] + '</p>' +
      '<p class="card-price">$' + p.price + '</p>' +
    '</div>' +
  '</article>';
}