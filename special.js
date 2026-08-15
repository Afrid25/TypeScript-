"use strict";
function calculateTax(amount, taxRate) {
    if (amount === "string") {
        amount = parseFloat(amount);
    }
    return amount * taxRate;
}
const myTax = calculateTax(100, 0.5);
console.log(myTax);
