const cartList = [];
const productNameInput = document.getElementById("product-name-input");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");
const productQuantity = document.getElementById('product-quantity');

let totalPrice = 0;

// Function to add item to cart
function addItemToCart() {
  let item = productNameInput.value;
  if (item === "") {
    console.log("Please enter an item");
  } else {
    let list = document.createElement("li");
    let removeBtn = document.createElement("button");
    let itemCount = productQuantity.value;
    console.log(itemCount)
    // console.log(productPriceInput.value);
    list.innerText = item + ' ' + '$' + productPriceInput.value + ' ';
    removeBtn.innerText = "remove item";
    cart.appendChild(list);
    cart.appendChild(itemCount);
    list.appendChild(removeBtn);
    console.log(cart);
    removeBtn.addEventListener("click", removeItem);
    productNameInput.value = "";
    itemCount.value ='';
  }
}

// Click: add item
addProductButton.addEventListener("click", function () {
  addItemToCart();
  productPriceInput.value = '';
});

// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item
function removeItem(event) {
  let item = event.target.closest("li");
  // let price = parseFloat(item.dataset.price);
  // updateTotalPrice(-price);
  item.remove();
  // console.log(event);
}
