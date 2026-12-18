"use client";

import { useEffect } from "react";

/**
 * Gives every cell of a .stack-table its column name (data-label), so on phones the
 * row can be shown as a card: "Amount  $6,086". Follows tables as they appear or change.
 */
export function StackTableLabels() {
  useEffect(() => {
    let queued = false;
    const label = () => {
      queued = false;
      for (const table of document.querySelectorAll<HTMLTableElement>("table.stack-table")) {
        const headRow = table.tHead?.rows[0];
        if (!headRow) continue;
        const names: string[] = [];
        for (const th of Array.from(headRow.cells)) {
          // the header's first piece of text (headers can hold a name plus a total underneath);
          // the header row is hidden on phones, so read text nodes rather than innerText
          const name = th.dataset.label ?? firstText(th);
          for (let i = 0; i < th.colSpan; i++) names.push(name);
        }
        for (const body of Array.from(table.tBodies))
          for (const row of Array.from(body.rows)) {
            let col = 0;
            for (const td of Array.from(row.cells)) {
              const name = names[col] ?? "";
              if (td.dataset.label !== name) td.dataset.label = name;
              col += td.colSpan;
            }
          }
      }
    };
    // Label only once React has finished taking over the page (idle time), so the
    // attributes never differ from the server HTML during hydration.
    const idle = (fn: () => void) =>
      typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(fn, { timeout: 800 }) : setTimeout(fn, 300);
    const schedule = () => {
      if (queued) return;
      queued = true;
      idle(label);
    };
    const obs = new MutationObserver(schedule);
    const start = () => {
      schedule();
      obs.observe(document.body, { childList: true, subtree: true });
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("load", start);
    };
  }, []);
  return null;
}

function firstText(el: Element) {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const t = (n.textContent ?? "").trim();
    if (t) return t;
  }
  return "";
}
