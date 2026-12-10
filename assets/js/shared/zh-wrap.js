// Chinese line breaks: browsers may break Chinese text between any two characters, so short
// headings and labels can split a word ("探|索") or leave one character alone. On Chinese pages
// this puts a <wbr> between words (Intl.Segmenter) in headings, titles, chips, tiles and buttons;
// CSS (`.zh-wrap` rules) then keeps each word whole. Body paragraphs are left alone.
const TARGETS = 'h1, h2, h3, h4, [class*="title"], [class*="__name"], .tp-chip, .tp-topic, .btn, .button, button, .stats dt, .numbers dt';
const SKIP = 'script, style, svg, option, textarea, select, title';
const CJK = /[㐀-鿿豈-﫿]/;
const OPENERS = /[「『（《〈【“‘(]$/;
const CLOSERS = /[，、：；。！？」』）》〉】”’]$/;

export function initZhWrap() {
  if (!('Segmenter' in Intl)) return;
  const de = document.documentElement;
  let seg = null; let segLang = '';
  const segmenter = () => {
    const lang = de.lang.toLowerCase().includes('hans') ? 'zh-Hans' : 'zh-Hant';
    if (lang !== segLang) { seg = new Intl.Segmenter(lang, { granularity: 'word' }); segLang = lang; }
    return seg;
  };
  const isZh = () => de.lang.toLowerCase().startsWith('zh');

  function wrapText(node) {
    const text = node.nodeValue;
    if (!CJK.test(text)) return;
    const parts = [...segmenter().segment(text)];
    if (parts.length < 2) return;
    const frag = document.createDocumentFragment(); let buf = ''; let changed = false;
    parts.forEach((p) => {
      // Break only before a Chinese word that follows Chinese text or closing punctuation:
      // never before punctuation, and never after an opening bracket.
      if (buf && p.isWordLike && CJK.test(p.segment[0]) && (CJK.test(buf.slice(-1)) || CLOSERS.test(buf)) && !OPENERS.test(buf)) {
        frag.append(buf, document.createElement('wbr')); buf = ''; changed = true;
      }
      buf += p.segment;
    });
    if (!changed) return;
    frag.append(buf);
    node.replaceWith(frag);
  }

  function scan(root) {
    if (!isZh()) return;
    const start = root.nodeType === 3 ? root.parentElement : root;
    if (!start || start.closest?.(SKIP)) return;
    if (root.nodeType === 3) { if (start.closest(TARGETS)) wrapText(root); return; }
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (tw.nextNode()) { const n = tw.currentNode; const el = n.parentElement; if (el.closest(TARGETS) && !el.closest(SKIP)) nodes.push(n); }
    nodes.forEach(wrapText);
  }

  de.classList.add('zh-wrap');
  scan(document.body);
  // Pages render and re-render (filters, language switch), so wrap new text as it arrives.
  // A single-word text node produces no change, so this settles after one pass.
  new MutationObserver((list) => { for (const m of list) m.addedNodes.forEach((n) => (n.nodeType === 1 || n.nodeType === 3) && scan(n)); })
    .observe(document.body, { childList: true, subtree: true });
}
