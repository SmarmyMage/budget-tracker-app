// filterManager.js
// Handles filtering transactions based on the selected type (Income or Expense).
import { getTransactions } from './dataManager.js';
export function filterTransactionsByType(type) {
    const allTransactions = getTransactions();

    if (!type || (type !== 'Income' && type !== 'Expense')) {
        return allTransactions; // Return all transactions if no valid type is specified
    }

    return allTransactions.filter(transaction => transaction.type === type);
}

/* Check the section "Filtering by Transaction Type" in the article "Building Modular Apps with ES6" for detailed guidance on setting up filtering functionality using a modular approach. */