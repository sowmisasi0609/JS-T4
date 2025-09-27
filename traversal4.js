// Load expenses from LocalStorage
function loadExpenses() {
    const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
    expenses.forEach(exp => addExpenseToList(exp.desc, exp.amount));
    updateTotal();

    // Restore last filter from SessionStorage
    const filter = sessionStorage.getItem("filter") || "";
    document.getElementById("filterInput").value = filter;
    if(filter) filterExpenses();
}

// Save all expenses to LocalStorage
function saveExpenses() {
    const lis = document.querySelectorAll("#expenseList li");
    const expenses = [];
    lis.forEach(li => {
        const desc = li.querySelector(".desc").textContent;
        const amount = parseFloat(li.querySelector(".amount").textContent);
        expenses.push({ desc, amount });
    });
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Add expense from form
function addExpense(event) {
    event.preventDefault();
    const desc = document.getElementById("descInput").value;
    const amount = parseFloat(document.getElementById("amountInput").value);

    addExpenseToList(desc, amount);
    saveExpenses();
    updateTotal();

    document.getElementById("descInput").value = "";
    document.getElementById("amountInput").value = "";
}

// Create <li> dynamically
function addExpenseToList(desc, amount) {
    const li = document.createElement("li");

    const spanDesc = document.createElement("span");
    spanDesc.textContent = desc;
    spanDesc.className = "desc";

    const spanAmount = document.createElement("span");
    spanAmount.textContent = amount;
    spanAmount.className = "amount";

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = function() {
        document.getElementById("descInput").value = spanDesc.textContent;
        document.getElementById("amountInput").value = spanAmount.textContent;
        li.remove();
        saveExpenses();
    };

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function() {
        li.remove();
        saveExpenses();
        updateTotal();
    };

    li.appendChild(spanDesc);
    li.appendChild(document.createTextNode(" - $"));
    li.appendChild(spanAmount);
    li.appendChild(editBtn);
    li.appendChild(delBtn);

    document.getElementById("expenseList").appendChild(li);
}

// Update total
function updateTotal() {
    const lis = document.querySelectorAll("#expenseList li");
    let total = 0;
    lis.forEach(li => {
        total += parseFloat(li.querySelector(".amount").textContent);
    });
    document.getElementById("total").textContent = total;
}

// Filter expenses by description (SessionStorage)
function filterExpenses() {
    const filterValue = document.getElementById("filterInput").value.toLowerCase();
    sessionStorage.setItem("filter", filterValue);

    const lis = document.querySelectorAll("#expenseList li");
    lis.forEach(li => {
        const desc = li.querySelector(".desc").textContent.toLowerCase();
        li.style.display = desc.includes(filterValue) ? "" : "none";
    });
}

// Load expenses on page load
loadExpenses();

