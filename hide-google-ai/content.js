// Chrome AI Remover: hides AI features on Google Search pages
(() => {
  // Links to AI Mode (their URL has udm=50) and buttons labeled as AI Mode
  // (Japanese and English labels)
  const SELECTORS = [
    'a[href*="udm=50"]',
    '[aria-label*="AI モード"]',
    '[aria-label*="AI Mode"]',
    '[aria-label*="AI mode"]',
  ];

  // Headings of the AI Overview block (Japanese and English pages)
  const OVERVIEW_TITLES = ['AI による概要', 'AI Overview'];

  const hide = (el) => {
    if (el && el.style.display !== 'none') {
      el.style.setProperty('display', 'none', 'important');
    }
  };

  const run = () => {
    document.querySelectorAll(SELECTORS.join(',')).forEach((el) => {
      // Hide the whole item, including its tab list entry
      hide(el.closest('[role="listitem"], li') || el);
    });

    document.querySelectorAll('h1, h2, div[role="heading"], span').forEach((el) => {
      if (OVERVIEW_TITLES.includes(el.textContent.trim())) {
        // Hide the whole result block that holds the heading
        hide(el.closest('#rso > div, [data-hveid], div[jsname]') || el);
      }
    });
  };

  // Google keeps changing the page after load, so run again on every change
  const observer = new MutationObserver(run);
  const start = () => {
    run();
    observer.observe(document.documentElement, { childList: true, subtree: true });
  };

  if (document.documentElement) {
    start();
  } else {
    document.addEventListener('DOMContentLoaded', start);
  }
})();
