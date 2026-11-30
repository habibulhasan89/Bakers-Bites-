/* Bakers Bites JavaScript
   This file handles website behaviour only. Page content is written in HTML.
*/

var shopInfo = {
    whatsapp: "923XXXXXXXXX", // Replace with your WhatsApp number. Use country code, without + or spaces.
    phone: "+92 300 0000000",
    email: "hello@bakersbites.com",
    address: "Shop 1, Main Boulevard, Karachi, Pakistan",
    hours: "Every day, 9:00 AM to 10:00 PM",
    offerDays: 1
};

var products = [
    {
        "id": 1,
        "name": "Vanilla Birthday Cake",
        "group": "cake",
        "cat": "birthday",
        "price": 1800,
        "img": "1578985545062-69928b1d9587",
        "tag": "Popular",
        "desc": "Soft vanilla sponge with smooth, creamy frosting."
    },
    {
        "id": 2,
        "name": "Chocolate Fudge Cake",
        "group": "cake",
        "cat": "chocolate",
        "price": 2200,
        "img": "1606313564200-e75d5e30476c",
        "tag": "",
        "desc": "Rich chocolate sponge layered with chocolate fudge."
    },
    {
        "id": 3,
        "name": "Elegant Wedding Cake",
        "group": "cake",
        "cat": "wedding",
        "price": 6500,
        "img": "1535254973040-607b474cb50d",
        "tag": "Special",
        "desc": "A multi-layer cake for unforgettable celebrations."
    },
    {
        "id": 4,
        "name": "Custom Designer Cake",
        "group": "cake",
        "cat": "custom",
        "price": 3500,
        "img": "1464349095431-e9a21285b5f3",
        "tag": "",
        "desc": "A personalized cake created around your idea."
    },
    {
        "id": 5,
        "name": "Rose Anniversary Cake",
        "group": "cake",
        "cat": "anniversary",
        "price": 2900,
        "img": "1519741497674-611481863552",
        "tag": "",
        "desc": "Elegant cake with fresh cream and rose decoration."
    },
    {
        "id": 6,
        "name": "Chocolate Cupcakes",
        "group": "cake",
        "cat": "cupcake",
        "price": 900,
        "img": "1571115177098-24ec42ed204d",
        "tag": "",
        "desc": "Mini cakes topped with creamy chocolate frosting."
    },
    {
        "id": 7,
        "name": "Strawberry Cheesecake",
        "group": "cake",
        "cat": "cheesecake",
        "price": 2600,
        "img": "1565958011703-44f9829ba187",
        "tag": "New",
        "desc": "Creamy baked cheesecake with strawberry topping."
    },
    {
        "id": 8,
        "name": "Gold Truffle Premium Cake",
        "group": "cake",
        "cat": "premium",
        "price": 4500,
        "img": "1578985545062-69928b1d9587",
        "tag": "Premium",
        "desc": "Dark chocolate truffle with a gold-dusted finish."
    },
    {
        "id": 9,
        "name": "Rainbow Kids Cake",
        "group": "cake",
        "cat": "kids",
        "price": 2400,
        "img": "1535141192574-5d4897c12636",
        "tag": "",
        "desc": "Colourful and fun, perfect for birthday parties."
    },
    {
        "id": 10,
        "name": "Winter Caramel Cake",
        "group": "cake",
        "cat": "seasonal",
        "price": 2700,
        "img": "1517433670267-08bbd4be890f",
        "tag": "Seasonal",
        "desc": "Salted caramel layers, baked for the cold season."
    },
    {
        "id": 11,
        "name": "Chocolate Truffle Cake",
        "group": "cake",
        "cat": "chocolate",
        "price": 2800,
        "img": "1578985545062-69928b1d9587",
        "tag": "",
        "desc": "Deep chocolate flavor with a smooth truffle finish."
    },
    {
        "id": 12,
        "name": "Vanilla Cream Cupcakes",
        "group": "cake",
        "cat": "cupcake",
        "price": 850,
        "img": "1519869325930-281384150729",
        "tag": "",
        "desc": "Soft vanilla cupcakes with a creamy topping."
    },
    {
        "id": 13,
        "name": "White Bread",
        "group": "bakery",
        "cat": "bread",
        "price": 180,
        "img": "1509440159596-0249088772ff",
        "tag": "",
        "desc": "Soft and fresh white bakery bread."
    },
    {
        "id": 14,
        "name": "Garlic Bread",
        "group": "bakery",
        "cat": "bread",
        "price": 250,
        "img": "1608198093002-ad4e0054841c",
        "tag": "",
        "desc": "Crusty bread with garlic and butter."
    },
    {
        "id": 15,
        "name": "Butter Croissant",
        "group": "bakery",
        "cat": "croissant",
        "price": 220,
        "img": "1555507036-ab1f4038808a",
        "tag": "Popular",
        "desc": "Flaky, buttery and crispy croissant."
    },
    {
        "id": 16,
        "name": "Chocolate Donut",
        "group": "bakery",
        "cat": "donut",
        "price": 180,
        "img": "1551024506-0bccd828d307",
        "tag": "",
        "desc": "Fresh donut covered with chocolate."
    },
    {
        "id": 17,
        "name": "Cream Donut",
        "group": "bakery",
        "cat": "donut",
        "price": 170,
        "img": "1550617931-e17a7b70dce2",
        "tag": "",
        "desc": "Soft donut filled with vanilla cream."
    },
    {
        "id": 18,
        "name": "Chocolate Chip Cookies",
        "group": "bakery",
        "cat": "cookie",
        "price": 350,
        "img": "1499636136210-6f4ee915583e",
        "tag": "",
        "desc": "Crunchy cookies loaded with chocolate chips."
    },
    {
        "id": 19,
        "name": "Vanilla Pastry",
        "group": "bakery",
        "cat": "pastry",
        "price": 200,
        "img": "1486427944299-d1955d23e34d",
        "tag": "",
        "desc": "Soft vanilla pastry with delicious cream."
    },
    {
        "id": 20,
        "name": "Blueberry Muffin",
        "group": "bakery",
        "cat": "muffin",
        "price": 230,
        "img": "1571115177098-24ec42ed204d",
        "tag": "",
        "desc": "Moist muffin full of blueberries."
    },
    {
        "id": 21,
        "name": "Fudgy Brownies",
        "group": "bakery",
        "cat": "brownie",
        "price": 250,
        "img": "1606313564200-e75d5e30476c",
        "tag": "",
        "desc": "Rich and fudgy chocolate brownies."
    },
    {
        "id": 22,
        "name": "Classic Tiramisu Cup",
        "group": "bakery",
        "cat": "dessert",
        "price": 450,
        "img": "1517433670267-08bbd4be890f",
        "tag": "",
        "desc": "Coffee-soaked layers with mascarpone cream."
    },
    {
        "id": 23,
        "name": "Chicken Patties",
        "group": "bakery",
        "cat": "savory",
        "price": 150,
        "img": "1549931319-a545dcf3bc73",
        "tag": "",
        "desc": "Flaky pastry filled with seasoned chicken."
    }
];

