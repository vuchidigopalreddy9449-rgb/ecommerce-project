let cart = 0;

async function loadProducts() {
    const res = await fetch("http://localhost:5000/api/products");
    const products = await res.json();

    const container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <h4>₹${product.price}</h4>
            <button class="cartBtn">Add To Cart</button>
        `;

        card.querySelector(".cartBtn").addEventListener("click", () => {
            addToCart(product.name);
        });

        container.appendChild(card);
    });
}

function addToCart(name) {
    cart++;

    document.getElementById("cartCount").textContent = cart;

    alert(name + " added to cart");
}

loadProducts();