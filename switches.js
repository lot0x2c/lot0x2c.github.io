/* switches at the bottom of the sidebar: font (dejavu sans or mono) and theme
   (light or dark), remembered in localStorage. runs in <head> so the choice
   applies before the first paint. */
try {
  document.documentElement.dataset.font = localStorage.font || "sans";
  document.documentElement.dataset.theme = localStorage.theme || "light";
} catch (e) {}
addEventListener("DOMContentLoaded", function () {
  var nav = document.querySelector("nav.site");
  if (!nav) return;
  nav.insertAdjacentHTML("beforeend", '<p class="ft">font: <button name="font" value="sans">sans</button> / <button name="font" value="mono">mono</button>'
    + '<br>theme: <button name="theme" value="light">light</button> / <button name="theme" value="dark">dark</button></p>');
  nav.lastElementChild.onclick = function (e) {
    var b = e.target;
    if (!b.name) return;
    document.documentElement.dataset[b.name] = b.value;
    try { localStorage[b.name] = b.value; } catch (x) {}
  };
});
