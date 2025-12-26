// Customer Database Application
// Store and retrieve customer payment details

// Initialize - Load existing data
let customers = JSON.parse(localStorage.getItem('customers')) || [];

// DOM Elements
const customerForm = document.getElementById('customerForm');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const resultsContainer = document.getElementById('resultsContainer');
const allCustomersContainer = document.getElementById('allCustomersContainer');
const showAllBtn = document.getElementById('showAllBtn');
const messageDiv = document.getElementById('message');

// Add Customer
customerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const customerName = document.getElementById('customerName').value.trim();
    const accountNumber = document.getElementById('accountNumber').value.trim();
    const ifscCode = document.getElementById('ifscCode').value.trim().toUpperCase();
    
    // Validate
    if (!customerName || !accountNumber || !ifscCode) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Check if customer already exists
    const existingCustomer = customers.find(c => 
        c.accountNumber === accountNumber && c.ifscCode === ifscCode
    );
    
    if (existingCustomer) {
        showMessage('Customer with this account number and IFSC code already exists!', 'error');
        return;
    }
    
    // Add customer
    const newCustomer = {
        id: Date.now(),
        customerName,
        accountNumber,
        ifscCode,
        createdAt: new Date().toISOString()
    };
    
    customers.push(newCustomer);
    saveCustomers();
    
    showMessage('Customer added successfully!', 'success');
    customerForm.reset();
    
    // Clear results if showing
    resultsContainer.innerHTML = '<p class="placeholder-text">Search for a customer to see their details here...</p>';
});

// Search Customer
function searchCustomers(query) {
    if (!query || !query.trim()) {
        resultsContainer.innerHTML = '<p class="placeholder-text">Search for a customer to see their details here...</p>';
        return;
    }
    
    const searchTerm = query.trim().toLowerCase();
    const results = customers.filter(customer => 
        customer.customerName.toLowerCase().includes(searchTerm) ||
        customer.accountNumber.toLowerCase().includes(searchTerm) ||
        customer.ifscCode.toLowerCase().includes(searchTerm)
    );
    
    if (results.length === 0) {
        resultsContainer.innerHTML = '<p class="no-results">No customers found matching your search.</p>';
        return;
    }
    
    displayCustomers(results, resultsContainer);
}

// Search button click
searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const query = searchInput.value;
    searchCustomers(query);
});

// Search on Enter key
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchCustomers(searchInput.value);
    }
});

// Clear search
clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    resultsContainer.innerHTML = '<p class="placeholder-text">Search for a customer to see their details here...</p>';
});

// Show All Customers
showAllBtn.addEventListener('click', () => {
    if (customers.length === 0) {
        allCustomersContainer.innerHTML = '<p class="no-results">No customers in database yet. Add your first customer above!</p>';
        return;
    }
    
    displayCustomers(customers, allCustomersContainer);
});

// Display Customers
function displayCustomers(customerList, container) {
    container.innerHTML = '';
    
    customerList.forEach(customer => {
        const customerCard = document.createElement('div');
        customerCard.className = 'customer-card';
        customerCard.innerHTML = `
            <h3>${escapeHtml(customer.customerName)}</h3>
            <div class="customer-detail">
                <label>Account Number:</label>
                <span id="acc-${customer.id}">${escapeHtml(customer.accountNumber)}</span>
                <button class="copy-btn" onclick="copyToClipboard('acc-${customer.id}', event)">Copy</button>
            </div>
            <div class="customer-detail">
                <label>IFSC Code:</label>
                <span id="ifsc-${customer.id}">${escapeHtml(customer.ifscCode)}</span>
                <button class="copy-btn" onclick="copyToClipboard('ifsc-${customer.id}', event)">Copy</button>
            </div>
            <button class="delete-btn" onclick="deleteCustomer(${customer.id})">Delete Customer</button>
        `;
        container.appendChild(customerCard);
    });
}

// Copy to Clipboard
function copyToClipboard(elementId, event) {
    const element = document.getElementById(elementId);
    if (!element) {
        console.error('Element not found:', elementId);
        return;
    }
    
    const text = element.textContent.trim();
    
    // Fallback for older browsers
    const copyToClipboardFallback = (text) => {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            return true;
        } catch (err) {
            console.error('Fallback copy failed:', err);
            return false;
        } finally {
            document.body.removeChild(textArea);
        }
    };
    
    // Try modern clipboard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showCopyFeedback(event);
        }).catch(err => {
            console.error('Clipboard API failed, trying fallback:', err);
            if (copyToClipboardFallback(text)) {
                showCopyFeedback(event);
            } else {
                alert('Failed to copy to clipboard. Please copy manually: ' + text);
            }
        });
    } else {
        // Use fallback for browsers without clipboard API
        if (copyToClipboardFallback(text)) {
            showCopyFeedback(event);
        } else {
            alert('Failed to copy to clipboard. Please copy manually: ' + text);
        }
    }
}

// Show copy feedback
function showCopyFeedback(event) {
    if (!event || !event.target) {
        return;
    }
    
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'Copied!';
    btn.style.background = '#28a745';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '#17a2b8';
    }, 2000);
}

// Delete Customer
function deleteCustomer(id) {
    if (confirm('Are you sure you want to delete this customer?')) {
        customers = customers.filter(c => c.id !== id);
        saveCustomers();
        
        // Refresh displays
        if (searchInput.value.trim()) {
            searchCustomers(searchInput.value);
        } else {
            resultsContainer.innerHTML = '<p class="placeholder-text">Search for a customer to see their details here...</p>';
        }
        
        if (allCustomersContainer.innerHTML !== '') {
            if (customers.length === 0) {
                allCustomersContainer.innerHTML = '<p class="no-results">No customers in database yet. Add your first customer above!</p>';
            } else {
                displayCustomers(customers, allCustomersContainer);
            }
        }
        
        showMessage('Customer deleted successfully', 'success');
    }
}

// Save to LocalStorage
function saveCustomers() {
    localStorage.setItem('customers', JSON.stringify(customers));
}

// Show Message
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    
    setTimeout(() => {
        messageDiv.className = 'message';
    }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Make functions globally available for onclick handlers
window.copyToClipboard = copyToClipboard;
window.deleteCustomer = deleteCustomer;

