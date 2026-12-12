{
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'krlee-color-theme';
  let preference;

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      preference = savedTheme;
    }
  } catch {
    // The toggle can still work for the current page when storage is unavailable.
  }

  function applyTheme() {
    root.dataset.theme = preference ?? (systemTheme.matches ? 'dark' : 'light');
  }

  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');

    function updateToggle() {
      toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    }

    toggle.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      updateToggle();

      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the current selection even when it cannot be saved.
      }
    });

    systemTheme.addEventListener('change', () => {
      applyTheme();
      updateToggle();
    });

    updateToggle();
    toggle.hidden = false;
  });
}
