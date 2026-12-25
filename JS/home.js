
const productsGrid = document.getElementById("productsGrid");

// Store all products here
let products = [];

// Read products from the text file
async function loadProducts() {

    try {
        const response = await fetch("../Products.txt");

        if (!response.ok) {
            throw new Error("Unable to load products file");
        }

        const data = await response.text();

        // Convert text into an array of products
        products = data.trim().split("\n").map(line => {
            const values = line.split(",").map(value => value.trim());
            return {
                id: Number(values[0]),
                name: values[1],
                category: values[2],
                brand: values[3],
                price: Number(values[4]),
                rating: Number(values[5])
            };

        });

        // Display products
        displayProducts(products);

    }
    catch (error) {
        console.error("Error:", error);
        productsGrid.innerHTML = "<p>Unable to load products.</p>";
    }
}


// Display products in the grid
function displayProducts(productList) {

    productsGrid.innerHTML = "";

    if (productList.length === 0) {
        productsGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.forEach(product => {

        // Create product card
        const card = document.createElement("div");
        card.classList.add("product-card");

        // Product image
        const image = document.createElement("img");

        image.src = `../images/products/${product.category}/${product.id}.jpg`;
        image.alt = product.name;

        // Product name
        const name = document.createElement("h3");
        name.textContent = product.name;

        // Brand
        const brand = document.createElement("p");
        brand.textContent = product.brand;

        // Price
        const price = document.createElement("p");
        price.textContent = `PKR ${product.price.toLocaleString("en-PK")}`;

        // Rating
        const rating = document.createElement("p");
        rating.textContent = `⭐ ${product.rating}/10`;


        // Add to cart button
        const addToCart = document.createElement("button");
        addToCart.textContent = "Add to cart";
        addToCart.classList.add("add-to-cart");


        // Quantity container
        const quantityContainer = document.createElement("div");
        quantityContainer.classList.add("quantity-container");

        // Minus button
        const minusBtn = document.createElement("button");
        minusBtn.textContent = "-";

        // Quantity
        const quantity = document.createElement("span");
        quantity.textContent = "1";

        // Plus button
        const plusBtn = document.createElement("button");
        plusBtn.textContent = "+";

        // Initial quantity
        let count = 1;

        // Increase quantity
        plusBtn.addEventListener("click", () => {
            count++;
            quantity.textContent = count;
        });

        // Decrease quantity
        minusBtn.addEventListener("click", () => {
            if (count > 1) {
                count--;
                quantity.textContent = count;
            }
        });


        // Add elements to quantity container
        quantityContainer.appendChild(minusBtn);
        quantityContainer.appendChild(quantity);
        quantityContainer.appendChild(plusBtn);


        // Add elements to card
        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(brand);
        card.appendChild(price);
        card.appendChild(rating);
        card.appendChild(addToCart);
        card.appendChild(quantityContainer);


        // Add card to grid
        productsGrid.appendChild(card);

    });

}


// Load products when page loads
loadProducts();