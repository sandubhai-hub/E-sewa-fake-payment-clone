document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const amountInput = document.getElementById('amount-input');
    const totalAmount = document.getElementById('total-amount');
    const availableBalance = document.getElementById('available-balance');
    const recipientId = document.getElementById('recipient-id');
    const confirmButton = document.getElementById('confirm-button');
    const successModal = document.getElementById('success-modal');
    const doneButton = document.getElementById('done-button');
    const backButton = document.querySelector('.back-button');
    
    // Get transaction data from session storage
    const esewaId = sessionStorage.getItem('esewaId') || '9861440203';
    const balance = parseFloat(sessionStorage.getItem('balance')) || 40000.00;
    const transactionAmount = parseFloat(sessionStorage.getItem('transactionAmount')) || 10000.00;
    
    // Set recipient name with first two letters visible and rest masked
    const recipientName = document.getElementById('recipient-name');
    const name = sessionStorage.getItem('recipientName') || 'Bharat Gyawali';
    const maskedName = maskName(name);
    recipientName.textContent = maskedName;
    
    // Add edit button for recipient name
    const editNameBtn = document.createElement('button');
    editNameBtn.innerHTML = '<i class="fas fa-edit"></i>';
    editNameBtn.className = 'edit-name-btn';
    recipientName.parentNode.appendChild(editNameBtn);
    
    // Create name edit container
    const nameEditContainer = document.createElement('div');
    nameEditContainer.className = 'name-edit-container';
    nameEditContainer.style.display = 'none';
    nameEditContainer.innerHTML = `
        <input type="text" id="name-input" value="${name}">
        <button id="save-name-btn">Save</button>
    `;
    recipientName.parentNode.insertBefore(nameEditContainer, recipientName.nextSibling);
    
    // Get the new elements
    const nameInput = document.getElementById('name-input');
    const saveNameBtn = document.getElementById('save-name-btn');
    
    // Add event listeners for name editing
    editNameBtn.addEventListener('click', function() {
        nameEditContainer.style.display = 'block';
        nameInput.focus();
    });
    
    saveNameBtn.addEventListener('click', function() {
        const newName = nameInput.value.trim();
        if (newName) {
            sessionStorage.setItem('recipientName', newName);
            recipientName.textContent = maskName(newName);
            nameEditContainer.style.display = 'none';
        } else {
            alert('Please enter a valid name');
        }
    });
    
    // Set initial values
    recipientId.textContent = `+977${esewaId}`;
    availableBalance.textContent = `NPR ${balance.toFixed(2)}`;
    amountInput.value = transactionAmount;
    totalAmount.textContent = `NPR ${transactionAmount.toFixed(2)}`;
    
    // Update total amount when amount input changes
    amountInput.addEventListener('input', function() {
        const amount = parseFloat(this.value) || 0;
        totalAmount.textContent = `NPR ${amount.toFixed(2)}`;
        
        // Validate amount is greater than 0
        if (amount <= 0) {
            this.setCustomValidity('Please enter a valid amount');
            confirmButton.disabled = true;
            confirmButton.style.opacity = 0.5;
        } else if (amount > balance) {
            this.setCustomValidity('Amount exceeds available balance');
            confirmButton.disabled = true;
            confirmButton.style.opacity = 0.5;
        } else {
            this.setCustomValidity('');
            confirmButton.disabled = false;
            confirmButton.style.opacity = 1;
        }
    });
    
    // Trigger input event to validate initial amount
    amountInput.dispatchEvent(new Event('input'));
    
    // Confirm button functionality
    confirmButton.addEventListener('click', function() {
        const amount = parseFloat(amountInput.value) || 0;
        const message = document.getElementById('message-input').value;
        
        // Validate amount again
        if (amount <= 0) {
            alert('Please enter a valid amount');
            return;
        }
        
        if (amount > balance) {
            alert('Amount exceeds available balance');
            return;
        }
        
        // Process transaction (in a real app, this would be an API call)
        processTransaction(esewaId, amount, message);
    });
    
    // Back button functionality
    backButton.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
    
    // Done button functionality
    doneButton.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
    
    // Mask name function - show first two letters and last name
    function maskName(fullName) {
        const parts = fullName.split(' ');
        if (parts.length < 2) {
            return fullName; // Return as is if no space found
        }
        
        const firstName = parts[0];
        const lastName = parts[parts.length - 1];
        
        // Show first two letters of first name, mask the rest
        let maskedFirstName = '';
        if (firstName.length <= 2) {
            maskedFirstName = firstName;
        } else {
            maskedFirstName = firstName.substring(0, 2) + '*'.repeat(firstName.length - 2);
        }
        
        return `${maskedFirstName} ${lastName}`;
    }
    
    // Function to process transaction
    function processTransaction(recipient, amount, message) {
        // Show loading state
        confirmButton.textContent = 'Processing...';
        confirmButton.disabled = true;
        
        // Simulate API call with timeout
        setTimeout(() => {
            // Generate random transaction ID (format like 13L424H from the image)
            const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            let transactionId = '';
            for (let i = 0; i < 6; i++) {
                transactionId += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            
            // Store transaction data in session storage
            sessionStorage.setItem('transactionId', transactionId);
            sessionStorage.setItem('transactionAmount', amount.toFixed(2));
            
            // Update session storage with new balance
            const newBalance = balance - amount;
            sessionStorage.setItem('balance', newBalance);
            
            // Redirect to success page
            window.location.href = 'success.html';
        }, 2000);
    }
});