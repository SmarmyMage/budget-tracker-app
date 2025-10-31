// searchManager.js
export function searchTransactions(transactions, searchKeyword) {
    if (!searchKeyword) {
        return transactions;
    }

    const lowerCaseKeyword = searchKeyword.toLowerCase();

    // Filter the transactions
    const filteredTransactions = transactions.filter(transaction => {

        const categoryMatch = transaction.category.toLowerCase().includes(lowerCaseKeyword);

        const amountMatch = String(transaction.amount).includes(lowerCaseKeyword);

        return categoryMatch || amountMatch;
    });

    return filteredTransactions;
}

    // Placeholder functionality that allows the app to continue working:
    // TODO: Replace this placeholder logic with code that filters transactions based on the keyword
    // return transactions; // Returns all transactions regardless of the search keyword

/* Refer to the article "Expanding Functionality with Modular Code" under the section "Adding a Keyword Search Feature" for an example of how to implement search within a modular app. The example there closely aligns with the task you're expected to complete.
 */