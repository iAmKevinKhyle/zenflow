export const normalizeTransactions = (rawTransactions) => {
  return rawTransactions.map((tx) => {
    const isPayout = tx.type === 'payout' || tx.type === 'withdrawal';
    
    return {
      id: tx._id,
      // Parse the externalRef (e.g., "PAYOUT-BDO Unibank-1111" -> "BDO Unibank")
      displayLabel: isPayout 
        ? tx.externalRef?.split('-')[1] || "Withdrawal" 
        : "Booking Service",
      subLabel: isPayout 
        ? `Ref: ${tx.externalRef?.split('-')[2] || tx._id.slice(-6)}` 
        : `Booking ID: ${tx._id.slice(-6)}`,
      
      date: new Date(tx.createdAt).toLocaleDateString('en-PH', { 
        month: 'short', 
        day: 'numeric' 
      }),
      
      method: isPayout ? "Bank Transfer" : "Wallet",
      
      // Math: Payouts are deductions (-), Payments are additions (+)
      displayAmount: isPayout ? -Math.abs(tx.amount) : tx.amount,
      
      status: tx.status.charAt(0).toUpperCase() + tx.status.slice(1), // capitalize
      rawType: tx.type,
      rawStatus: tx.status
    };
  });
};