var cakeCategories = [
    ["birthday", "Birthday Cakes"], ["wedding", "Wedding Cakes"],
    ["chocolate", "Chocolate Cakes"], ["custom", "Customized Cakes"],
    ["anniversary", "Anniversary Cakes"], ["cupcake", "Cupcakes"],
    ["cheesecake", "Cheesecakes"], ["premium", "Premium Cakes"],
    ["kids", "Kids' Cakes"], ["seasonal", "Seasonal Cakes"]
];

var bakeryCategories = [
    ["bread", "Fresh Bread"], ["croissant", "Croissants"],
    ["donut", "Donuts"], ["cookie", "Cookies"],
    ["pastry", "Pastries"], ["muffin", "Muffins"],
    ["brownie", "Brownies"], ["dessert", "Desserts"],
    ["cupcake", "Cupcakes"], ["savory", "Savory Items"]
];

function $(selector, parent) {
    return (parent || document).querySelector(selector);
}

function $$(selector, parent) {
    return Array.from((parent || document).querySelectorAll(selector));
}

function photo(id, width) {
    return "https://images.unsplash.com/photo-" + id + "?w=" + (width || 700) + "&q=80";
}

function rs(amount) {
    return "Rs. " + Number(amount).toLocaleString();
}

function isEmail(text) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
}

