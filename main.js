// main.js (updated)
import { addTransaction } from './data/dataManager.js';
import { renderTransactions } from './ui/uiManager.js';
import { filterTransactionsByType } from './data/filterManager.js';
import { sortTransactionsByAmount, sortTransactionsByDate } from './data/sortManager.js';
import { searchTransactionsByQuery } from './data/searchManager.js';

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
    let transactions = getTransactions();s

    const searchQuery = document.getElementById('search-input').value.trim();
    if (searchQuery) {
        transactions = searchTransactionsByQuery(transactions, searchQuery);
    }

    const filterType = document.getElementById('filter-select').value;
    if (filterType !== 'all') {
        transactions = filterTransactionsByType(transactions, filterType);
    }

    const sortOption = document.getElementById('sort-select').value;
    if (sortOption === 'amount-asc' || sortOption === 'amount-desc') {
        const order = sortOption.split('-')[1];
        transactions = sortTransactionsByAmount(transactions, order);
    } else if (sortOption === 'date-newest' || sortOption === 'date-oldest') {
        const order = sortOption.split('-')[1];
        transactions = sortTransactionsByDate(transactions, order);
    }

    renderTransactions(transactions);
}

renderTransactionsWithFilters(); // Initial render
