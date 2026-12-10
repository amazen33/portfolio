(function () {
  var root = document.documentElement;
  var palette = 'gold';
  try { var saved = localStorage.getItem('portfolio-palette'); if (saved === 'ivory' || saved === 'light-navy') palette = 'ivory'; } catch { /* Storage is optional; use the default palette. */ }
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
      try { localStorage.setItem('portfolio-palette', palette); } catch { /* Keep the selected palette for this page when storage is unavailable. */ }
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