function findProduct(id) {
    return products.find(function (product) {
        return product.id === Number(id);
    });
}

function getSizes(product) {
    if (product.cat === "cupcake") {
        return [["Box of 6", 1], ["Box of 12", 1.9]];
    }
    if (product.group === "cake") {
        return [["1 lb", 1], ["2 lb", 1.8], ["3 lb", 2.6]];
    }
    return [["Single", 1], ["Box of 6", 5.5]];
}

function getPrice(product, sizeName) {
    var sizes = getSizes(product);
    var multiplier = sizes[0][1];

    sizes.forEach(function (size) {
        if (size[0] === sizeName) {
            multiplier = size[1];
        }
    });

    return Math.round(product.price * multiplier);
}

/* Mobile navigation */
function setupMobileMenu() {
    var button = $("#toggle");
    var nav = $("#navbar");

    if (!button || !nav) return;

    button.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("active");
        button.textContent = isOpen ? "✕" : "☰";
        button.setAttribute("aria-expanded", isOpen);
    });

    $$("a", nav).forEach(function (link) {
        link.addEventListener("click", function () {
            nav.classList.remove("active");
            button.textContent = "☰";
            button.setAttribute("aria-expanded", "false");
        });
    });
}

/* Header scroll appearance */
function setupHeaderScroll() {
    var header = $(".main-header");
    if (!header) return;

    function checkScroll() {
        header.classList.toggle("scrolled", window.scrollY > 60);
    }

    window.addEventListener("scroll", checkScroll);
    checkScroll();
}

/* Hero slider */
function setupSlider() {
    var slides = $$(".slide");
    var dots = $$(".dot");
    if (!slides.length || !dots.length) return;

    var current = 0;
    var timer;

    function showSlide(index) {
        slides[current].classList.remove("active");
        dots[current].classList.remove("active");
        current = (index + slides.length) % slides.length;
        slides[current].classList.add("active");
        dots[current].classList.add("active");
    }

    function startTimer() {
        clearInterval(timer);
        timer = setInterval(function () {
            showSlide(current + 1);
        }, 4500);
    }

    $(".next").addEventListener("click", function () {
        showSlide(current + 1);
        startTimer();
    });

    $(".prev").addEventListener("click", function () {
        showSlide(current - 1);
        startTimer();
    });

    dots.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
            showSlide(index);
            startTimer();
        });
    });

    startTimer();
}

/* Shopping cart storage and controls */
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("bb_cart")) || [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem("bb_cart", JSON.stringify(cart));
    } catch (error) {
        // The page remains usable if browser storage is unavailable.
    }
    updateCartCount();
}

function updateCartCount() {
    var badge = $("#cartCount");
    if (!badge) return;

    var total = getCart().reduce(function (sum, line) {
        return sum + line.qty;
    }, 0);

    badge.textContent = total;
    badge.hidden = total === 0;
}

function showToast(message) {
    var toast = $("#toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.setAttribute("role", "status");
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2200);
}

function addToCart(id, quantity, sizeName) {
    var product = findProduct(id);
    if (!product) return;

    quantity = quantity || 1;
    sizeName = sizeName || getSizes(product)[0][0];

    var cart = getCart();
    var existingItem = cart.find(function (line) {
        return line.id === product.id && line.size === sizeName;
    });

    if (existingItem) {
        existingItem.qty += quantity;
    } else {
        cart.push({ id: product.id, size: sizeName, qty: quantity });
    }

    saveCart(cart);
    showToast(product.name + " added to cart");
}

