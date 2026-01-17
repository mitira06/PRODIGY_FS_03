let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Added to cart");
}

function updateCartCount() {
  let el = document.getElementById("cartCount");
  if (el) el.innerText = cart.length;
}

updateCartCount();

/* CART PAGE */
if (document.getElementById("cartItems")) {
  let total = 0;
  let div = document.getElementById("cartItems");
  div.innerHTML = "";

  cart.forEach(item => {
    div.innerHTML += `
      <div class="cart-item">
        <span>${item.name}</span>
        <span>₹${item.price}</span>
      </div>`;
    total += item.price;
  });

  document.getElementById("total").innerText = total;
}

function checkout() {
  alert("Order placed successfully!");
  localStorage.clear();
  window.location.href = "index.html";
}
