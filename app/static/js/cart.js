
document.addEventListener("DOMContentLoaded", function () {

    let cartCount = 0;

    const cartButton = document.querySelector(".cart");

    const addButtons = document.querySelectorAll(".add-btn");

    addButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            cartCount++;

            cartButton.textContent = `Cart (${cartCount})`;

            console.log("Product added. Cart count:", cartCount);

        });

    });

});
