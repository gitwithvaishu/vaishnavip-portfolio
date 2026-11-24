/* Set the saved/system theme before the page paints. */
(function () {
  try {
    var saved = localStorage.getItem('vp-theme');
    var systemTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', saved || systemTheme);
  } catch (error) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
