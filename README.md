### How did you dynamically create and append new elements to the DOM?
I used `document.createElement()` to create new list items and buttons in JavaScript, then appended them to the cart using `appendChild()`. Each product is added as a new `<li>` element with a corresponding remove button, allowing items to appear in the cart immediately without reloading the page.

### What steps did you take to ensure accurate updates to the total price?
I calculated each item’s total cost using the product price and quantity, then updated a running `totalPrice` variable through a dedicated `updateTotalPrice()` function. I also stored each item’s total cost using a `data-price` attribute on the `<li>` so the correct amount could be subtracted when an item was removed.

### How did you handle invalid input for product name or price?
I checked for empty item name and price before allowing an item to be added and displayed an alert if the input was invalid. This prevented empty or incomplete items from being added to the cart and affecting the total.

### What challenges did you face when implementing the remove functionality?
The main challenge was keeping the total price accurate when removing items. Initially, removing an item caused `NaN` errors because the item’s price was not being stored. I resolved this by saving the item’s total cost in a `data-price` attribute on the list item and subtracting that value from the total when the item was removed.