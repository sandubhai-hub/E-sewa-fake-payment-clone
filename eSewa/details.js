document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const transactionDate = document.getElementById('transaction-date');
    const detailAmount = document.getElementById('detail-amount');
    const amountNegative = document.querySelector('.amount-negative');
    const detailCode = document.getElementById('detail-code');
    const detailProcessedBy = document.getElementById('detail-processed-by');
    const detailPurpose = document.getElementById('detail-purpose');
    const detailReceiverName = document.getElementById('detail-receiver-name');
    const detailReceiverId = document.getElementById('detail-receiver-id');
    const detailRemarks = document.getElementById('detail-remarks');
    const detailInitiator = document.getElementById('detail-initiator');
    const doneButton = document.getElementById('done-button');
    const issueButton = document.getElementById('issue-button');
    const backButton = document.querySelector('.back-button');
    const balanceDisplay = document.querySelector('.balance-info h2');
    
    // Get transaction data from session storage
    const amount = sessionStorage.getItem('transactionAmount') || '1.00';
    const receiverName = sessionStorage.getItem('recipientName') || 'Bhagawati Gyawali';
    const receiverId = sessionStorage.getItem('esewaId') || '9861440203';
    const txnId = sessionStorage.getItem('transactionId') || '13L424H';
    const processedBy = '9763453235'; // This would come from the API in a real app
    const purpose = 'Bill sharing'; // This would come from the API in a real app
    const remarks = 'Ggg'; // This would come from the API in a real app
    const initiatorName = 'Sandesh Paudel'; // This would come from the API in a real app
    
    // Get current balance from session storage
    let balance = parseFloat(sessionStorage.getItem('balance') || '40000');
    
    // Set values
    detailAmount.textContent = amount.replace('.00', '');
    amountNegative.textContent = amount;
    detailCode.textContent = txnId;
    detailProcessedBy.textContent = processedBy;
    detailPurpose.textContent = purpose;
    detailReceiverName.textContent = receiverName;
    detailReceiverId.textContent = receiverId;
    detailRemarks.textContent = remarks;
    detailInitiator.textContent = initiatorName;
    
    // Update balance display
    balanceDisplay.textContent = `NPR ${balance.toFixed(2)}`;
    
    // Set transaction date
    const now = new Date();
    const options = { 
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true
    };
    const formattedDate = now.toLocaleDateString('en-US', options)
        .replace(',', '')
        .replace(/\//g, '-');
    transactionDate.textContent = formattedDate;
    
    // Done button functionality
    doneButton.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
    
    // Issue button functionality
    issueButton.addEventListener('click', function() {
        alert('Issue reporting feature will be implemented in the future.');
    });
    
    // Back button functionality
    backButton.addEventListener('click', function() {
        window.location.href = 'success.html';
    });
});