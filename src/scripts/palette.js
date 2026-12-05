(function () {
  var root = document.documentElement;
  var palette = 'gold';
  try { var saved = localStorage.getItem('portfolio-palette'); if (['gold','sky','emerald','ivory'].includes(saved)) palette = saved; } catch (error) {}
  function apply(value) {
    root.dataset.accent = value;
    root.dataset.theme = value === 'ivory' ? 'light' : 'dark';
    root.classList.toggle('dark', value !== 'ivory');
    document.querySelectorAll('[data-palette]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.palette === value));
    });
  }
  apply(palette);
  function initialize() {
    apply(palette);
    document.addEventListener('click', function (event) {
      var button = event.target instanceof Element && event.target.closest('[data-palette]');
      if (!button) return;
      palette = button.dataset.palette;
      try { localStorage.setItem('portfolio-palette', palette); } catch (error) {}
      apply(palette);
      document.dispatchEvent(new Event('portfolio-palette-change'));
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
