/* font switch at the bottom of the sidebar: dejavu sans or mono, remembered in
   localStorage. runs in <head> so the choice applies before the first paint. */
try { document.documentElement.dataset.font = localStorage.font || "sans"; } catch (e) {}
addEventListener("DOMContentLoaded", function () {
  var nav = document.querySelector("nav.site");
  if (!nav) return;
  nav.insertAdjacentHTML("beforeend", '<p class="ft">font: <button value="sans">sans</button> / <button value="mono">mono</button></p>');
  nav.lastElementChild.onclick = function (e) {
    var f = e.target.value;
    if (!f) return;
    document.documentElement.dataset.font = f;
    try { localStorage.font = f; } catch (x) {}
  };
});
