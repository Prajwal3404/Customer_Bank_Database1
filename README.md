# Customer Payment Database

A simple, elegant web application to store and retrieve customer payment details (Account Number and IFSC Code) for RTGS transactions.

## Features

- ✅ **Add Customers**: Store customer name, account number, and IFSC code
- 🔍 **Search**: Quickly find customers by name, account number, or IFSC code
- 📋 **View All**: See all stored customers at once
- 📋 **Copy to Clipboard**: One-click copy for account numbers and IFSC codes
- 🗑️ **Delete**: Remove customers when needed
- 💾 **Auto-Save**: All data is automatically saved in your browser

## How to Use

1. **Open the Application**:
   - Simply open `index.html` in your web browser (Chrome, Safari, Firefox, etc.)
   - You can double-click the file or right-click and select "Open with" → your browser

2. **Add a Customer**:
   - Fill in the customer name, account number, and IFSC code
   - Click "Save Customer"
   - The customer will be saved automatically

3. **Search for a Customer**:
   - Type in the search box (you can search by name, account number, or IFSC code)
   - Click "Search" or press Enter
   - Results will appear below

4. **Copy Details**:
   - Click the "Copy" button next to any account number or IFSC code
   - The text will be copied to your clipboard

5. **View All Customers**:
   - Click "Show All Customers" to see all stored customers

6. **Delete a Customer**:
   - Click "Delete Customer" on any customer card
   - Confirm the deletion

## Data Storage

- All data is stored locally in your browser using localStorage
- Your data stays on your computer and is not sent anywhere
- Data persists even after closing the browser

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Safari
- Firefox
- Edge

## Notes

- The application prevents duplicate entries (same account number + IFSC code)
- IFSC codes are automatically converted to uppercase
- All fields are required when adding a customer

