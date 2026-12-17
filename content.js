"use strict";
// Chrome AI Remover: Google 検索のページから AI の表示を隠す
(() => {
    // AI モードへのリンク（URL に udm=50 が付く）と、AI モードと書かれたボタン
    // （日本語と英語のラベル）
    const SELECTORS = [
        'a[href*="udm=50"]',
        '[aria-label*="AI モード"]',
        '[aria-label*="AI Mode"]',
        '[aria-label*="AI mode"]',
    ];
    // 「AI による概要」ブロックの見出し（日本語と英語のページ）
    const OVERVIEW_TITLES = ['AI による概要', 'AI Overview'];
    /**
     * 要素に `display: none !important` を付けて非表示にする。
     * @param el 非表示にする要素。null のときは何もしない。
     */
    const hide = (el) => {
        if (el && el.style.display !== 'none') {
            el.style.setProperty('display', 'none', 'important');
        }
    };
    // ページが変わるたびではなく、ここで一度だけセレクタをつなげておく
    const AI_MODE_SELECTOR = SELECTORS.join(',');
    // AI モードのリンクやボタンが入っている、タブ一覧の項目
    const ITEM_CONTAINER = '[role="listitem"], li';
    // 「AI による概要」の見出しになりうる要素
    const HEADING_SELECTOR = 'h1, h2, div[role="heading"], span';
    // 見出しを含む検索結果のブロック
    const RESULT_BLOCK = '#rso > div, [data-hveid], div[jsname]';
    /**
     * ページ内の AI モードのリンクとボタンをすべて非表示にする。
     * タブ一覧の項目に入っている場合は、項目ごと隠して空いた枠が残らないようにする。
     * 項目に入っていない場合は、リンクやボタンだけを隠す。
     */
    const hideAiModeButtons = () => {
        for (const el of document.querySelectorAll(AI_MODE_SELECTOR)) {
            hide(el.closest(ITEM_CONTAINER) ?? el);
        }
    };
    const run = () => {
        hideAiModeButtons();
        document.querySelectorAll(HEADING_SELECTOR).forEach((el) => {
            if (OVERVIEW_TITLES.includes(el.textContent?.trim() ?? '')) {
                // 見出しを含む検索結果のブロックごと隠す
                hide(el.closest(RESULT_BLOCK) ?? el);
            }
        });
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