function openWhatsApp(message) {
    if (shopInfo.whatsapp.indexOf("X") !== -1) {
        alert("Please add your WhatsApp number at the top of script.js before using this feature.");
        return false;
    }

    window.open("https://wa.me/" + shopInfo.whatsapp + "?text=" + encodeURIComponent(message), "_blank");
    return true;
}

document.addEventListener("click", function (event) {
    var addButton = event.target.closest("[data-add]");
    if (addButton) {
        addToCart(addButton.dataset.add);
    }
});

/* Shop pages: filter and sort the HTML product cards already on each page */
function setupShopPage() {
    var grid = $("#shopGrid");
    if (!grid) return;

    var chips = $("#chips");
    var search = $("#shopSearch");
    var sort = $("#shopSort");
    var cards = $$(".cake-product", grid);
    var selectedCategory = new URLSearchParams(location.search).get("cat") || "all";

    function showProducts() {
        var words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
        var visibleCount = 0;

        cards.forEach(function (card) {
            var categoryMatches = selectedCategory === "all" || card.dataset.cat === selectedCategory;
            var searchMatches = words.every(function (word) {
                return card.dataset.search.indexOf(word) !== -1;
            });

            var shouldShow = categoryMatches && searchMatches;
            card.hidden = !shouldShow;
            if (shouldShow) visibleCount++;
        });

        $$(".chip", chips).forEach(function (chip) {
            chip.classList.toggle("active", chip.dataset.cat === selectedCategory);
        });

        var sortedCards = cards.slice();
        if (sort.value === "low") {
            sortedCards.sort(function (a, b) { return Number(a.dataset.price) - Number(b.dataset.price); });
        } else if (sort.value === "high") {
            sortedCards.sort(function (a, b) { return Number(b.dataset.price) - Number(a.dataset.price); });
        } else if (sort.value === "name") {
            sortedCards.sort(function (a, b) { return a.dataset.name.localeCompare(b.dataset.name); });
        }

        sortedCards.forEach(function (card) { grid.appendChild(card); });
        $("#shopCount").textContent = visibleCount + (visibleCount === 1 ? " item" : " items");
        $("#shopEmpty").hidden = visibleCount > 0;
    }

    chips.addEventListener("click", function (event) {
        var chip = event.target.closest(".chip");
        if (!chip) return;
        selectedCategory = chip.dataset.cat;
        showProducts();
    });

    search.addEventListener("input", showProducts);
    $("#shopSearchBtn").addEventListener("click", showProducts);
    sort.addEventListener("change", showProducts);

    var validCategory = cards.some(function (card) { return card.dataset.cat === selectedCategory; });
    if (selectedCategory !== "all" && !validCategory) selectedCategory = "all";
    showProducts();
}

/* Product details page */
function setupDetailsPage() {
    var detail = $("#detail");
    if (!detail) return;

    var productId = new URLSearchParams(location.search).get("id");
    var product = findProduct(productId);

    if (!product) {
        $("#detailName").textContent = "Product not found";
        $("#detailDescription").textContent = "Please browse our products and choose an item.";
        $("#dAdd").disabled = true;
        return;
    }

    document.title = product.name + " | Bakers Bites";
    $("#detailCrumb").textContent = product.name;
    $("#detailImage").src = photo(product.img, 1000);
    $("#detailImage").alt = product.name;
    $("#detailCategory").textContent = product.cat.toUpperCase();
    $("#detailName").textContent = product.name;
    $("#detailDescription").textContent = product.desc + " Baked fresh in small batches. Please order a day ahead for custom messages or designs.";

    var sizeSelect = $("#dSize");
    sizeSelect.innerHTML = "";
    getSizes(product).forEach(function (size) {
        var option = document.createElement("option");
        option.value = size[0];
        option.textContent = size[0];
        sizeSelect.appendChild(option);
    });

    var quantity = 1;

    function updateDetails() {
        $("#dQty").textContent = quantity;
        $("#dPrice").textContent = rs(getPrice(product, sizeSelect.value) * quantity);
    }

    sizeSelect.addEventListener("change", updateDetails);
    $("#dMinus").addEventListener("click", function () {
        if (quantity > 1) quantity--;
        updateDetails();
    });
    $("#dPlus").addEventListener("click", function () {
        if (quantity < 20) quantity++;
        updateDetails();
    });
    $("#dAdd").addEventListener("click", function () {
        addToCart(product.id, quantity, sizeSelect.value);
    });

    updateDetails();


}

