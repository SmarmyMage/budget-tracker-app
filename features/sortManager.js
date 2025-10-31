// sortManager.js
// Handles sorting transactions by category or amount.
export function sortTransactions(transactions, sortOption) {
    const sortedTransactions = [...transactions];

    if (sortOption === 'Category') {
        sortedTransactions.sort((a, b) => {
            const categoryA = a.Category.toUpperCase();
            const categoryB = b.Category.toUpperCase();
            if (categoryA < categoryB) {
                return -1;
            }
            if (categoryA > categoryB) {
                return 1;
            }
            return 0;
        });
    } else if (sortOption === 'Amount') {
        sortedTransactions.sort((a, b) => a.Amount - b.Amount);
    }
    return sortedTransactions;
}

/* The section "Sorting Tasks by Priority" in "Building Modular Apps with ES6" offers an example that can help you understand how to implement sorting. This logic can be adapted for sorting transactions by category or amount in the Budget Tracker app. */