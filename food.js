
const foods = [
    {
        id: 1,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 199,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
        id: 2,
        name: "Veg Burger",
        category: "Burger",
        price: 99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 3,
        name: "French Fries",
        category: "Snacks",
        price: 79,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
        id: 4,
        name: "Sandwich",
        category: "Snacks",
        price: 129,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
    },
    {
        id: 5,
        name: "Pasta",
        category: "Snacks",
        price: 149,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
        id: 6,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 89,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    },
    {
        id: 7,
        name: "Cold Coffee",
        category: "Drinks",
        price: 79,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },
    {
        id: 8,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 249,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
    },
    {
        id: 9,
        name: "Chicken Burger",
        category: "Burger",
        price: 179,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600"
    }
];

let cart = [];

try {
    const savedCart = JSON.parse(localStorage.getItem("foodCart"));

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(function(item) {
            return foods.some(function(food) {
                return food.id === item.id;
            }) && Number.isInteger(item.quantity) && item.quantity > 0;
        });
    }
} catch (error) {
    cart = [];
}

const foodContainer = document.getElementById("foodContainer");
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalAmount = document.getElementById("totalAmount");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutSection = document.getElementById("checkoutSection");
const checkoutForm = document.getElementById("checkoutForm");

let activeCategory = "All";

// Display Food
function displayFoods() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredFoods = foods.filter(function(food) {
        const matchesSearch = food.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    foodContainer.innerHTML = "";

    if (filteredFoods.length === 0) {
        foodContainer.innerHTML = "<p>No food found!</p>";
        return;
    }

    filteredFoods.forEach(function(food) {
        foodContainer.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <h3>${food.name}</h3>
                <p class="category-name">${food.category}</p>
                <p class="price">₹${food.price}</p>

                <button onclick="addToCart(${food.id})">
                    Add to Cart +
                </button>
            </div>
        `;
    });
}

// Add to Cart
function addToCart(id) {
    const selectedFood = foods.find(function(food) {
        return food.id === id;
    });

    const existingItem = cart.find(function(item) {
        return item.id === id;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: selectedFood.id,
            name: selectedFood.name,
            price: selectedFood.price,
            quantity: 1
        });
    }

    updateCart();
}

// Increase Quantity
function increaseQuantity(id) {
    const item = cart.find(function(food) {
        return food.id === id;
    });

    if (item) {
        item.quantity++;
        updateCart();
    }
}

// Decrease Quantity
function decreaseQuantity(id) {
    const item = cart.find(function(food) {
        return food.id === id;
    });

    if (item) {
        if (item.quantity > 1) {
            item.quantity--;
        } else {
            removeItem(id);
            return;
        }

        updateCart();
    }
}

// Remove Food
function removeItem(id) {
    cart = cart.filter(function(food) {
        return food.id !== id;
    });

    updateCart();
}

// Update Cart
function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p class='empty-cart'>Your cart is empty!</p>";
    }

    cart.forEach(function(item) {
        total += item.price * item.quantity;
        totalQuantity += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <strong>${item.name}</strong>
                <span>₹${item.price}</span>

                <div class="quantity-controls">
                    <button onclick="decreaseQuantity(${item.id})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQuantity(${item.id})">+</button>
                </div>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    cartCount.innerText = totalQuantity;
    totalAmount.innerText = `Total: ₹${total}`;

    localStorage.setItem("foodCart", JSON.stringify(cart));
}

// Search
searchInput.addEventListener("input", displayFoods);

// Category Filter
categoryFilter.addEventListener("change", function() {
    activeCategory = categoryFilter.value;

    document.querySelectorAll(".category-card").forEach(function(button) {
        button.classList.toggle(
            "active",
            button.dataset.category === activeCategory
        );
    });

    displayFoods();
});

// Category Cards
document.querySelectorAll(".category-card").forEach(function(button) {
    button.addEventListener("click", function() {
        activeCategory = button.dataset.category;

        categoryFilter.value = activeCategory;

        document.querySelectorAll(".category-card").forEach(function(card) {
            card.classList.remove("active");
        });

        button.classList.add("active");

        displayFoods();

        document.getElementById("menu").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Cart Button
cartBtn.addEventListener("click", function() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
});

// Checkout Button
checkoutBtn.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    checkoutSection.classList.add("show");

    checkoutSection.scrollIntoView({
        behavior: "smooth"
    });
});

// Place Order
checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const customerName = document.getElementById("customerName").value;

    alert("Thank you " + customerName + "! Your order has been placed successfully.");

    cart = [];

    localStorage.removeItem("foodCart");

    updateCart();

    checkoutForm.reset();

    checkoutSection.classList.remove("show");

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });
});

// Start Website
displayFoods();
updateCart();
