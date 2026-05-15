const balance = document.getElementById('net-balance');
const incomeDisplay = document.getElementById('total-income');
const expenseDisplay = document.getElementById('total-expense');
const transactionList = document.getElementById('transaction-list');
const form = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');

let transactions = loadTransactions();

function loadTransactions() {
    const stored = localStorage.getItem('transactions');
    return stored ? JSON.parse(stored) : [];
}

function saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function createTransaction(description, amount, type) {
    const numericAmount = Math.abs(Number(amount));
    return {
        id: Date.now(),
        description: description.trim(),
        amount: type === 'expense' ? -numericAmount : numericAmount
    };
}

function addTransaction(event) {
    event.preventDefault();

    const description = descriptionInput.value;
    const amount = amountInput.value;
    const type = typeInput.value;

    if (!description || !amount) {
        return;
    }

    const transaction = createTransaction(description, amount, type);
    transactions.push(transaction);
    saveTransactions();
    renderTransactions();
    resetForm();
}

function resetForm() {
    descriptionInput.value = '';
    amountInput.value = '';
    typeInput.value = 'income';
}

function renderTransactions() {
    transactionList.innerHTML = '';
    transactions.forEach(transaction => {
        const listItem = document.createElement('li');
        listItem.classList.add(transaction.amount < 0 ? 'minus' : 'plus');
        listItem.dataset.id = transaction.id;
        listItem.innerHTML = `
            <span>${transaction.description}</span>
            <div>
                <span>${transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount).toFixed(2)} TL</span>
                <button class="delete-btn">Sil</button>
            </div>
        `;
        transactionList.appendChild(listItem);
    });
    updateValues();
}

function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);
    const total = amounts.reduce((sum, value) => sum + value, 0).toFixed(2);
    const income = amounts
        .filter(value => value > 0)
        .reduce((sum, value) => sum + value, 0)
        .toFixed(2);
    const expense = Math.abs(
        amounts.filter(value => value < 0).reduce((sum, value) => sum + value, 0)
    ).toFixed(2);

    balance.innerText = `${total} TL`;
    incomeDisplay.innerText = `${income} TL`;
    expenseDisplay.innerText = `${expense} TL`;
}

function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    saveTransactions();
    renderTransactions();
}

transactionList.addEventListener('click', event => {
    if (!event.target.classList.contains('delete-btn')) {
        return;
    }

    const listItem = event.target.closest('li');
    if (!listItem) {
        return;
    }

    removeTransaction(Number(listItem.dataset.id));
});

form.addEventListener('submit', addTransaction);
renderTransactions();