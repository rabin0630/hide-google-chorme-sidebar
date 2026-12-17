// Chrome AI Remover: Google 検索のページから左端のサイドバーを隠す
(() => {
  /**
   * メイン関数。ページ内の左端のサイドバーを隠す。
   * 最初に一度呼ばれ、そのあとはページが変わるたびに呼ばれる。
   */
  const run = (): void => {
    hideSidebar();
  };

  const OPEN_SIDEBAR_BUTTON: string =
    'button[aria-label="サイドバーを開く"], button[aria-label="Open sidebar"]';
  const SIDEBAR: string = '[jsname="LNItVb"]';

  /**
   * 要素に `display: none !important` を付けて非表示にする。
   * @param el 非表示にする要素。null のときは何もしない。
   */
  const hide = (el: HTMLElement | null): void => {
    if (el && el.style.display !== 'none') {
      el.style.setProperty('display', 'none', 'important');
    }
  };

  /**
   * 「サイドバーを開く」ボタンを目印に、左端のサイドバーを欄ごと隠す。
   * 欄が見つからない場合は、ボタンだけを隠す。
   */
  const hideSidebar = (): void => {
    const buttons: NodeListOf<HTMLElement> = document.querySelectorAll<HTMLElement>(OPEN_SIDEBAR_BUTTON);
    for (const el of buttons) {
      const target: HTMLElement = el.closest<HTMLElement>(SIDEBAR) ?? el;
      hide(target);
    }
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
