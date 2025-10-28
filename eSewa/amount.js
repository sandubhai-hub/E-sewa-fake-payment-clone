document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const balanceAmount = document.getElementById('balance-amount');
    const amountValue = document.getElementById('amount-value');
    const keypadButtons = document.querySelectorAll('.keypad-button');
    const continueButton = document.getElementById('continue-button');
    const backButton = document.querySelector('.back-button');
    const recipientName = document.getElementById('recipient-name');
    const recipientId = document.getElementById('recipient-id');
    
    // Set initial balance to 40000 NPR
    const initialBalance = 40000.00;
    balanceAmount.textContent = initialBalance.toFixed(2);
    
    // Get recipient data from session storage or use default
    const esewaId = sessionStorage.getItem('esewaId') || '9861440203';
    recipientId.textContent = `+977${esewaId}`;
    
    // Set recipient name with first two letters visible and rest masked
    const storedName = sessionStorage.getItem('recipientName') || 'Bharat Gyawali';
    const maskedName = maskName(storedName);
    recipientName.textContent = maskedName;
    
    // Store the name in session storage for use in confirmation page
    sessionStorage.setItem('recipientName', storedName);
    
    // Name editing functionality
    const editNameBtn = document.getElementById('edit-name-btn');
    const nameEditContainer = document.getElementById('name-edit-container');
    const nameInput = document.getElementById('name-input');
    const saveNameBtn = document.getElementById('save-name-btn');
    
    editNameBtn.addEventListener('click', function() {
        nameInput.value = storedName;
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
    
    // Initialize amount value
    let currentAmount = '00.00';
    
    // Add event listeners to keypad buttons
    keypadButtons.forEach(button => {
        button.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            
            if (value === 'delete') {
                // Handle delete button
                handleDelete();
            } else {
                // Handle number or decimal point
                handleInput(value);
            }
            
            // Update display
            amountValue.textContent = currentAmount;
            
            // Enable/disable continue button based on amount
            updateContinueButtonState();
        });
    });
    
    // Function to update continue button state
    function updateContinueButtonState() {
        const numAmount = parseFloat(currentAmount);
        if (numAmount > 0 && numAmount <= initialBalance) {
            continueButton.disabled = false;
            continueButton.style.opacity = 1;
        } else {
            continueButton.disabled = true;
            continueButton.style.opacity = 0.5;
        }
    }
    
    // Handle input from keypad
    function handleInput(value) {
        // If this is the first input, clear the initial 00.00
        if (currentAmount === '00.00') {
            currentAmount = '';
        }
        
        if (value === '.') {
            // If decimal point is pressed
            if (!currentAmount.includes('.')) {
                // If there's no decimal point yet, add it
                if (currentAmount === '') {
                    currentAmount = '0.';
                } else {
                    currentAmount += '.';
                }
            }
        } else {
            // If number is pressed
            if (currentAmount.includes('.')) {
                // If there's already a decimal point
                const parts = currentAmount.split('.');
                if (parts[1].length < 2) {
                    // Allow only 2 decimal places
                    currentAmount += value;
                }
            } else {
                // No decimal point yet
                currentAmount += value;
            }
        }
        
        // If amount is empty, show 0
        if (currentAmount === '') {
            currentAmount = '0';
        }
    }
    
    // Handle delete button
    function handleDelete() {
        if (currentAmount === '00.00' || currentAmount === '0') {
            return; // Nothing to delete
        }
        
        // Remove last character
        currentAmount = currentAmount.slice(0, -1);
        
        // If all characters are deleted, reset to 0
        if (currentAmount === '' || currentAmount === '0.') {
            currentAmount = '0';
        }
    }
    
    // Format amount with decimal point
    function formatAmount(rawAmount) {
        if (rawAmount === '') {
            return '00.00';
        }
        
        // Format with 2 decimal places
        const numAmount = parseInt(rawAmount) / 100;
        return numAmount.toFixed(2);
    }
    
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
    
    // Continue button functionality
    continueButton.addEventListener('click', function() {
        const amount = parseFloat(currentAmount);
        
        // Validate amount
        if (amount <= 0) {
            alert('Please enter a valid amount');
            return;
        }
        
        if (amount > initialBalance) {
            alert('Amount exceeds available balance');
            return;
        }
        
        // Store amount in session storage
        sessionStorage.setItem('transactionAmount', amount.toFixed(2));
        
        // Proceed to confirmation page
        window.location.href = 'confirmation.html';
    });
    
    // Back button functionality
    backButton.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
    
    // Initially disable continue button
    continueButton.disabled = true;
    continueButton.style.opacity = 0.5;
});