/* Cart page: the visible cart depends on the customer's saved cart data */
function setupCartPage() {
    var cartItems = $("#cartItems");
    if (!cartItems) return;

    var emptyCart = $("#emptyCart");
    var summary = $("#cartSummary");
    var total = 0;

    function showCart() {
        var cart = getCart();
        var rows = "";
        total = 0;

        if (cart.length === 0) {
            emptyCart.hidden = false;
            cartItems.hidden = true;
            summary.hidden = true;
            return;
        }

        emptyCart.hidden = true;
        cartItems.hidden = false;
        summary.hidden = false;

        cart.forEach(function (line, index) {
            var product = findProduct(line.id);
            if (!product) return;

            var unitPrice = getPrice(product, line.size);
            var lineTotal = unitPrice * line.qty;
            total += lineTotal;

            rows += '<div class="cart-row">' +
                '<img src="' + photo(product.img, 200) + '" alt="' + product.name + '">' +
                '<div class="cart-name"><a href="product-details.html?id=' + product.id + '">' + product.name + '</a>' +
                '<small>' + line.size + ' · ' + rs(unitPrice) + ' each</small></div>' +
                '<span class="qty"><button type="button" data-change="' + index + '" data-by="-1" aria-label="Decrease">−</button>' +
                '<output>' + line.qty + '</output><button type="button" data-change="' + index + '" data-by="1" aria-label="Increase">+</button></span>' +
                '<strong>' + rs(lineTotal) + '</strong>' +
                '<button type="button" class="remove" data-remove="' + index + '" aria-label="Remove ' + product.name + '">✕</button></div>';
        });

        cartItems.innerHTML = rows;
        $("#cartSubtotal").textContent = rs(total);
        $("#cartTotal").textContent = rs(total);
    }

    cartItems.addEventListener("click", function (event) {
        var cart = getCart();
        var changeButton = event.target.closest("[data-change]");
        var removeButton = event.target.closest("[data-remove]");

        if (changeButton) {
            var line = cart[Number(changeButton.dataset.change)];
            line.qty = Math.max(1, Math.min(20, line.qty + Number(changeButton.dataset.by)));
            saveCart(cart);
            showCart();
        }

        if (removeButton) {
            cart.splice(Number(removeButton.dataset.remove), 1);
            saveCart(cart);
            showCart();
        }
    });

    $("#checkout").addEventListener("click", function () {
        var cart = getCart();
        var message = "Hello Bakers Bites! I would like to place this order:\n";

        cart.forEach(function (line) {
            var product = findProduct(line.id);
            message += "- " + line.qty + " x " + product.name + " (" + line.size + ") = " +
                rs(getPrice(product, line.size) * line.qty) + "\n";
        });

        message += "Total: " + rs(total) + "\nPlease confirm availability and delivery.";
        openWhatsApp(message);
    });

    showCart();
}

/* Home page countdown and newsletter form */
function startCountdown() {
    var countdown = $("#countdown");
    if (!countdown) return;

    var target = new Date();
    target.setDate(target.getDate() + shopInfo.offerDays);
    target.setHours(0, 0, 0, 0);

    function twoDigits(number) { return String(number).padStart(2, "0"); }

    function tick() {
        var left = target - new Date();
        if (left <= 0) {
            countdown.style.display = "none";
            $("#offer-message").style.display = "block";
            return;
        }
        $("#hours").textContent = twoDigits(Math.floor(left / 3600000));
        $("#minutes").textContent = twoDigits(Math.floor((left % 3600000) / 60000));
        $("#seconds").textContent = twoDigits(Math.floor((left % 60000) / 1000));
    }

    tick();
    setInterval(tick, 1000);
}

