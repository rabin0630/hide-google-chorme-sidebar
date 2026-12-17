// Chrome AI Remover: Google 検索のページから AI の表示を隠す
(() => {
  // AI モードへのリンク（URL に udm=50 が付く）と、AI モードと書かれたボタン
  // （日本語と英語のラベル）
  const SELECTORS: readonly string[] = [
    'a[href*="udm=50"]',
    '[aria-label*="AI モード"]',
    '[aria-label*="AI Mode"]',
    '[aria-label*="AI mode"]',
  ];

  // 「AI による概要」ブロックの見出し（日本語と英語のページ）
  const OVERVIEW_TITLES: readonly string[] = ['AI による概要', 'AI Overview'];

  /**
   * 要素に `display: none !important` を付けて非表示にする。
   * @param el 非表示にする要素。null のときは何もしない。
   */
  const hide = (el: HTMLElement | null): void => {
    if (el && el.style.display !== 'none') {
      el.style.setProperty('display', 'none', 'important');
    }
  };

  // ページが変わるたびではなく、ここで一度だけセレクタをつなげておく
  const AI_MODE_SELECTOR: string = SELECTORS.join(',');
  // AI モードのリンクやボタンが入っている、タブ一覧の項目
  const ITEM_CONTAINER: string = '[role="listitem"], li';
  // 「AI による概要」の見出しになりうる要素
  const HEADING_SELECTOR: string = 'h1, h2, div[role="heading"], span';
  // 見出しを含む検索結果のブロック
  const RESULT_BLOCK: string = '#rso > div, [data-hveid], div[jsname]';

  /**
   * ページ内の AI モードのリンクとボタンをすべて非表示にする。
   * タブ一覧の項目に入っている場合は、項目ごと隠して空いた枠が残らないようにする。
   * 項目に入っていない場合は、リンクやボタンだけを隠す。
   */
  const hideAiModeButtons = (): void => {
    for (const el of document.querySelectorAll<HTMLElement>(AI_MODE_SELECTOR)) {
      hide(el.closest<HTMLElement>(ITEM_CONTAINER) ?? el);
    }
  };

  const run = (): void => {
    hideAiModeButtons();

    document.querySelectorAll<HTMLElement>(HEADING_SELECTOR).forEach((el: HTMLElement) => {
      if (OVERVIEW_TITLES.includes(el.textContent?.trim() ?? '')) {
        // 見出しを含む検索結果のブロックごと隠す
        hide(el.closest<HTMLElement>(RESULT_BLOCK) ?? el);
      }
    });
  };

  // Google は読み込みのあともページを書き換え続けるので、変わるたびにもう一度実行する
  const observer: MutationObserver = new MutationObserver(run);
  const start = (): void => {
    run();
    observer.observe(document.documentElement, { childList: true, subtree: true });
  };

  if (document.documentElement) {
    start();
  } else {
    document.addEventListener('DOMContentLoaded', start);
  }
})();
