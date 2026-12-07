var form = document.getElementById('order-form');
var success = document.getElementById('order-success');
var select = document.getElementById('item');
var commentField = document.getElementById('comment');
var commentCount = document.getElementById('comment-count');

// Список украшений берём из products.js
select.innerHTML = '<option value="">Choose a piece</option>' +
  PRODUCTS.map(function (p) {
    return '<option value="' + p.id + '">' + p.name + '</option>';
  }).join('');

// Предвыбор товара из адреса: checkout.html?item=1
var preselected = new URLSearchParams(window.location.search).get('item');
if (preselected) select.value = preselected;

/* ===== Правила из ТЗ, раздел 7.1 =====
   Каждое правило возвращает текст ошибки или пустую строку, если всё верно */
var rules = {
  name: function (v) {
    v = v.trim();
    if (v.length < 3 || v.length > 50 || !/^[\p{L}\s-]+$/u.test(v)) {
      return '3–50 characters, letters only';
    }
    return '';
  },
  email: function (v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email';
  },
  phone: function (v) {
    v = v.trim();
    var digits = v.replace(/\D/g, '');
    var okChars = /^\+?[\d\s\-()]+$/.test(v);
    return okChars && digits.length >= 7 && digits.length <= 15 ? '' : 'Enter a valid phone number';
  },
  item: function (v) {
    return v ? '' : 'Choose a piece of jewelry';
  },
  comment: function (v) {
    return v.length <= 300 ? '' : 'Comment must be 300 characters or fewer';
  }
};

function showError(id, message) {
  var input = document.getElementById(id);
  var box = document.getElementById(id + '-error');
  box.textContent = message;
  box.hidden = !message;
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validateField(id) {
  var message = rules[id](document.getElementById(id).value);
  showError(id, message);
  return message === '';
}

var fieldIds = ['name', 'email', 'phone', 'item', 'comment'];

// Проверяем поле, когда пользователь из него вышел; после первой ошибки — при каждом вводе
fieldIds.forEach(function (id) {
  var input = document.getElementById(id);
  input.addEventListener('blur', function () { validateField(id); });
  input.addEventListener(input.tagName === 'SELECT' ? 'change' : 'input', function () {
    if (input.getAttribute('aria-invalid') === 'true') validateField(id);
  });
});

// Счётчик символов в комментарии
commentField.addEventListener('input', function () {
  commentCount.textContent = commentField.value.length + ' / 300';
});

form.addEventListener('submit', function (e) {
  e.preventDefault();   // страницу не перезагружаем

  var firstInvalid = null;
  fieldIds.forEach(function (id) {
    if (!validateField(id) && !firstInvalid) firstInvalid = id;
  });

  if (firstInvalid) {
    document.getElementById(firstInvalid).focus();
    return;
  }

  // Всё верно: форма заменяется подтверждением (FR-14)
  form.hidden = true;
  success.hidden = false;
  document.getElementById('success-title').focus();
});