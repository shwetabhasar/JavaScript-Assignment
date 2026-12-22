let rupees = 14000;

function transanction(amount) {

    try {

        console.log("Begins");

        if (amount <= 0) {
            throw new Error("Wrong amount");
        }

        if (amount > rupees) {
            throw new Error("Balance is Low");
        }

        rupees = rupees - amount;

        console.log("collect your cash");
        console.log("Your Amount:", rupees);

    }
    catch (error) {

        console.log("Notice:", error.message);

    }
    finally {

        console.log("Thanks You See You Again");

    }
}

transanction(4000);
transanction(18000);
transanction(6000);