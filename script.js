document.getElementById("runBtn").addEventListener("click", function () {
            let choice;
            let coffeeCount = 0, teaCount = 0, sandwichCount = 0, pastryCount = 0;
            let totalBill = 0;
            let highestPrice = 0, lowestPrice = 0;
            let subtotal = 0, gst = 0, grandTotal = 0;
            let discount = 0, finalBill = 0;
            let password = "1234";
            let outputText = "";

            do {
                choice = prompt(
                    " Café Menu: \n" +
                    "1. Place Order \n" +
                    "2. View Bill \n" +
                    "3. Apply Discount \n" +
                    "4. Change Café Password \n" +
                    "5. View Café Report \n" +
                    "0. Exit \n" +
                    "Enter your choice:"
                );

                if (choice == 1) {
                    let orderChoice;
                    do {
                        orderChoice = prompt(
                            "Menu: \n" +
                            "1. Coffee ($50) \n" +
                            "2. Tea ($30) \n" +
                            "3. Sandwich ($80) \n" +
                            "4. Pastry ($100) \n" +
                            "0. Done Ordering \n" +
                            "Enter your choice:"
                        );

                        if (orderChoice == 1) {
                            totalBill += 50;
                            coffeeCount++;
                            if (highestPrice < 50) highestPrice = 50;
                            if (lowestPrice == 0 || lowestPrice > 50) lowestPrice = 50;
                            outputText += "You ordered Coffee. Price: $50 \n Current Total: $" + totalBill + " \n";
                        }
                        else if (orderChoice == 2) {
                            totalBill += 30;
                            teaCount++;
                            if (highestPrice < 30) highestPrice = 30;
                            if (lowestPrice == 0 || lowestPrice > 30) lowestPrice = 30;
                            outputText += "You ordered Tea. Price: $30 \n Current Total: $" + totalBill + " \n";
                        }
                        else if (orderChoice == 3) {
                            totalBill += 80;
                            sandwichCount++;
                            if (highestPrice < 80) highestPrice = 80;
                            if (lowestPrice == 0 || lowestPrice > 80) lowestPrice = 80;
                            outputText += "You ordered Sandwich. Price: $80 \n Current Total: $" + totalBill + " \n";
                        }
                        else if (orderChoice == 4) {
                            totalBill += 100;
                            pastryCount++;
                            if (highestPrice < 100) highestPrice = 100;
                            if (lowestPrice == 0 || lowestPrice > 100) lowestPrice = 100;
                            outputText += "You ordered Pastry. Price: $100 \n Current Total: $" + totalBill + " \n";
                        }

                    } while (orderChoice != 0);
                }
                else if (choice == 2) {
                    subtotal = totalBill;
                    gst = subtotal * 0.05;
                    grandTotal = subtotal + gst;
                    outputText += "Subtotal: $" + subtotal + " \n GST (5%): $" + gst.toFixed(2) + " \n Grand Total: $" + grandTotal.toFixed(2) + " \n";
                }
                else if (choice == 3) {
                    if (subtotal > 1000) {
                        discount = subtotal * 0.20;
                    } else if (subtotal > 500) {
                        discount = subtotal * 0.10;
                    } else {
                        discount = 0;
                    }
                    finalBill = subtotal - discount;
                    outputText += "Original: $" + subtotal + " \n Discount: $" + discount + " \n Final: $" + finalBill + " \n";
                }
                else if (choice == 4) {
                    let oldPass = prompt("Enter old password:");
                    if (oldPass === password) {
                        let newPass = prompt("Enter new password:");
                        password = newPass;
                        outputText += "Password changed successfully. \n";
                    } else {
                        outputText += "Incorrect old password. \n";
                    }
                }
                else if (choice == 5) {
                    let totalItems = coffeeCount + teaCount + sandwichCount + pastryCount;
                    let avgPrice = totalItems > 0 ? (totalBill / totalItems).toFixed(2) : 0;
                    outputText += "Total Items Sold: " + totalItems + " \n Highest Price Item: $" + highestPrice + " \n Lowest Price Item: $" + lowestPrice + " \n Average Price: $" + avgPrice + " \n";
                }

                document.getElementById("output").textContent = outputText;
                console.log(outputText);

            } while (choice != 0);
        });
