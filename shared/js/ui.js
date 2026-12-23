/* Lesson shell, footer buttons, progress trail, choice cards, annotations and celebration. */
(function () {
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function shell(title) {
    document.body.append(
      h(`<header class="topbar"><a class="iconbtn" href="../index.html" aria-label="Back to all templates">✕</a><div class="trail" role="progressbar" aria-label="Progress" aria-valuemin="0"></div><div class="sparks" aria-label="Sparks earned">⚡ 0</div></header>`),
      h(`<main class="stage"><h1 class="sr-only">${esc(title)}</h1><section class="panel"></section></main>`),
      h(`<footer class="dock"><div class="dock-row"><span class="dock-msg" role="status"></span></div></footer>`)
    );
    const q = (s) => document.querySelector(s);
    const panel = q(".panel"), dock = q(".dock"), row = q(".dock-row"), msg = q(".dock-msg"), trail = q(".trail"), sparks = q(".sparks");
    let score = 0, renderId = 0;
    return {
      panel,
      progress(current, total) {
        if (trail.children.length !== total * 2 - 1) {
          trail.innerHTML = Array.from({ length: total }, (_, i) => (i ? "<b></b>" : "") + "<i></i>").join("");
          trail.setAttribute("aria-valuemax", total);
        }
        trail.setAttribute("aria-valuenow", Math.min(current, total));
        trail.querySelectorAll("i").forEach((e, i) => { e.className = i < current ? "done" : i === current ? "now" : ""; });
        trail.querySelectorAll("b").forEach((e, i) => e.classList.toggle("on", i < current));
      },
      sparks(n) {
        score = n === 0 ? 0 : score + n;
        sparks.textContent = `⚡ ${score}`;
        sparks.classList.remove("bump"); void sparks.offsetWidth; if (n) sparks.classList.add("bump");
        return score;
      },
      /* Slide the old screen out, then build the new one. Returns a promise. */
      screen(html, immediate) {
        const id = ++renderId;
        Annotate.clear();
        return new Promise((resolve) => {
          const swap = () => {
            if (id !== renderId) return;
            panel.classList.remove("leaving");
            panel.innerHTML = `<div class="enter">${html}</div>`;
            window.scrollTo(0, 0);
            resolve(panel.firstElementChild);
          };
          if (immediate || !panel.innerHTML) swap(); else { panel.classList.add("leaving"); setTimeout(swap, 200); }
        });
      },
      /* buttons([{label, kind, disabled, onClick}]) returns the button elements */
      buttons(list) {
        row.querySelectorAll(".btn").forEach((b) => b.remove());
        return list.map((b) => {
          const el = h(`<button type="button" class="btn ${b.kind || ""}">${esc(b.label)}</button>`);
          el.disabled = !!b.disabled;
          el.addEventListener("click", b.onClick);
          row.appendChild(el);
          return el;
        });
      },
      enable(btn, on = true) {
        if (on && btn.disabled) { btn.classList.remove("ready"); void btn.offsetWidth; btn.classList.add("ready"); }
        btn.disabled = !on;
      },
      mood(tone, text = "") {
        for (const el of [panel, dock]) { el.classList.remove("ok", "warn"); if (tone) el.classList.add(tone); }
        msg.textContent = text;
      },
    };
  }

  /* Small moving pictures for the branches that grow under a card. */
  const LEAVES = {
    python: '<svg viewBox="0 0 48 40"><path class="wiggle" d="M6 26c6-16 12-16 18-6s12 10 18-6"/></svg>',
    js: '<b class="glyph">{ }</b>',
    cpp: '<b class="glyph">++</b>',
    code: '<i class="ln"></i><i class="ln"></i><i class="ln"></i>',
    loop: '<svg viewBox="0 0 48 40"><path class="spin" d="M36 20a12 12 0 1 1-5-10M31 3v8h-8"/></svg>',
    bug: '<span class="crawl">🐞</span>',
    algebra: '<b class="swap"><span>x+2=5</span><span>x=3</span></b>',
    shape: '<svg viewBox="0 0 48 40"><path class="spin" d="M24 7l13 22H11z"/></svg>',
    bars: '<i class="bar"></i><i class="bar"></i><i class="bar"></i>',
  };
  /* A pile of cards: the heading in front, one card per branch tucked behind it. */
  const deck = (item) => `<span class="deck">${item.branches.map((b, n) => `<span class="sheet${b.soon ? " later" : " now"}" data-branch="${n}" style="--i:${n + 1};z-index:${item.branches.length - n}"><span class="scene ${b.art}" aria-hidden="true">${LEAVES[b.art] || ""}</span><strong>${esc(b.label)}<span class="tag">${b.soon ? "Soon" : "Start here"}</span></strong></span>`).join("")}<span class="sheet front"><span class="badge" aria-hidden="true">${item.emoji || ""}</span><strong>${esc(item.title)}</strong><em>${esc(item.summary || "")}</em></span></span>`;

  /* Cards: calm boxes that grow and burst into colour, or a card pile for an item with branches. */
  function cards(container, items, { selected, onSelect } = {}) {
    container.classList.add("picks");
    container.setAttribute("role", "radiogroup");
    const els = items.map((item) => {
      const art = item.code ? `<span class="pick-code">${esc(item.code)}</span>` : `<span class="pick-art">${item.emoji || (window.Art || {})[item.art] || ""}</span>`;
      const el = h(item.branches ? `<button type="button" class="pick stack" role="radio" aria-checked="false">${deck(item)}</button>` : `<button type="button" class="pick" role="radio" aria-checked="false"><span class="stand">${art}<strong>${esc(item.title)}</strong>${item.summary ? `<small>${esc(item.summary)}</small>` : ""}</span></button>`);
      el.dataset.id = item.id;
      el.addEventListener("click", (e) => { pick(item.id); if (onSelect) onSelect(item, el, e.target.closest("[data-branch]")?.dataset.branch); });
      container.appendChild(el);
      return el;
    });
    function pick(id) {
      container.classList.add("has-pick");
      els.forEach((e) => e.setAttribute("aria-checked", e.dataset.id === String(id)));
    }
    if (selected !== undefined) pick(selected);
  }

  /* Hand-drawn ring around an element. */
  const Annotate = {
    circle(el) {
      this.clear();
      const r = el.getBoundingClientRect(), pad = 12;
      const cx = r.left + r.width / 2 + scrollX, cy = r.top + r.height / 2 + scrollY, a = r.width / 2 + pad, b = r.height / 2 + pad;
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "ink"); svg.setAttribute("width", "1"); svg.setAttribute("height", "1");
      svg.innerHTML = `<path pathLength="1" d="M${cx - a * 0.9} ${cy - b * 0.5}C${cx - a * 0.4} ${cy - b * 1.3} ${cx + a * 1.1} ${cy - b * 1.2} ${cx + a} ${cy}S${cx + a * 0.3} ${cy + b * 1.15} ${cx - a * 0.4} ${cy + b}S${cx - a * 1.15} ${cy} ${cx - a * 0.7} ${cy - b * 0.85}"/>`;
      document.body.appendChild(svg);
    },
    clear() { document.querySelectorAll(".ink").forEach((e) => e.remove()); },
  };
  addEventListener("resize", () => Annotate.clear());

  function celebrate(origin) {
    const r = origin ? origin.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const colors = ["#c9432f", "#2fc48d", "#f4ad2a", "#3f6fe0"];
    for (let i = 0; i < 36; i++) {
      const c = document.createElement("i");
      c.className = "confetti";
      c.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${colors[i % 4]};--dx:${(Math.random() - 0.5) * 440}px;--dy:${(Math.random() - 0.65) * 360}px;--r:${Math.random() * 720}deg`;
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 1200);
    }
  }

  window.UI = { shell, cards, scene: (art) => `<span class="scene ${art}" aria-hidden="true">${LEAVES[art] || ""}</span>`, celebrate, esc, h };
  window.Annotate = Annotate;
})();
