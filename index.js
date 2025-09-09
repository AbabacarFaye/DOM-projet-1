const redhearts = document.querySelectorAll('.fa-heart');
const basketsuppr = document.querySelectorAll(".fa-trash-alt");
const ajouteritems = document.querySelectorAll('.fa-plus-circle');
const removeitems = document.querySelectorAll('.fa-minus-circle');
const quantities = document.querySelectorAll('.quantity');
const productCards = document.querySelectorAll('.product-card');
        const productPrices = document.querySelectorAll('.unit-price');
        const totalAmount = document.querySelector('.total');



redhearts.forEach(heart => {
heart.addEventListener('click', () => {heart.classList.toggle('redhearte');
    console.log("elle fonctionne");
});
});

function calculateTotal() {
    let total = 0;
    quantities.forEach((quantity, index) => {
        const price = parseInt(productPrices[index].textContent);
        total += price * parseInt(quantity.textContent);
    });
    totalAmount.textContent = total.toFixed(2).replace('.', ',') + ' €';
}

basketsuppr.forEach((basket, index) => {
    basket.addEventListener('click', () => {
        quantities[index].textContent="0";
        console.log("Poubelle fonctionne");
        calculateTotal();
    });
});

ajouteritems.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const quantityElement = quantities[index];
        let currentQuantity = parseInt(quantityElement.textContent);
        quantityElement.textContent = currentQuantity + 1;
        console.log("Ajout fonctionne");
        calculateTotal();
    });
});

// Gestion de la suppression d'articles
removeitems.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const quantityElement = quantities[index];
        let currentQuantity = parseInt(quantityElement.textContent);
        if (currentQuantity > 1) {
            quantityElement.textContent = currentQuantity - 1;
            console.log("Retrait fonctionne");
            calculateTotal();
        }
    });
});
calculateTotal();

