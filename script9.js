const API_URL = "https://fakestoreapi.com/products";

const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartCount = document.getElementById("cartCount");
const statsDiv = document.getElementById("stats");
const loadingDiv = document.getElementById("loading");

let products = [];
let cart = [];

// Fetch Products
fetch(API_URL)
  .then(response => response.json())

  .then(data => {
    products = data;

    displayProducts(products);

    calculateStats(products);

    loadingDiv.innerText = "Products Loaded Successfully";
  })

  .catch(error => {
    console.error(error);
    loadingDiv.innerText = "Failed to Load Products";
  })

  .finally(() => {
    console.log("Fetch Completed");
  });


// Display Products
function displayProducts(productList) {

  productsContainer.innerHTML = "";

  productList.forEach(product => {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}" alt="">
      <h3>${product.title}</h3>
      <p><strong>Price:</strong> $${product.price}</p>
      <p><strong>Category:</strong> ${product.category}</p>
      <p><strong>Rating:</strong> ${product.rating.rate}</p>

      <button class="add-btn" onclick="addToCart(${product.id})">
      Add To Cart
      </button>

      <button class="remove-btn" onclick="removeFromCart(${product.id})">
      Remove
      </button>
    `;

    productsContainer.appendChild(card);
  });
}


// Search Product
searchInput.addEventListener("input", () => {

  const searchText = searchInput.value.toLowerCase();

  let filtered = products.filter(product =>
    product.title.toLowerCase().includes(searchText)
  );

  applyCategoryFilter(filtered);
});


// Category Filter
categoryFilter.addEventListener("change", () => {

  const searchText = searchInput.value.toLowerCase();

  let filtered = products.filter(product =>
    product.title.toLowerCase().includes(searchText)
  );

  applyCategoryFilter(filtered);
});


function applyCategoryFilter(productList) {

  const category = categoryFilter.value;

  if (category === "all") {
    displayProducts(productList);
    return;
  }

  const filteredProducts = productList.filter(product =>
    product.category === category
  );

  displayProducts(filteredProducts);
}


// Product Statistics
function calculateStats(data) {

  const totalProducts = data.length;

  const averagePrice =
    data.reduce((sum, product) => sum + product.price, 0) /
    totalProducts;

  const sortedProducts = [...data].sort(
    (a, b) => a.price - b.price
  );

  const lowestPriceProduct = sortedProducts[0];

  const highestPriceProduct =
    sortedProducts[sortedProducts.length - 1];

  const highestUsingFind = data.find(
    product => product.id === highestPriceProduct.id
  );

  statsDiv.innerHTML = `
      <h2>Product Statistics</h2>

      <p><strong>Total Products:</strong> ${totalProducts}</p>

      <p><strong>Average Price:</strong>
      $${averagePrice.toFixed(2)}</p>

      <p><strong>Highest Price Product:</strong>
      ${highestUsingFind.title} ($${highestUsingFind.price})</p>

      <p><strong>Lowest Price Product:</strong>
      ${lowestPriceProduct.title} ($${lowestPriceProduct.price})</p>
  `;
}


// Add To Cart
function addToCart(id) {

  const product = products.find(item => item.id === id);

  cart.push(product);

  updateCartCount();
}


// Remove From Cart
function removeFromCart(id) {

  const index = cart.findIndex(item => item.id === id);

  if (index !== -1) {
    cart = cart.filter((item, i) => i !== index);
  }

  updateCartCount();
}


// Update Cart Count
function updateCartCount() {
  cartCount.innerText = cart.length;
}



const API =
"https://fakestoreapi.com/products";

const productsContainer =
document.getElementById("products");

const searchInput =
document.getElementById("searchInput");

const categoryFilter =
document.getElementById("categoryFilter");

const cartCount =
document.getElementById("cartCount");

const cartTotal =
document.getElementById("cartTotal");

const loading =
document.getElementById("loading");

const stats =
document.getElementById("stats");

let products = [];
let cart = [];

// FETCH API

fetch(API)

.then(response => response.json())

.then(data => {

    products = data;

    displayProducts(products);

    displayStatistics(products);

    loading.innerHTML =
    "✅ Products Loaded Successfully";
})

.catch(error => {

    loading.innerHTML =
    "❌ Failed To Load Products";

    console.log(error);
})

.finally(() => {

    console.log("Fetch Completed");
});

// DISPLAY PRODUCTS

function displayProducts(items){

    productsContainer.innerHTML = "";

    items.forEach(product => {

        productsContainer.innerHTML += `
        <div class="card">

            <img src="${product.image}">

            <h3>${product.title}</h3>

            <p>
            <strong>Price:</strong>
            $${product.price}
            </p>

            <p>
            <strong>Category:</strong>
            ${product.category}
            </p>

            <p>
            ⭐ ${product.rating.rate}
            </p>

            <button
            class="btn"
            onclick="addToCart(${product.id})">

            Add To Cart
            </button>

        </div>
        `;
    });
}

// SEARCH

searchInput.addEventListener("input",
filterProducts);

// CATEGORY FILTER

categoryFilter.addEventListener("change",
filterProducts);

function filterProducts(){

    let searchValue =
    searchInput.value.toLowerCase();

    let category =
    categoryFilter.value;

    let filtered = products.filter(product => {

        let titleMatch =
        product.title
        .toLowerCase()
        .includes(searchValue);

        let categoryMatch =
        category === "all"
        ||
        product.category === category;

        return titleMatch &&
        categoryMatch;
    });

    displayProducts(filtered);
}

// ADD TO CART

function addToCart(id){

    const product =
    products.find(item =>
    item.id === id);

    cart.push(product);

    updateCart();
}

// REMOVE FROM CART

function removeFromCart(id){

    cart =
    cart.filter(item =>
    item.id !== id);

    updateCart();
}

// UPDATE CART

function updateCart(){

    cartCount.innerText =
    cart.length;

    let total =
    cart.reduce(
        (sum,item)=>
        sum + item.price,
        0
    );

    cartTotal.innerText =
    total.toFixed(2);

    displayCart();
}

// SHOW CART

function displayCart(){

    let oldCart =
    document.getElementById("cartSection");

    if(oldCart){
        oldCart.remove();
    }

    let cartSection =
    document.createElement("div");

    cartSection.id =
    "cartSection";

    cartSection.innerHTML =
    "<h2>Shopping Cart</h2>";

    cart.forEach(item => {

        cartSection.innerHTML += `
        <p>
        ${item.title}
        - $${item.price}

        <button
        class="remove"
        onclick="removeFromCart(${item.id})">

        Remove

        </button>
        </p>
        `;
    });

    document.body.appendChild(
        cartSection
    );
}

// STATISTICS

function displayStatistics(data){

    let totalProducts =
    data.length;

    let averagePrice =
    data.reduce(
        (sum,p)=>
        sum+p.price,
        0
    ) / totalProducts;

    let sorted =
    [...data].sort(
        (a,b)=>
        a.price-b.price
    );

    let lowest =
    sorted[0];

    let highest =
    sorted[sorted.length-1];

    stats.innerHTML = `
    <h2>📊 Product Statistics</h2>

    <p>
    Total Products:
    ${totalProducts}
    </p>

    <p>
    Average Price:
    $${averagePrice.toFixed(2)}
    </p>

    <p>
    Highest Price:
    ${highest.title}
    ($${highest.price})
    </p>

    <p>
    Lowest Price:
    ${lowest.title}
    ($${lowest.price})
    </p>
    `;
}