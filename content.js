"use strict";
// Chrome AI Remover: Google 検索のページから左端のサイドバーを隠す
(() => {
    /**
     * メイン関数。ページ内の左端のサイドバーを隠す。
     * 最初に一度呼ばれ、そのあとはページが変わるたびに呼ばれる。
     */
    const run = () => {
        hideSidebar();
    };
    // 「サイドバーを開く」ボタン（日本語と英語のラベル）
    const OPEN_SIDEBAR_BUTTON = 'button[aria-label="サイドバーを開く"], button[aria-label="Open sidebar"]';
    // 「サイドバーを開く」ボタンが入っている、左端の縦長の欄
    const SIDEBAR = '[jsname="LNItVb"]';
    /**
     * 要素に `display: none !important` を付けて非表示にする。
     * @param el 非表示にする要素。null のときは何もしない。
     */
    const hide = (el) => {
        if (el && el.style.display !== 'none') {
            el.style.setProperty('display', 'none', 'important');
        }
    };
    /**
     * 「サイドバーを開く」ボタンを目印に、左端のサイドバーを欄ごと隠す。
     * 欄が見つからない場合は、ボタンだけを隠す。
     */
    const hideSidebar = () => {
        const buttons = document.querySelectorAll(OPEN_SIDEBAR_BUTTON);
        for (const el of buttons) {
            const target = el.closest(SIDEBAR) ?? el;
            hide(target);
        }
    };
    // Google は読み込みのあともページを書き換え続けるので、変わるたびにもう一度実行する
    const observer = new MutationObserver(run);
    const start = () => {
        run();
        observer.observe(document.documentElement, { childList: true, subtree: true });
    };
    if (document.documentElement) {
        start();
    }
    else {
        document.addEventListener('DOMContentLoaded', start);
    }
})();
