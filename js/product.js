document.addEventListener('DOMContentLoaded', function () {
  var root = document.getElementById('productRoot');
  if (!root || !window.PRODUCTS) return;

  var id = new URLSearchParams(window.location.search).get('id') || 'pesto';
  var p = window.PRODUCTS.filter(function (item) { return item.id === id; })[0] || window.PRODUCTS[0];

  document.title = p.name + ' ' + p.sub + ' – Другой продукт';
  document.getElementById('crumb').textContent = p.name + ' ' + p.sub;

  var tags = p.feat.map(function (f) { return '<span class="tag">' + f + '</span>'; }).join('');

  var nutrition = '';
  if (p.cpf) {
    nutrition = '<details class="accordion"><summary>Пищевая ценность на ' + p.cpf.wt + ' г</summary><div>' +
      '<p>Энергетическая ценность: ' + p.cpf.kcal + ' ккал / ' + p.cpf.kj + ' кДж</p>' +
      '<p>Белки: ' + p.cpf.proteins + ' г · Жиры: ' + p.cpf.fats + ' г · Углеводы: ' + p.cpf.carbs + ' г</p>' +
      '</div></details>';
  }

  root.innerHTML =
    '<div class="photo photo-img"><img src="' + p.img + '" alt="' + p.name + ' ' + p.sub + '"></div>' +
    '<div>' +
      '<p class="card-meta">' + p.brand + '</p>' +
      '<h1>' + p.name + ' ' + p.sub + '</h1>' +
      (tags ? '<div class="tags" style="margin-top:14px">' + tags + '</div>' : '') +
      '<div style="margin-top:28px;">' +
        '<details class="accordion" open><summary>Состав</summary><div>' + p.text + '</div></details>' +
        nutrition +
      '</div>' +
      '<div class="product-actions">' +
        '<a href="where.html" class="btn btn-primary">Где купить</a>' +
        '<a href="products.html" class="btn btn-secondary">Вся продукция</a>' +
      '</div>' +
    '</div>';
});
