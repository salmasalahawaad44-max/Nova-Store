let prices = [79, 120, 55, 35, 799, 95, 60, 350, 40];

let quantities = [0, 0, 0, 0, 0, 0, 0, 0, 0];

function increase(index) {

    quantities[index]++;

    document.getElementById("qty" + index).innerHTML = quantities[index];

    document.getElementById("total" + index).innerHTML =
        quantities[index] * prices[index];

    totalPrice();
}

function decrease(index) {

    if (quantities[index] > 0) {

        quantities[index]--;

        document.getElementById("qty" + index).innerHTML = quantities[index];

        document.getElementById("total" + index).innerHTML =
            quantities[index] * prices[index];

        totalPrice();
    }
}

function totalPrice() {

    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        total += quantities[i] * prices[i];
    }

    document.getElementById("grandTotal").innerHTML = total;
}
function checkout() {

    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        total += quantities[i] * prices[i];
    }

    if (total == 0) {
        alert("Your cart is empty!");
    } else {
        alert("Purchase completed successfully!\n\nTotal: $" + total);
    }
}