function setupHomePage() {
    var form = $("#newsForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var note = $("#newsNote");

        if (isEmail($("#newsEmail").value.trim())) {
            note.textContent = "Thanks! We'll keep you posted.";
            note.className = "note ok";
            form.reset();
        } else {
            note.textContent = "Please enter a valid email address.";
            note.className = "note bad";
        }
    });

    startCountdown();
}

/* Contact form validation and WhatsApp message */
function setupContactPage() {
    var form = $("#contactForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        var name = $("#cName");
        var email = $("#cEmail");
        var phone = $("#cPhone");
        var message = $("#cMsg");
        var allGood = true;

        function check(input, isValid, errorText) {
            input.nextElementSibling.textContent = isValid ? "" : errorText;
            if (!isValid) allGood = false;
        }

        check(name, name.value.trim().length >= 2, "Please enter your name.");
        check(email, isEmail(email.value.trim()), "Please enter a valid email.");
        check(message, message.value.trim().length >= 10, "Message must be at least 10 characters.");

        if (!allGood) return;

        var text = "Hello Bakers Bites! I'm " + name.value.trim() + " (" + email.value.trim();
        if (phone.value.trim()) text += ", " + phone.value.trim();
        text += ").\n" + message.value.trim();

        if (openWhatsApp(text)) {
            $("#formNote").textContent = "Opening WhatsApp so you can send your message.";
            form.reset();
        }
    });
}

/* Replace broken image icons with a simple branded fallback */
document.addEventListener("error", function (event) {
    var image = event.target;
    if (image.tagName === "IMG" && !image.dataset.failed) {
        image.dataset.failed = "yes";
        image.src = "data:image/svg+xml;utf8," + encodeURIComponent(
            "<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'>" +
            "<rect width='100%' height='100%' fill='#00452a'/>" +
            "<text x='50%' y='50%' fill='#efbe04' font-size='28' font-family='Arial' text-anchor='middle'>Bakers Bites</text></svg>"
        );
    }
}, true);

/* Start the features that belong to the current page */
document.addEventListener("DOMContentLoaded", function () {
    setupMobileMenu();
    setupHeaderScroll();
    setupSlider();
    updateCartCount();

    var page = document.body.dataset.page;
    if (page === "home") setupHomePage();
    if (page === "cakes" || page === "bakery" || page === "products") setupShopPage();
    if (page === "details") setupDetailsPage();
    if (page === "cart") setupCartPage();
    if (page === "contact") setupContactPage();
});


// Location Popup
const locationPopup = document.getElementById("locationPopup");

const currentLocationBtn = document.getElementById("currentLocationBtn");
const manualLocationBtn = document.getElementById("manualLocationBtn");

const manualLocation = document.getElementById("manualLocation");
const locationMessage = document.getElementById("locationMessage");

// Check previously selected location
window.addEventListener("load", function () {

    const savedLocation = localStorage.getItem("customerLocation");

    if (savedLocation) {
        locationPopup.style.display = "none";
    } else {
        locationPopup.style.display = "flex";
    }

});

// Get Current Location
currentLocationBtn.addEventListener("click", function () {

    if (!navigator.geolocation) {
        locationMessage.textContent =
            "Location is not supported by your browser.";
        return;
    }

    locationMessage.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const locationData = {
                latitude: latitude,
                longitude: longitude
            };

            localStorage.setItem(
                "customerLocation",
                JSON.stringify(locationData)
            );

            locationMessage.textContent = "Location selected successfully!";

            locationPopup.style.display = "none";

        },

        function (error) {

            locationMessage.textContent =
                "Unable to access location. Please allow permission or enter manually.";

        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }

    );

});

// Manual Location
manualLocationBtn.addEventListener("click", function () {

    const address = manualLocation.value.trim();

    if (address === "") {
        locationMessage.textContent =
            "Please enter your delivery location.";
        return;
    }

    localStorage.setItem("customerLocation", address);

    locationPopup.style.display = "none";

});
