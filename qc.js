/* quick config: theme, font and spacing for every page, saved in localStorage.
   runs in <head> so the saved settings apply before the first paint. */
(function () {
  var KEY = "qc", root = document.documentElement;
  var FONTS = {
    dejavu: '"DejaVu Sans", sans-serif',
    verdana: 'Verdana, "DejaVu Sans", Arial, sans-serif',
    mono: '"DejaVu Sans Mono", monospace',
    sans: 'system-ui, "DejaVu Sans", sans-serif'
  };
  var DEF = { theme: "paper", font: "section", w: 72, fs: 1, lh: 1.6, pg: 1 };
  /* opened from disk (file://), firefox gives every page its own storage, so the
     settings also ride along in the link as ?qc=... ; on the real site storage is shared */
  var LOCAL = location.protocol === "file:";
  function fromUrl() {
    try { return JSON.parse(new URLSearchParams(location.search).get(KEY)); } catch (e) { return null; }
  }
  function load() {
    var s = (LOCAL && fromUrl()) || null;
    if (!s) try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    s = s || {};
    for (var k in DEF) if (!(k in s)) s[k] = DEF[k];
    if (s.theme === "auto") s.theme = "paper";
    if (s.font === "serif") s.font = "section";
    return s;
  }
  function apply(s) {
    root.setAttribute("data-theme", s.theme);
    var st = root.style;
    st.setProperty("--ff", FONTS[s.font] || "\"DejaVu Sans Mono\", monospace");
    st.setProperty("--w", s.w + "ch");
    st.setProperty("--fs", s.fs + "em");
    st.setProperty("--lh", s.lh);
    st.setProperty("--pg", s.pg + "em");
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  var s = load();
  apply(s);

  if (LOCAL) {
    /* just before a link is followed, add the current settings to it */
    var carry = function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || /^[a-z][a-z0-9+.-]*:|^\/\/|^#/i.test(a.getAttribute("href"))) return;
      var u = new URL(a.href);
      if (u.protocol !== "file:") return;
      u.searchParams.set(KEY, JSON.stringify(s));
      a.href = u.href;
    };
    document.addEventListener("click", carry, true);
    document.addEventListener("auxclick", carry, true);
  }

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    for (var a in attrs) e.setAttribute(a, attrs[a]);
    (kids || []).forEach(function (k) { e.append(k); });
    return e;
  }
  function select(key, opts) {
    var sel = el("select", { "data-k": key });
    opts.forEach(function (o) { sel.append(el("option", { value: o[0] }, [o[1]])); });
    return sel;
  }
  function range(key, min, max, step) {
    return el("input", { type: "range", min: min, max: max, step: step, "data-k": key });
  }
  function build() {
    var nav = document.querySelector("nav.site");
    if (!nav) return;
    var controls = [
      ["theme", select("theme", [["paper", "Paper (default)"], ["mint-paper", "Mint Paper"], ["market", "market"], ["market-dark", "market, dark"], ["retro", "retro mint"], ["retro-dark", "retro mint, dark"], ["mint", "mint"], ["mint-dark", "mint, dark"], ["autumn", "autumn"], ["phosphor", "phosphor"]])],
      ["font", select("font", [["section", "site default"], ["dejavu", "DejaVu Sans"], ["verdana", "verdana"], ["mono", "dejavu sans mono"], ["sans", "sans"]])],
      ["width (ch)", el("input", { type: "number", min: 40, max: 120, step: 1, "data-k": "w" })],
      ["font size", range("fs", 0.8, 1.4, 0.05)],
      ["line height", range("lh", 1.2, 2.2, 0.05)],
      ["paragraph gap", range("pg", 0, 2.5, 0.1)]
    ];
    var box = el("div", { class: "qb" });
    controls.forEach(function (c) {
      var id = "qc-" + c[1].getAttribute("data-k");
      c[1].id = id;
      box.append(el("label", { for: id }, [c[0]]), c[1]);
    });
    var reset = el("button", { type: "button" }, ["reset"]);
    box.append(reset);
    var d = el("details", { class: "qc" }, [el("summary", {}, ["quick config"]), box]);
    nav.append(d);

    function sync() {
      box.querySelectorAll("[data-k]").forEach(function (i) { i.value = s[i.getAttribute("data-k")]; });
    }
    sync();
    box.addEventListener("input", function (e) {
      var k = e.target.getAttribute("data-k");
      if (!k) return;
      var v = e.target.value;
      if (k === "w") { v = Number(v); if (!(v >= 40 && v <= 120)) return; }
      else if (k !== "theme" && k !== "font") v = Number(v);
      s[k] = v; apply(s); save(s);
    });
    reset.addEventListener("click", function () {
      s = {}; for (var k in DEF) s[k] = DEF[k];
      apply(s); save(s); sync();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();

/* sections start folded. a link to one (from contents, or a #name in the address)
   opens it and every section around it. */
(function () {
  function openTarget() {
    var id = decodeURIComponent(location.hash.slice(1)), t = id && document.getElementById(id), opened = false;
    for (var n = t; n; n = n.parentElement)
      if (n.tagName === "DETAILS" && !n.open) { n.open = true; opened = true; }
    if (opened) t.scrollIntoView();
  }
  window.addEventListener("hashchange", openTarget);
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href") === location.hash) setTimeout(openTarget);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", openTarget); else openTarget();
})();

/* click a picture to make it 1.8x wider and push the text aside; click again to
   shrink it. ctrl/cmd/shift-click still opens the image file, and a picture that
   links to a page stays a link. */
(function () {
  var IMG = /\.(png|jpe?g|gif|webp|avif|svg)([?#]|$)/i;
  /* in a flex row of pictures (candyflip's screenshots), keep the others at their
     size and let the row wrap, instead of squeezing them to make room */
  function hold(row, on) {
    if (!/flex/.test(getComputedStyle(row).display)) return;
    Array.prototype.forEach.call(row.children, function (c) {
      if (on && !c.dataset.w) { c.dataset.w = c.offsetWidth; c.style.flex = "0 0 auto"; if (!c.classList.contains("zoom")) c.style.width = c.dataset.w + "px"; }
      if (!on) { delete c.dataset.w; c.style.flex = ""; c.style.width = ""; }
    });
    row.style.flexWrap = on ? "wrap" : "";
  }
  function setup() {
    document.querySelectorAll("main img").forEach(function (img) {
      var link = img.closest("a");
      if (link && !IMG.test(link.getAttribute("href") || "")) return;
      var box = img.closest(".shots > *, figure") || img;
      if (box.classList.contains("zoomable")) return;
      box.classList.add("zoomable");
      function room() { return Math.min(box.offsetWidth * 1.8, box.parentElement.clientWidth); }
      box.addEventListener("pointerenter", function () {
        box.style.cursor = box.classList.contains("zoom") || room() > box.offsetWidth + 1 ? "" : "auto";
      });
      box.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        var row = box.parentElement;
        if (box.classList.contains("zoom")) {
          box.classList.remove("zoom");
          if (!row.querySelector(":scope > .zoom")) hold(row, false);
          else box.style.width = box.dataset.w ? box.dataset.w + "px" : "";
          return;
        }
        var w = room();
        if (w <= box.offsetWidth + 1) return;
        hold(row, true);
        box.classList.add("zoom");
        box.style.width = w + "px";
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();
