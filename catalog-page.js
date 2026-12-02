// JavaScript source code

const catalog = [{position: "1", name: "Шахматы", description: 1200}, {position: "2", name: "Монополия", description: 3000}, {position: "3", name: "Уно", description: 750}]
function filterByText(items, query) {
  const normalized = String(query).trim().toLowerCase();
  if (normalized === "") {
    return items;
  }
  return items.filter(item => item.name.toLowerCase().includes(normalized));
}
const catalogList = document.querySelector("#catalog-list");
const statusText = document.querySelector("#status");

function renderCatalog(items) {
  catalogList.replaceChildren();
  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card";
    const img = document.createElement("img");
    img.className = "card-image";
    img.src = `images/${item.position}.jpg`;   
    img.alt = item.name;                        
    img.loading = "lazy";                       
    img.width = 300;
    img.height = 200;
    const title = document.createElement("h2");
    title.textContent = item.name;
    const description = document.createElement("p");
    description.textContent = `Стоимость: ${item.description} ₽`;
    card.append(img, title, description);
    catalogList.append(card);
  }
  if (items.length === 0) {
    statusText.textContent = "Ничего не найдено";
  } else {
    statusText.textContent = "Показано: " + items.length + " из " + catalog.length;
  }
}
renderCatalog(catalog);
const searchInput = document.querySelector("#search");

searchInput.addEventListener("input", function () {
  const found = filterByText(catalog, searchInput.value);
  renderCatalog(found);
});