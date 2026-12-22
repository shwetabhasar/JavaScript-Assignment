
let balance = 5000;

function withdraw(amount) {
    try {
        console.log("Welcome to ATM Machine");

        if (amount <= 0) {
            throw new Error("Please enter a valid amount.");
        }

        if (amount > balance) {
            throw new Error("Insufficient balance!");
        }

        balance = balance - amount;

        console.log("Withdrawal successful!");
        console.log("Withdrawn Amount: Rs." + amount);
        console.log("Remaining Balance: Rs." + balance);

    } catch (error) {
        console.log("Error: " + error.message);

    } finally {
        console.log("Thank you for using ATM!");
    }
}

// Function call
withdraw(399);













