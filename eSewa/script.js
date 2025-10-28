document.addEventListener('DOMContentLoaded', function() {
    // Set initial balance (over 10,000 NPR as requested)
    const balanceAmount = document.getElementById('balance-amount');
    const initialBalance = 40000.00; // Setting to 40,000 NPR as shown in the image
    balanceAmount.textContent = initialBalance.toFixed(2);

    // Tab switching functionality
    const tabs = document.querySelectorAll('.option-tab');
    const indicator = document.querySelector('.active-tab-indicator');

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Move the indicator
            indicator.style.transform = `translateX(${index * 100}%)`;
        });
    });

    // Proceed button functionality
    const proceedButton = document.getElementById('proceed-button');
    const esewaIdInput = document.getElementById('esewa-id');

    proceedButton.addEventListener('click', function() {
        const esewaId = esewaIdInput.value.trim();
        const balance = parseFloat(balanceAmount.textContent);

        // Validate eSewa ID
        if (!esewaId) {
            alert('Please enter an eSewa ID');
            return;
        }

        // Validate that ID is a number
        if (!/^\d+$/.test(esewaId)) {
            alert('eSewa ID must be a number');
            return;
        }

        // Validate balance is over 10,000 NPR
        if (balance < 10000) {
            alert('Your balance must be at least NPR 10,000 to proceed with the transaction');
            return;
        }

        // Proceed to transaction confirmation page
        // For demo purposes, we'll store the data and redirect to a confirmation page
        sessionStorage.setItem('esewaId', esewaId);
        sessionStorage.setItem('balance', balance);
        
        // Redirect to amount page
        window.location.href = 'amount.html';
    });

    // Refresh balance functionality
    const refreshIcon = document.querySelector('.refresh-icon');
    refreshIcon.addEventListener('click', function() {
        // Simulate refreshing balance (for demo purposes)
        refreshIcon.classList.add('rotating');
        
        setTimeout(() => {
            // Keep the balance fixed at 40000 NPR
            balanceAmount.textContent = initialBalance.toFixed(2);
            refreshIcon.classList.remove('rotating');
        }, 1000);
    });

    // Add rotating animation for refresh icon
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .rotating {
            animation: rotate 1s linear infinite;
        }
    `;
    document.head.appendChild(style);

    // Back button functionality
    const backButton = document.querySelector('.back-button');
    backButton.addEventListener('click', function() {
        // For demo purposes, just show an alert
        alert('Back button clicked. In a real app, this would navigate back.');
    });
});