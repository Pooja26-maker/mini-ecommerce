// Product data
const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Headphones", price: 2000 },
  { id: 3, name: "Smartphone", price: 25000 },
  { id: 4, name: "Keyboard", price: 1500 }
];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");

// Load cart from LocalStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Render products
function displayProducts(productArray) {
  productList.innerHTML = "";

  productArray.forEach(product => {
    const productDiv = document.createElement("div");
    productDiv.className = "product";

    productDiv.innerHTML = `
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button aria-label="Add ${product.name} to cart">Add to Cart</button>
    `;

    productDiv.querySelector("button").addEventListener("click", () => {
      addToCart(product);
    });

    productList.appendChild(productDiv);
  });
}

// Add to cart
function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Update cart count
function updateCartCount() {
  cartCount.textContent = `Cart: ${cart.length}`;
}

// Search filter
searchInput.addEventListener("input", (e) => {
  const searchValue = e.target.value.toLowerCase();
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchValue)
  );
  displayProducts(filteredProducts);
});

// Initial load
updateCartCount();
displayProducts(products);
