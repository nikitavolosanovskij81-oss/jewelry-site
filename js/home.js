/* Главная: блок новинок */
var arrivals = document.getElementById('new-arrivals');

arrivals.innerHTML = PRODUCTS
  .filter(function (p) { return p.isNew; })
  .slice(0, 3)
  .map(cardHTML)
  .join('');