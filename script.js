let cart = [];
function addToCart(name, price) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {   
      cart[i].quantity = cart[i].quantity + 1;
      showCart();
      return;                                  
    }
  }
  cart.push({ name: name, price: price, quantity: 1 });
  showCart();
}
function removeFromCart(index) {
  cart.splice(index, 1);  
  showCart();
}
function clearCart() {
  cart = [];
  showCart();
}
function showCart() {
  const list = document.getElementById("cart-items");
  const emptyMessage = document.getElementById("empty-message");
  let total = 0;

  list.innerHTML = "";
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const itemTotal = item.price * item.quantity;
    total = total + itemTotal;                    
    list.innerHTML = list.innerHTML +
      "<li>" +
        "<span>" + item.name + " × " + item.quantity + " = ₹" + itemTotal + "</span>" +
        "<button class='remove-button' onclick='removeFromCart(" + i + ")'>Remove</button>" +
      "</li>";
  }
  document.getElementById("total").textContent = total;
  if (cart.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }
}
showCart();
