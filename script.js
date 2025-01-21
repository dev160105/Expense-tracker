// Select DOM elements
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const transactions = document.getElementById("transactions");
const form = document.getElementById("transaction-form");
const textInput = document.getElementById("text");
const amountInput = document.getElementById("amount");

// Transactions array
let transactionList = [];

// Update the UI
function updateUI() {
    const amounts = transactionList.map((transaction) => transaction.amount);
    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
    const incomeTotal = amounts
        .filter((amount) => amount > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);
    const expenseTotal = (
        amounts.filter((amount) => amount < 0).reduce((acc, item) => acc + item, 0) * -1
    ).toFixed(2);

    balance.innerText = `$${total}`;
    income.innerText = `$${incomeTotal}`;
    expense.innerText = `$${expenseTotal}`;

    transactions.innerHTML = "";
    transactionList.forEach((transaction) => {
        const li = document.createElement("li");
        li.classList.add(transaction.amount > 0 ? "positive" : "negative");
        li.innerHTML = `
            ${transaction.text} 
            <span>${transaction.amount > 0 ? "+" : "-"}$${Math.abs(
            transaction.amount
        )}</span>
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
        `;
        transactions.appendChild(li);
    });
}

// Add a new transaction
function addTransaction(e) {
    e.preventDefault();
    const text = textInput.value.trim();
    const amount = +amountInput.value.trim();

    if (text === "" || isNaN(amount) || amount === 0) {
        alert("Please enter valid text and amount!");
        return;
    }

    const newTransaction = {
        id: Date.now(),
        text,
        amount,
    };

    transactionList.push(newTransaction);
    updateUI();

    textInput.value = "";
    amountInput.value = "";
}

// Remove a transaction
function removeTransaction(id) {
    transactionList = transactionList.filter((transaction) => transaction.id !== id);
    updateUI();
}

// Event Listeners
form.addEventListener("submit", addTransaction);
