{
  const root = document.documentElement;
  const storageKey = 'krlee-color-theme';
  let theme = 'light';

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      theme = savedTheme;
    }
  } catch {
    // The toggle can still work for the current page when storage is unavailable.
  }

  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');

    function updateToggle() {
      const isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    }

    toggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = theme;
      updateToggle();

      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // Keep the current selection even when it cannot be saved.
      }
    });

    updateToggle();
    toggle.hidden = false;
  });
}
