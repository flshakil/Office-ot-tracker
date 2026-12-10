import { useEffect } from 'react';
import { BN } from './bn.js';

let RE = null;
const DIG = '০১২৩৪৫৬৭৮৯';
export function trs(t) {
  if (!RE) {
    const ks = Object.keys(BN).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    RE = new RegExp('(^|[^A-Za-z])(' + ks.join('|') + ')(?![A-Za-z])', 'g');
  }
  t = t.replace(RE, (m, p, k) => p + BN[k]);
  t = t.replace(/(\d)(\.\d+)? h(?![A-Za-z])/g, '$1$2 ঘণ্টা');
  return t.replace(/\d/g, (d) => DIG.charAt(+d));
}
const SKIP = new Set(['TEXTAREA', 'SCRIPT', 'STYLE']);
export function translateTree(root) {
  if (!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const list = []; let n;
  while ((n = w.nextNode())) { if (n.parentNode && !SKIP.has(n.parentNode.nodeName)) list.push(n); }
  list.forEach((x) => { const v = trs(x.nodeValue); if (v !== x.nodeValue) x.nodeValue = v; });
}
/** Translates the rendered text when lang === 'bn' (same dictionary and rules as the original app). */
export function useBengali(lang) {
  useEffect(() => {
    if (lang !== 'bn') return undefined;
    translateTree(document.body);
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return; queued = true;
      requestAnimationFrame(() => { queued = false; translateTree(document.body); });
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => mo.disconnect();
  }, [lang]);
}
