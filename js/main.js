document.addEventListener('DOMContentLoaded', function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  var filterBoxes = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('#catalogGrid .card');
  var empty = document.getElementById('catalogEmpty');
  if (filterBoxes.length && cards.length) {
    var applyFilters = function () {
      var groups = [], features = [];
      filterBoxes.forEach(function (box) {
        if (!box.checked) return;
        (box.dataset.filter === 'group' ? groups : features).push(box.value);
      });
      var shown = 0;
      cards.forEach(function (card) {
        var cardGroup = card.dataset.group;
        var cardFeatures = (card.dataset.feature || '').split(' ');
        var okGroup = !groups.length || groups.indexOf(cardGroup) !== -1;
        var okFeature = features.every(function (f) { return cardFeatures.indexOf(f) !== -1; });
        var visible = okGroup && okFeature;
        card.style.display = visible ? '' : 'none';
        if (visible) shown++;
      });
      if (empty) empty.style.display = shown ? 'none' : 'block';
    };
    filterBoxes.forEach(function (box) { box.addEventListener('change', applyFilters); });
  }

  var shopForm = document.getElementById('shopSearch');
  if (shopForm) {
    var shopCity = document.getElementById('shopCity');
    var shopHint = document.getElementById('shopHint');
    var search = function () {
      var city = shopCity.value.trim();
      shopHint.textContent = city
        ? 'Магазины в городе «' + city + '» отображаются в списке сетей. Выберите сеть для адресов и режима работы.'
        : 'Укажите город, чтобы увидеть магазины рядом с вами.';
    };
    shopForm.addEventListener('submit', function (e) { e.preventDefault(); search(); });
    search();
  }

  document.querySelectorAll('form.form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        var ok = field.type === 'checkbox' ? field.checked : field.value.trim() !== '';
        field.classList.toggle('invalid', !ok);
        if (!ok) valid = false;
      });
      var status = form.querySelector('.form-status');
      if (valid && status) {
        status.style.display = 'block';
        form.querySelectorAll('input, textarea, button').forEach(function (el) { el.disabled = true; });
      }
    });
  });
});
