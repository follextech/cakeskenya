// Sample data
const queencakes = [
    { name: "Vanilla Queen cake pack of 6", price: "120 KSH", image: "img/Queencakes/queen1.jpg" },
    { name: "Fruit Queen Cakes pack of 6", price: "150 KSH", image: "img/Queencakes/queen2.jpg" },
    { name: "Blue Berry Queen Cake pack of 6", price: "180 KSH", image: "img/Queencakes/queen3.jpg" },
    { name: "Straw Berry Queen Cake pack of 6", price: "150 KSH", image: "img/Queencakes/queen4.jpg" },
    { name: "Maffin l3", price: "50 KSH", image: "img/Queencakes/queen5.jpg" },
    { name: "Queen Cake 6", price: "50 KSH", image: "img/Queencakes/queen6.jpg" },
  
    // Add more Queen Cakes as needed
];
const birthdaycakes = [
    { name: "Birthday Cake with White Vanilla Frosting", price: "1500 KSH", image: "img/Birthday/cake1.jpg" },
    { name: "Vanilla Cocomelon 1kg", price: "1800 KSH", image: "img/Birthday/cake2.jpg" },
    { name: "Black Forest1", price: "1800 KSH", image: "img/Birthday/cake3.jpg" },
    { name: "Black Forest2", price: "1800 KSH", image: "img/Birthday/cake4.jpg" },
    { name: "Vanilla Cake", price: "1700 KSH", image: "img/Birthday/cake5.jpg" },
    { name: "Choclate Cake1", price: "1800 KSH", image: "img/Birthday/cake6.jpg" },
    { name: "Choclate Cake2", price: "1700 KSH", image: "img/Birthday/cake7.jpg" },
    { name: "Black Forest3", price: "1700 KSH", image: "img/Birthday/cake8.jpg" },
    { name: "Red Velvate Cake1", price: "1900 KSH", image: "img/Birthday/cake9.jpg" },
    { name: "Red Velvate2", price: "2500 KSH", image: "img/Birthday/cake10.jpg" },
    { name: "Red Velvate3", price: "1750 KSH", image: "img/Birthday/cake11.jpg" }
    // Add more birthday cakes as needed
];

const breads = [
    { name: "Soft Bread", price: "55 KSH", image: "img/Bread/Bread1.jpg" },
    { name: "White Bread", price: "50 KSH", image: "img/Bread/Bread2.jpg" },
    { name: "French Bread", price: "60 KSH", image: "img/Bread/Bread3.jpg" },
    { name: "Non sliced Bread", price: "50 KSH", image: "img/Bread/Bread4.jpg" },
    { name: "brioche Bread", price: "80 KSH", image: "img/Bread/Bread5.jpg" },
    { name: "Challah Bread", price: "80 KSH", image: "img/Bread/Bread6.jpg" },
    { name: " Low calorie whole wheat bread", price: "50 KSH", image: "img/Bread/Bread7.jpg" },
    { name: "Milk Bread", price: "55 KSH", image: "img/Bread/Bread8.jpg" }
    // Add more bread products as needed
];
const cookies = [
    { name: "Vanilla Cookies", price: "10 KSH", image: "img/Cookies/cookie1.jpg" },
    { name: "Coconut Cookies", price: "10 KSH", image: "img/Cookies/cookie2.jpg" },
    { name: "Ginger Cookies", price: "15 KSH", image: "img/Cookies/cookie3.jpg" },
    { name: "Batter Cookies", price: "20 KSH", image: "img/Cookies/cookie4.jpg" },
    { name: "Cookie 5", price: "15 KSH", image: "img/Cookies/cookie5.jpg" },
    { name: "Cookie 6", price: "10 KSH", image: "img/Cookies/cookie6.jpg" },
    { name: "Cookie 7", price: "10 KSH", image: "img/Cookies/cookie7.jpg" },
    { name: "Cookie 8", price: "10 KSH", image: "img/Cookies/cookie8.jpg" }
    // Add more cookie products as needed
];
const pizzas = [
    { name: "Pizza 1", price: "250 KSH", image: "img/Pizza/pizza1.jpg" },
    { name: "Pizza 2", price: "280 KSH", image: "img/Pizza/pizza2.jpg" },
    { name: "Pizza 3", price: "300 KSH", image: "img/Pizza/pizza3.jpg" },
    { name: "Pizza 4", price: "270 KSH", image: "img/Pizza/pizza4.jpg" }
    // Add more pizza products as needed
];
const weddingcakes = [
    { name: "Wedding Cake 1", price: "Order for prices", image: "img/Wedding/cake1.jpg" },
    { name: "Wedding Cake 2", price: "Order for prices", image: "img/Wedding/cake2.jpg" },
    { name: "Wedding Cake 3", price: "Order for prices", image: "img/Wedding/cake3.jpg" },
    { name: "Wedding Cake 4", price: "Order for prices", image: "img/Wedding/cake4.jpg" },
    { name: "Wedding Cake 5", price: "Order for prices", image: "img/Wedding/cake5.jpg" },
    { name: "Wedding Cake 6", price: "Order for prices", image: "img/Wedding/cake6.jpg" },
    { name: "Wedding Cake 7", price: "Order for prices", image: "img/Wedding/cake7.jpg" },
    { name: "Wedding Cake 8", price: "Order for prices", image: "img/Wedding/cake8.jpg" }
    // Add more wedding cakes as needed
];




