
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        if(username === "" || password === ""){

            alert("Please enter your username and password.");

            return;

        }

        localStorage.setItem("username", username);

        window.location.href = "home.html";

    });

}


const userGreeting = document.getElementById("usernameDisplay");

if(userGreeting){

    const user = localStorage.getItem("username") || "Guest";

    userGreeting.innerHTML = "Hello, " + user + " 👋";

}


let quantity = 1;
const basePrice = 150;

function updateTotal(){

    let addonTotal = 0;

    const cheese = document.getElementById("cheese");
    const fries = document.getElementById("fries");
    const drink = document.getElementById("drink");

    if(cheese && cheese.checked){

        addonTotal += 30;

    }

    if(fries && fries.checked){

        addonTotal += 60;

    }

    if(drink && drink.checked){

        addonTotal += 40;

    }

    const total = (basePrice + addonTotal) * quantity;

    const totalPrice = document.getElementById("totalPrice");

    if(totalPrice){

        totalPrice.innerHTML = "₱" + total;

    }

}


function increase(){

    quantity++;

    const qty = document.getElementById("qty");

    if(qty){

        qty.innerHTML = quantity;

    }

    updateTotal();

}

function decrease(){

    if(quantity > 1){

        quantity--;

        const qty = document.getElementById("qty");

        if(qty){

            qty.innerHTML = quantity;

        }

        updateTotal();

    }

}


const cheese = document.getElementById("cheese");
const fries = document.getElementById("fries");
const drink = document.getElementById("drink");

if(cheese){

    cheese.addEventListener("change", updateTotal);

}

if(fries){

    fries.addEventListener("change", updateTotal);

}

if(drink){

    drink.addEventListener("change", updateTotal);

}

function addToCart(){

    alert("Item added to cart!");

    window.location.href = "success.html";

}


function trackOrder(){

    alert("Your food is being prepared! 🍔");

}

// ==========================
// INITIALIZE
// ==========================

updateTotal();