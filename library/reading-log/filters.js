// skipped when the javascript switch is off
if (!(document.documentElement.dataset.js === "no")) {
const controls = document.querySelector(".chart-tools");
const chart = document.querySelector(".matrix");
const buttons = controls.querySelectorAll("button");
const headings = Array.from(chart.tHead.rows[0].cells, cell => cell.textContent.trim());

// The legacy key cell belongs to the dark-mode list, outside the chart columns.
const entries = Array.from(chart.tBodies[0].rows, row => {
  const cells = Array.from(row.cells).filter(cell => !cell.classList.contains("old-key"));
  return { row, categories: headings.filter((_, index) => cells[index].textContent.trim()) };
});

function selectFilter(value) {
  let count = 0;
  for (const { row, categories } of entries) {
    const visible = value === "all" || categories.includes(value);
    row.classList.toggle("filtered-out", !visible);
    if (visible) count++;
  }
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.value === value));
  }
  controls.querySelector("output").textContent = count + " of " + entries.length;
}

for (const button of buttons) {
  button.addEventListener("click", () => selectFilter(button.value));
}
selectFilter("all");
controls.hidden = false;
}
