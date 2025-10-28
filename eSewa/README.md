# eSewa Transaction Demo

## Overview
This is a demo project that simulates the eSewa money transfer interface and functionality. It includes:

- A send money page that matches the eSewa interface
- Transaction amount validation (must be over NPR 10,000)
- eSewa ID input and validation
- Transaction confirmation page
- Success modal with transaction details

## Features

1. **Send Money Interface**
   - Balance display (set to NPR 40,000)
   - Recent transfers display
   - eSewa ID input field
   - Mobile Number/Email Address tabs

2. **Transaction Validation**
   - Ensures amount is over NPR 10,000
   - Validates eSewa ID is a number
   - Checks if amount exceeds available balance

3. **Confirmation Page**
   - Transaction details display
   - Amount input with validation
   - Optional message field
   - Payment method selection

4. **Success Modal**
   - Transaction confirmation
   - Generated transaction ID
   - Date and time stamp
   - Receipt details

## How to Run

1. Simply open the `index.html` file in a web browser
2. Enter an eSewa ID (default is 9861440203)
3. Click the PROCEED button
4. On the confirmation page, enter an amount (minimum NPR 10,000)
5. Click CONFIRM & PAY to process the transaction
6. View the success modal with transaction details

## Technical Details

This demo is built using:
- HTML5
- CSS3
- JavaScript (ES6)

No server-side processing is implemented as this is a frontend demo only. In a real application, API calls would be made to process the transactions.