// Function to render the product grid
function renderProductGrid(id,array) {
    const productGrid = document.getElementById(id);

    array.forEach((product) => {
        const gridItem = document.createElement("div");
        gridItem.classList.add("grid-item");
        gridItem.id = product.image.replace(/[^a-z0-9]+/gi, "-");

        const productImage = document.createElement("img");
        productImage.src = product.image;
        productImage.alt = product.name;

        const productName = document.createElement("p");
        productName.textContent = product.name;

        const productPrice = document.createElement("p");
        productPrice.textContent = product.price;

        const quantityInput = document.createElement("input");
        quantityInput.type = "number";
        quantityInput.min = 1;
        quantityInput.value = 1;

        const whatsappButton = document.createElement("button");
        whatsappButton.classList.add("button");
        whatsappButton.textContent = "Order on WhatsApp";

              whatsappButton.addEventListener("click", () => {
            const quantity = quantityInput.value;
            const link = `${location.origin}${location.pathname}#${gridItem.id}`;
            const price = parseInt(product.price);
            const total = price ? ` and the price will add up to ${quantity * price} KSH` : ". Kindly share the price";
            const message = `I want ${quantity} ${product.name} please${total}.\n\nSee the cake: ${link}`;
            const phoneNumber = "254712244969";
            const whatsappLink = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

            window.location.href = whatsappLink;
        });

        gridItem.appendChild(productImage);
        gridItem.appendChild(productName);
        gridItem.appendChild(productPrice);
        gridItem.appendChild(quantityInput);
        gridItem.appendChild(whatsappButton);

        productGrid.appendChild(gridItem);
    });
}
// Call the function to render the product grid
renderProductGrid("product-grid-cake",queencakes);
renderProductGrid("product-grid-birthday",birthdaycakes);
renderProductGrid("product-grid-bread",breads);
renderProductGrid("product-grid-cookies",cookies);
renderProductGrid("product-grid-wedding",weddingcakes);
renderProductGrid("product-grid-pizza",pizzas);
window.addEventListener("load", () => {
    const cake = document.getElementById(location.hash.slice(1));
    if (!cake) return;

    cake.style.border = "3px solid #25D366";

    const popup = cake.closest(".modal");
    if (!popup) return;

    $(popup).one("shown.bs.modal", () => {
        cake.scrollIntoView({ block: "center" });
    });

    $(popup).modal("show");
});
