# 💻 Mini Project: Smart Café Billing System

📝 Project Definition

 📌 Title: Smart Café Billing System
 
 💡 Objective: 
To create a JavaScript-based console and web page application that allows a café to take customer orders, calculate bills, apply discounts, change passwords, and generate a sales report — all using only do…while loops, if-else conditions, and variables (no arrays, no functions). The program should keep running until the user exits.

🧩 Project Tasks 
1. 🍽 Place Order System
 Input: Menu choice from the café menu.
 Logic:
Display the main café menu, featuring 4 items: Coffee (₹50), Tea (₹30), Sandwich (₹80), and Pastry (₹100).
Let customers order multiple items until they select 0.
Keep track of:
Total bill amount
Total items sold
Highest priced item ordered
Lowest priced item ordered
Output Example:
	You ordered Coffee. Price: ₹50  
Current Total: ₹130

2. 🧾 View Bill
 Input: None (uses stored order data).
 Logic:
Calculate:
Subtotal = sum of items
GST = 5% of subtotal
Grand Total = Subtotal + GST

Display in both console.log and on the web page.
Output Example:
	Subtotal: ₹500 
	GST (5%): ₹25  
Grand Total: ₹525

3. 💰 Apply Discount
 Input: None (uses subtotal).
 Logic:
If subtotal > ₹1000 → 20% discount
If subtotal > ₹500 → 10% discount
Else → No discount
Show original bill, discount amount, and final bill.
 Output Example:
	Original: ₹1200  
Discount: ₹240  
Final: ₹960

4. 🔐 Change Café Password
 Input: Old password, new password.
 Logic:
Hardcode default password "1234".
If the old password matches → update the password.
Else → show error.
 Output Example:
	Password changed successfully.  
Or
Incorrect old password.

5. 📊 View Café Report
 Input: None.
 Logic:
Display:
Total items sold
Highest priced item
Lowest priced item
Average item price
 Output Example:
	Total Items Sold: 7  
Highest Price Item: ₹100  
Lowest Price Item: ₹30  
Average Price: ₹65

📚 JavaScript Concepts Covered:
Variables and Data Types
prompt() input and console.log() / document.write() output
Conditional Statements: if, else if, else
do…while loops for menus
Comparison & Logical Operators
String comparisons for password logic

Output:
![PlaceOrder](https://github.com/jinaljain0705/Repetition-Logic/blob/main/Output/PlaceOrder.png)
![Menu](https://github.com/jinaljain0705/Repetition-Logic/blob/main/Output/PlaceOrder.png)
![ViewBill](https://github.com/jinaljain0705/Repetition-Logic/blob/main/Output/PlaceOrder.png)
![ApplyDiscount](https://github.com/jinaljain0705/Repetition-Logic/blob/main/Output/PlaceOrder.png)
![ChangePassword](https://github.com/jinaljain0705/Repetition-Logic/blob/main/Output/PlaceOrder.png)
![CafeReport](https://github.com/jinaljain0705/Repetition-Logic/blob/main/Output/PlaceOrder.png)

