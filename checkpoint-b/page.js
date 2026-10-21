
import { items } from "./items.js";

export function renderItems(list) {
  const listElement = document.querySelector("#list");
  listElement.innerHTML = "";

  for (const item of list) {
    const row = document.createElement("li");
    row.classList.add("row");
    row.textContent = item.name;
    listElement.append(row);
  }
}

export function matching() {
  return items.filter((item) => item.inStock === true);
}

export function start() {
  renderItems(items);

  document.querySelector("#apply").addEventListener("click", () => {
    renderItems(matching());
  });
}

if (typeof document !== "undefined" && document.querySelector("#list") && document.querySelector("#apply")) {
  if (typeof window !== "undefined" && window.location.protocol !== "about:") {
    start();
  }
}