/* Applied in the head before first paint, after the book config JSON. */
(() => {
  const config = JSON.parse(document.getElementById('reader-config')?.textContent || '{}');
  window.ReaderConfig = Object.freeze(config);
  let theme = 'light';
  try {
    const data = JSON.parse(localStorage.getItem(config.bookId + ':reader:v1') || 'null');
    const saved = data?.bookId === config.bookId && [1, 2, 3].includes(data?.schemaVersion) ? data.preferences?.theme : null;
    if (['light', 'paper', 'dark', 'system'].includes(saved)) theme = saved;
  } catch (_) { /* Storage and malformed records never block reading. */ }
  document.documentElement.dataset.readerTheme = theme === 'system'
    ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : theme;
})();
