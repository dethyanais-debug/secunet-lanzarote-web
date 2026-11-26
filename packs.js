// Selector de packs: marca el pack elegido, muestra su ficha y pinta el esquema.
(function () {
  var botones = document.querySelectorAll('.pack-btn');
  var fichas = document.querySelectorAll('.pack');
  var tramos = document.querySelectorAll('.tramo');

  function elegir(nivel) {
    botones.forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.pack) === nivel));
    });
    fichas.forEach(function (f) {
      f.hidden = Number(f.dataset.pack) !== nivel;
    });
    tramos.forEach(function (t) {
      var incluido = Number(t.dataset.nivel) <= nivel;
      t.classList.toggle('incluido', incluido);
      t.querySelector('.tramo__estado').textContent = incluido ? '✓ Incluido' : 'No incluido';
    });
  }

  botones.forEach(function (b) {
    b.addEventListener('click', function () { elegir(Number(b.dataset.pack)); });
  });

  elegir(2);
})();
