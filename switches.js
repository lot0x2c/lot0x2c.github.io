/* Apply saved preferences in the head, before the first paint. */
(function () {
  var root = document.documentElement;
  var controls;

  function updateControls() {
    if (!controls) return;
    controls.querySelectorAll("button").forEach(function (button) {
      button.setAttribute("aria-pressed", String(root.dataset[button.name] === button.value));
    });
  }

  function readPreferences() {
    try {
      root.dataset.theme = localStorage.getItem("theme") === "dark" ? "dark" : "light";
      root.dataset.font = localStorage.getItem("font") === "mono" ? "mono" : "sans";
    } catch (error) {
      root.dataset.theme = root.dataset.theme || "light";
      root.dataset.font = root.dataset.font || "sans";
    }
    updateControls();
  }

  readPreferences();
  addEventListener("storage", function (event) {
    if (event.key === null || event.key === "theme" || event.key === "font") readPreferences();
  });
  addEventListener("pageshow", function (event) {
    if (event.persisted) readPreferences();
  });

  addEventListener("DOMContentLoaded", function () {
    var nav = document.querySelector("nav.site");
    if (!nav) return;
    nav.insertAdjacentHTML("beforeend", '<p class="ft">font: <button name="font" value="sans">sans</button> / <button name="font" value="mono">mono</button>'
      + '<br>theme: <button name="theme" value="light">light</button> / <button name="theme" value="dark">dark</button></p>');
    controls = nav.lastElementChild;
    updateControls();
    controls.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      root.dataset[button.name] = button.value;
      updateControls();
      try { localStorage.setItem(button.name, button.value); } catch (error) {}
    });
  });
})();
