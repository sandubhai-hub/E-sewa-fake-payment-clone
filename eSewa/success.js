document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const transactionAmount = document.getElementById('transaction-amount');
    const recipientName = document.getElementById('recipient-name');
    const transactionDate = document.getElementById('transaction-date');
    const transactionId = document.getElementById('transaction-id');
    const doneButton = document.getElementById('done-button');
    const backButton = document.querySelector('.back-button');
    const copyButton = document.querySelector('.copy-button');
    const viewDetailsLink = document.querySelector('.details-link');
    
    // Get transaction data from session storage
    const amount = sessionStorage.getItem('transactionAmount') || '1.00';
    const name = sessionStorage.getItem('recipientName') || 'Bhagawati Gyawali';
    
    // Set values
    transactionAmount.textContent = amount;
    recipientName.textContent = name;
    
    // Generate transaction ID if not in session storage
    const txnId = sessionStorage.getItem('transactionId') || '13L424H';
    transactionId.textContent = txnId;
    
    // Set current date and time
    const now = new Date();
    const options = { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric',
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true
    };
    const formattedDate = now.toLocaleDateString('en-US', options)
        .replace(',', '')
        .toUpperCase();
    transactionDate.textContent = formattedDate;
    
    // Copy transaction ID to clipboard
    copyButton.addEventListener('click', function() {
        navigator.clipboard.writeText(txnId)
            .then(() => {
                // Show feedback
                copyButton.innerHTML = '<i class="fas fa-check"></i>';
                setTimeout(() => {
                    copyButton.innerHTML = '<i class="far fa-copy"></i>';
                }, 2000);
            })
            .catch(err => {
                console.error('Failed to copy: ', err);
            });
    });
    
    // View Details link functionality
    viewDetailsLink.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'details.html';
    });
    
    // Done button functionality
    doneButton.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
    
    // Back button functionality
    backButton.addEventListener('click', function() {
        window.history.back();
    });
});