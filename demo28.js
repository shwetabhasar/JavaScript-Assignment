/**class ATM {
#balance = 6000;
withdraw(amount) {
if (amount > this.#balance) console.log("Not enough money");
else {
this.#balance -= amount;
console.log("Money left:", this.#balance);
}
}
}
const a = new ATM();
a.withdraw(70000);
a.withdraw(6000);
**/





class ShoppingCart {
  // Private variables
  #price = 500;
  #quantity = 0;

  
  addProduct(quantity) {
    if (quantity > 0) {
      this.#quantity += quantity;
      console.log(`${quantity} product(s) added. Total quantity: ${this.#quantity}`);
    } else {
      console.log("Enter a valid quantity");
    }
  }

  
  removeProduct(quantity) {
      if (quantity > 0 && quantity <= this.#quantity) {
      this.#quantity -= quantity;
      console.log(`${quantity} product(s) removed. Total quantity: ${this.#quantity}`);
    } else {
      console.log("Invalid quantity to remove");
    }
  }

  
  calculateTotal() {
    const total = this.#price * this.#quantity;
    console.log(`Total amount: ₹${total}`);
    return total;
  }
}
const cart = new ShoppingCart();

cart.addProduct(5);      
cart.removeProduct(2);   
cart.calculateTotal();   
cart.removeProduct(10);