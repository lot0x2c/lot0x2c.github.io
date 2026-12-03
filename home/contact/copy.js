if (!(document.documentElement.dataset.js === "no") && navigator.clipboard && navigator.clipboard.writeText) {
  const status = document.querySelector(".copy-status");
  for (const address of document.querySelectorAll(".address-row code")) {
    const name = address.closest(".address-row").querySelector("dt").textContent.trim().replace(/^[^a-z]+/, "");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "copy";
    button.setAttribute("aria-label", "Copy " + name + " address");
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(address.textContent);
        status.textContent = name + " address copied.";
      } catch {
        status.textContent = "Select the " + name + " address to copy it manually.";
      }
    });
    address.after(button);
  }
}
