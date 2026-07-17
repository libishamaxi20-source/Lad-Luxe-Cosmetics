function addToCart(name, price, image) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price,
        image: image
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " has been added to your cart!");
}

function loadCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cartItems");

    let total = 0;

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<h3 style='text-align:center;'>🛒 Your cart is empty.</h3>";

        document.getElementById("total").innerText = "0";

        return;
    }

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
        <div class="cart-item" style="display:flex;justify-content:space-between;align-items:center;padding:20px;border-bottom:1px solid #ddd;">

            <div style="display:flex;align-items:center;gap:20px;">

                <img src="${item.image}"
                     alt="${item.name}"
                     width="90"
                     height="90"
                     style="border-radius:15px;object-fit:cover;box-shadow:0 4px 10px rgba(0,0,0,0.15);">

                <div>

                    <h3 style="color:#9b3658;">${item.name}</h3>

                    <p style="font-size:18px;color:#d96b92;font-weight:bold;">
                        ₹${item.price}
                    </p>

                </div>

            </div>

            <button onclick="removeItem(${index})">
                Remove
            </button>

        </div>
        `;

    });

    document.getElementById("total").innerText = total;
}

function removeItem(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    loadCart();
}

function checkout(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length===0){

        alert("Your cart is empty!");

    }else{

        window.location.href="checkout.html";

    }

}

function searchProducts(){

    let input = document.getElementById("searchInput").value.toLowerCase();

    let cards = document.getElementsByClassName("card");

    for(let i=0;i<cards.length;i++){

        let product = cards[i].getElementsByTagName("h2")[0].innerText.toLowerCase();

        if(product.includes(input)){

            cards[i].style.display = "block";

        }else{

            cards[i].style.display = "none";

        }

    }

}

window.onload = function(){

    loadCart();

};