const cartList = [];
const productNameInput = document.getElementById("product-name-input");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");
const productQuantity = document.getElementById("product-quantity");

let totalPrice = 0;

// Function to add item to cart
function addItemToCart() {
  let item = productNameInput.value;
  if (item === "" || productPriceInput.value === '') {
    alert("Please enter an item and price");
  } else {
    let list = document.createElement("li");
    let removeBtn = document.createElement("button");
    let itemCount = productQuantity.value;
    let totalCost = itemCount * productPriceInput.value;
    list.dataset.price = totalCost;

    updateTotalPrice(totalCost);
    // totalPriceSpan.innerText = totalCost;
    // console.log(totalCost);
    // console.log(totalPriceSpan);
    list.innerText =
      "Product Quantity: " +
      itemCount +
      " Item: " +
      item +
      " Price: " +
      " $" +
      productPriceInput.value +
      " ";
    removeBtn.innerText = "remove item";
    cart.appendChild(list);
    list.appendChild(removeBtn);

    removeBtn.addEventListener("click", removeItem);
    productNameInput.value = "";
  }
}

// Click: add item
addProductButton.addEventListener("click", function () {
  addItemToCart();
  productPriceInput.value = "";
  productQuantity.value = "";
});

// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item
function removeItem(event) {
  let item = event.target.closest("li");
  let price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
  // console.log(event);
}
