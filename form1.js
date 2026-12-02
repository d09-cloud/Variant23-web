// JavaScript source code
function findProduct(value) {
    const map = { fridge: "1", washer: "2", kettle: "3" };
    const position = map[value] || value;

    return catalog.find(item => item.position === position);
}

function showTotalPrice() {
    const itemSelect = document.getElementById("item");
    const quantityInput = document.getElementById("quantity");
    const resultEl = document.getElementById("result");

    const product = findProduct(itemSelect.value);
    const quantity = Number(quantityInput.value);

    if (!product) {
        resultEl.textContent = "Пожалуйста, выберите товар.";
        return;
    }    

    const total = quantity * product.description;

    resultEl.textContent =
        `Товар: ${product.name} × ${quantity} шт. по ${product.description} ₽ Итого: ${total} ₽`;
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".request-form");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        showTotalPrice();
    });
});