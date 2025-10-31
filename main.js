// main.js (updated)
import { addTransaction } from './data/dataManager.js';
import { renderTransactions } from './ui/uiManager.js';
import { filterTransactionsByType } from './features/filterManager.js';
import { searchTransactions } from './features/searchManager.js';
import { sortTransactions } from './features/sortManager.js';

// Event listener for adding a new transaction

document.getElementById('transaction-form').addEventListener('submit', event => {
    event.preventDefault();

    const amountInput = document.getElementById('amount-input');
    const categoryInput = document.getElementById('category-input');
    const typeInput = document.querySelector('input[name="transaction-type"]:checked');

    const amount = parseFloat(amountInput.value.trim());
    const category = categoryInput.value.trim();
    const type = typeInput.value;

    if (amount && category && type) {
        addTransaction({ amount, category, type });
        renderTransactions();

        // Reset form fields
        amountInput.value = '';
        categoryInput.value = '';
        typeInput.checked = false;
        amountInput.focus();
    }
});

// TODO: Add event listeners for search input, filter select, and sort select here
// Example: document.getElementById('search-input').addEventListener('input', renderTransactionsWithFilters);
document.getElementById('search-input').addEventListener('input', renderTransactionsWithFilters);
document.getElementById('filter-select').addEventListener('change', renderTransactionsWithFilters);
document.getElementById('sort-select').addEventListener('change', renderTransactionsWithFilters);

// Hint: The renderTransactionsWithFilters function should apply the search, filter, and sort logic together.
// TODO: Implement renderTransactionsWithFilters function here
function renderTransactionsWithFilters() {
    // Example hint: Combine filterTransactionsByType(), searchTransactions(), and sortTransactions() here.
    // Example:
    // let filteredTransactions = filterTransactionsByType(filter);
    // filteredTransactions = ... [searchTransactions]
    // filteredTransactions = ... [sortTransactions]
    // renderTransactions(filteredTransactions);
    let filteredTransactions = filterTransactionsByType(document.getElementById('filter-select').value);
    filteredTransactions = searchTransactions(filteredTransactions, document.getElementById('search-input').value);
    filteredTransactions = sortTransactions(filteredTransactions, document.getElementById('sort-select').value);
    renderTransactions(filteredTransactions);
}

renderTransactions(); // Initial render
