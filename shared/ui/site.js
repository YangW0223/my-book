/* Shared, optional shell affordances. Does not read or change book records. */
(() => {
  'use strict';
  const date = document.querySelector('[data-site-date]');
  if (date) {
    const now = new Date();
    date.textContent = `${now.getMonth() + 1} 月 ${now.getDate()} 日 · ${['星期日','星期一','星期二','星期三','星期四','星期五','星期六'][now.getDay()]}`;
  }
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      const search = document.getElementById('shelf-search');
      if (search) {
        event.preventDefault();
        search.scrollIntoView({block:'center',behavior:'smooth'});
        search.focus({preventScroll:true});
      }
    }
  });
})();
