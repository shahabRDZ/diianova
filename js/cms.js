/* ============================================
   DIIANOVA CMS Engine
   Loads saved content from localStorage
   ============================================ */

(function() {
  const STORAGE_KEY = 'diianova_cms';

  function getCMSData() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch(e) {
      return null;
    }
  }

  function applyContent() {
    const data = getCMSData();
    if (!data) return;

    // Apply text content
    document.querySelectorAll('[data-cms]').forEach(el => {
      const key = el.getAttribute('data-cms');
      if (data.texts && data.texts[key] !== undefined && data.texts[key] !== '') {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = data.texts[key];
        } else {
          el.innerHTML = data.texts[key];
        }
      }
    });

    // Apply image content
    document.querySelectorAll('[data-cms-img]').forEach(el => {
      const key = el.getAttribute('data-cms-img');
      if (data.images && data.images[key]) {
        if (el.tagName === 'IMG') {
          el.src = data.images[key];
        } else {
          el.style.backgroundImage = `url(${data.images[key]})`;
        }
      }
    });
  }

  // Apply on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyContent);
  } else {
    applyContent();
  }
})();
