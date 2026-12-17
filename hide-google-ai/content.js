// Google 検索ページから AI 関連の表示を隠す
(() => {
  // 「AI モード」へのリンク（URL に udm=50 が付く）と、AI を名乗るボタン
  const SELECTORS = [
    'a[href*="udm=50"]',
    '[aria-label*="AI モード"]',
    '[aria-label*="AI Mode"]',
    '[aria-label*="AI mode"]',
  ];

  // 「AI による概要」ブロックの見出し
  const OVERVIEW_TITLES = ['AI による概要', 'AI Overview'];

  const hide = (el) => {
    if (el && el.style.display !== 'none') {
      el.style.setProperty('display', 'none', 'important');
    }
  };

  const run = () => {
    document.querySelectorAll(SELECTORS.join(',')).forEach((el) => {
      // ボタンの外枠ごと消す（タブ一覧の項目なら li ごと）
      hide(el.closest('[role="listitem"], li') || el);
    });

    document.querySelectorAll('h1, h2, div[role="heading"], span').forEach((el) => {
      if (OVERVIEW_TITLES.includes(el.textContent.trim())) {
        // 見出しを含む検索結果ブロック全体を消す
        hide(el.closest('#rso > div, [data-hveid], div[jsname]') || el);
      }
    });
  };

  // Google はページを後から書き換えるので、変化があるたびに実行し直す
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
