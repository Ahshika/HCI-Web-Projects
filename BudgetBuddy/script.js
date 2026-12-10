// ===================================================
// Budget Buddy - script.js
// Basic JavaScript only: variables, functions, arrays, if/else, loops, DOM
// ===================================================

// Change this to use another currency, e.g. "USD"
const CURRENCY = "EGP";

// Warnings start when this percentage of the budget is used
const WARNING_PERCENT = 70;
const DANGER_PERCENT = 90;

// The largest amount allowed, to catch typing mistakes like 30000000
const MAX_AMOUNT = 1000000;

const categories = [
  { name: "Food", icon: "🍔", color: "#c2410c", light: "#ffedd5" },
  { name: "Transportation", icon: "🚌", color: "#1d4ed8", light: "#dbeafe" },
  { name: "University", icon: "🎓", color: "#6d28d9", light: "#ede9fe" },
  { name: "Shopping", icon: "🛍️", color: "#be185d", light: "#fce7f3" },
  { name: "Entertainment", icon: "🎮", color: "#0f766e", light: "#ccfbf1" },
  { name: "Other", icon: "📦", color: "#4b5563", light: "#e5e7eb" }
];

// ----- Saved data -----
let budget = loadBudget();
let expenses = loadExpenses();

// ===================================================
// Saving and loading (LocalStorage)
// ===================================================
function loadBudget() {
  const saved = Number(localStorage.getItem("budget"));
  if (saved > 0) {
    return saved;
  }
  return 0;
}

function loadExpenses() {
  const saved = localStorage.getItem("expenses");
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return [];
  }
}

function saveData() {
  localStorage.setItem("budget", String(budget));
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// ===================================================
// Helper functions
// ===================================================
let lastId = 0;

function createId() {
  let id = Date.now();
  if (id <= lastId) {
    id = lastId + 1;
  }
  lastId = id;
  return id;
}

// Rounds money to 2 decimal places (avoids results like 0.30000000000000004)
function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

// 1234.5 -> "1,234.50"
function formatMoney(value) {
  return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getTodayString() {
  const today = new Date();
  let month = today.getMonth() + 1;
  let day = today.getDate();
  if (month < 10) month = "0" + month;
  if (day < 10) day = "0" + day;
  return today.getFullYear() + "-" + month + "-" + day;
}

function formatDate(dateString) {
  const parts = dateString.split("-");
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

function getCategory(name) {
  for (let i = 0; i < categories.length; i++) {
    if (categories[i].name === name) {
      return categories[i];
    }
  }
  return categories[categories.length - 1]; // "Other"
}

function getTotalExpenses() {
  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    total = total + expenses[i].amount;
  }
  return roundMoney(total);
}

// Checks that an amount has at most 2 digits after the decimal point
function hasValidDecimals(text) {
  const dot = text.indexOf(".");
  if (dot === -1) {
    return true;
  }
  return text.length - dot - 1 <= 2;
}

function createElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined && text !== null) {
    element.textContent = text;
  }
  if (className) {
    element.className = className;
  }
  return element;
}

// Writes "1,234.50" with a small "EGP" after it
function showMoney(elementId, value) {
  const element = document.getElementById(elementId);
  element.textContent = formatMoney(value);
  element.appendChild(createElement("span", CURRENCY, "currency"));
}

// ----- Feedback message (toast) -----
let toastTimer;

function showMessage(text, isError) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  if (isError) {
    toast.classList.add("error");
  } else {
    toast.classList.remove("error");
  }
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

// ----- Form error helpers -----
function showError(inputId, errorId, message) {
  document.getElementById(inputId).classList.add("invalid");
  document.getElementById(errorId).textContent = message;
}

function clearError(inputId, errorId) {
  document.getElementById(inputId).classList.remove("invalid");
  document.getElementById(errorId).textContent = "";
}

// ===================================================
// Dashboard
// ===================================================
function renderDashboard() {
  const spent = getTotalExpenses();
  const remaining = roundMoney(budget - spent);

  showMoney("total-budget", budget);
  showMoney("total-expenses", spent);
  showMoney("remaining", remaining);
  document.getElementById("transaction-count").textContent = expenses.length;

  // A negative balance is shown in red
  if (remaining < 0) {
    document.getElementById("remaining").classList.add("negative");
  } else {
    document.getElementById("remaining").classList.remove("negative");
  }

  renderProgress(spent, remaining);
  renderCategoryBars(spent);
}

function renderProgress(spent, remaining) {
  const fill = document.getElementById("progress-fill");
  const message = document.getElementById("budget-message");
  const bar = document.getElementById("progress-bar");

  if (budget === 0) {
    fill.style.width = "0%";
    fill.className = "progress-fill";
    document.getElementById("progress-percent").textContent = "0%";
    bar.setAttribute("aria-valuenow", "0");
    message.className = "budget-message level-none";
    message.textContent = "👋 Set your monthly budget to start tracking your spending.";
    return;
  }

  const percent = Math.round((spent / budget) * 100);
  let barWidth = percent;
  if (barWidth > 100) {
    barWidth = 100; // the bar cannot be longer than full
  }
  fill.style.width = barWidth + "%";
  document.getElementById("progress-percent").textContent = percent + "%";
  bar.setAttribute("aria-valuenow", String(barWidth));

  if (percent >= 100) {
    fill.className = "progress-fill level-danger";
    message.className = "budget-message level-danger";
    if (remaining < 0) {
      message.textContent = "⛔ Over budget! You spent " + formatMoney(-remaining) + " " + CURRENCY + " more than your budget.";
    } else {
      message.textContent = "⛔ You have used your whole budget. Try to avoid new expenses this month.";
    }
  } else if (percent >= DANGER_PERCENT) {
    fill.className = "progress-fill level-danger";
    message.className = "budget-message level-danger";
    message.textContent = "🚨 Warning: you have used " + percent + "% of your budget. Only " +
      formatMoney(remaining) + " " + CURRENCY + " left!";
  } else if (percent >= WARNING_PERCENT) {
    fill.className = "progress-fill level-warning";
    message.className = "budget-message level-warning";
    message.textContent = "⚠️ Careful: you have used " + percent + "% of your budget. " +
      formatMoney(remaining) + " " + CURRENCY + " left.";
  } else {
    fill.className = "progress-fill";
    message.className = "budget-message level-ok";
    message.textContent = "✅ You are on track. " + formatMoney(remaining) + " " + CURRENCY + " left to spend.";
  }
}

// Simple bar chart made with HTML and CSS only
function renderCategoryBars(totalSpent) {
  const container = document.getElementById("category-bars");
  container.innerHTML = "";

  if (totalSpent === 0) {
    container.appendChild(createElement("p", "No expenses yet. Your spending per category will appear here.", "empty-text"));
    return;
  }

  for (let i = 0; i < categories.length; i++) {
    const category = categories[i];

    let categoryTotal = 0;
    for (let j = 0; j < expenses.length; j++) {
      if (expenses[j].category === category.name) {
        categoryTotal = categoryTotal + expenses[j].amount;
      }
    }
    categoryTotal = roundMoney(categoryTotal);
    const percent = Math.round((categoryTotal / totalSpent) * 100);

    const row = createElement("div", null, "category-row");
    row.appendChild(createElement("span", category.icon + " " + category.name, "category-name"));

    const track = createElement("div", null, "category-track");
    const fill = createElement("div", null, "category-fill");
    fill.style.width = percent + "%";
    fill.style.background = category.color;
    track.appendChild(fill);
    row.appendChild(track);

    row.appendChild(createElement("span", formatMoney(categoryTotal) + " " + CURRENCY + " (" + percent + "%)", "category-amount"));
    container.appendChild(row);
  }
}

// ===================================================
// Set budget
// ===================================================
const budgetInput = document.getElementById("budget-input");

budgetInput.addEventListener("input", function () {
  clearError("budget-input", "budget-input-error");
});

document.getElementById("budget-form").addEventListener("submit", function (event) {
  event.preventDefault();
  saveBudget();
});

function saveBudget() {
  const text = budgetInput.value.trim();
  const amount = Number(text);
  clearError("budget-input", "budget-input-error");

  let error = "";
  if (text === "") {
    error = "Please enter your monthly budget.";
  } else if (isNaN(amount) || amount <= 0) {
    error = "The budget must be a number greater than 0.";
  } else if (amount > MAX_AMOUNT) {
    error = "That looks too large. The maximum is " + formatMoney(MAX_AMOUNT) + " " + CURRENCY + ".";
  } else if (!hasValidDecimals(text)) {
    error = "Use at most 2 digits after the decimal point.";
  }

  if (error !== "") {
    showError("budget-input", "budget-input-error", error);
    showMessage("Please check the budget amount.", true);
    budgetInput.focus();
    return;
  }

  // Warn if the new budget is already smaller than what was spent
  const spent = getTotalExpenses();
  if (amount < spent) {
    const ok = confirm("Your expenses (" + formatMoney(spent) + " " + CURRENCY + ") are already higher than this budget.\n\nSave it anyway?");
    if (!ok) {
      return;
    }
  }

  budget = roundMoney(amount);
  saveData();
  refreshAll();
  showMessage("Monthly budget saved: " + formatMoney(budget) + " " + CURRENCY + " 🎯");
}

function updateBudgetForm() {
  if (budget > 0) {
    budgetInput.value = budget;
    document.getElementById("budget-button").textContent = "Update Budget";
  } else {
    budgetInput.value = "";
    document.getElementById("budget-button").textContent = "Save Budget";
  }
}

// ===================================================
// Add expense
// ===================================================
const expenseForm = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const dateInput = document.getElementById("expense-date");

// Category buttons (radio buttons) are created from the categories list
function createCategoryOptions() {
  const container = document.getElementById("category-options");
  for (let i = 0; i < categories.length; i++) {
    const label = createElement("label", null, "category-option");
    label.style.setProperty("--cat-color", categories[i].color);
    label.style.setProperty("--cat-light", categories[i].light);

    const radio = createElement("input");
    radio.type = "radio";
    radio.name = "category";
    radio.value = categories[i].name;
    radio.addEventListener("change", function () {
      container.classList.remove("invalid");
      document.getElementById("expense-category-error").textContent = "";
    });

    const box = createElement("span");
    const icon = createElement("span", categories[i].icon);
    icon.setAttribute("aria-hidden", "true");
    box.appendChild(icon);
    box.appendChild(createElement("span", categories[i].name));

    label.appendChild(radio);
    label.appendChild(box);
    container.appendChild(label);
  }
}

function getSelectedCategory() {
  const radios = document.querySelectorAll('input[name="category"]');
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      return radios[i].value;
    }
  }
  return "";
}

// Today's date is filled in by default, and future dates are blocked
dateInput.max = getTodayString();
dateInput.value = getTodayString();

nameInput.addEventListener("input", function () {
  clearError("expense-name", "expense-name-error");
});
amountInput.addEventListener("input", function () {
  clearError("expense-amount", "expense-amount-error");
});
dateInput.addEventListener("input", function () {
  clearError("expense-date", "expense-date-error");
});

expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addExpense();
});

function addExpense() {
  const name = nameInput.value.trim();
  const amountText = amountInput.value.trim();
  const amount = Number(amountText);
  const date = dateInput.value;
  const category = getSelectedCategory();

  clearError("expense-name", "expense-name-error");
  clearError("expense-amount", "expense-amount-error");
  clearError("expense-date", "expense-date-error");
  document.getElementById("category-options").classList.remove("invalid");
  document.getElementById("expense-category-error").textContent = "";
  let isValid = true;

  if (name === "") {
    showError("expense-name", "expense-name-error", "Please enter what you spent money on.");
    isValid = false;
  } else if (name.length < 2) {
    showError("expense-name", "expense-name-error", "The name is too short.");
    isValid = false;
  }

  if (amountText === "") {
    showError("expense-amount", "expense-amount-error", "Please enter the amount.");
    isValid = false;
  } else if (isNaN(amount) || amount <= 0) {
    showError("expense-amount", "expense-amount-error", "The amount must be greater than 0.");
    isValid = false;
  } else if (amount > MAX_AMOUNT) {
    showError("expense-amount", "expense-amount-error", "That amount looks too large. Please check it.");
    isValid = false;
  } else if (!hasValidDecimals(amountText)) {
    showError("expense-amount", "expense-amount-error", "Use at most 2 digits after the decimal point.");
    isValid = false;
  }

  if (date === "") {
    showError("expense-date", "expense-date-error", "Please choose the date.");
    isValid = false;
  } else if (date > getTodayString()) {
    showError("expense-date", "expense-date-error", "The date cannot be in the future.");
    isValid = false;
  }

  if (category === "") {
    document.getElementById("category-options").classList.add("invalid");
    document.getElementById("expense-category-error").textContent = "Please choose a category.";
    isValid = false;
  }

  if (!isValid) {
    showMessage("Please fix the highlighted fields.", true);
    const firstInvalid = expenseForm.querySelector("input.invalid");
    if (firstInvalid) {
      firstInvalid.focus();
    } else {
      document.querySelector('input[name="category"]').focus();
    }
    return;
  }

  // Ask before going over the budget (prevents mistakes like an extra zero)
  const remaining = roundMoney(budget - getTotalExpenses());
  if (budget > 0 && amount > remaining) {
    let question = "This expense will put you over your budget by " +
      formatMoney(roundMoney(amount - Math.max(remaining, 0))) + " " + CURRENCY + ".\n\nAdd it anyway?";
    if (remaining <= 0) {
      question = "You are already over your budget.\n\nAdd this expense anyway?";
    }
    if (!confirm(question)) {
      return;
    }
  }

  expenses.push({
    id: createId(),
    name: name,
    amount: roundMoney(amount),
    category: category,
    date: date
  });
  saveData();

  // Clear the form but keep the date (students often add several expenses of the same day)
  nameInput.value = "";
  amountInput.value = "";
  const radios = document.querySelectorAll('input[name="category"]');
  for (let i = 0; i < radios.length; i++) {
    radios[i].checked = false;
  }

  refreshAll();
  showMessage("Added: " + name + " (" + formatMoney(roundMoney(amount)) + " " + CURRENCY + ") ✅");
  nameInput.focus();
}

// ===================================================
// Expense list, filter and delete
// ===================================================
const categoryFilter = document.getElementById("category-filter");

function createFilterOptions() {
  for (let i = 0; i < categories.length; i++) {
    const option = createElement("option", categories[i].icon + " " + categories[i].name);
    option.value = categories[i].name;
    categoryFilter.appendChild(option);
  }
}

categoryFilter.addEventListener("change", renderExpenseList);

// Returns a copy of the expenses, newest date first
function getSortedExpenses() {
  const copy = expenses.slice();
  copy.sort(function (a, b) {
    if (a.date > b.date) return -1;
    if (a.date < b.date) return 1;
    return b.id - a.id; // same day: the newest added first
  });
  return copy;
}

function renderExpenseList() {
  const list = document.getElementById("expense-list");
  list.innerHTML = "";
  const sorted = getSortedExpenses();
  let shown = 0;
  let shownTotal = 0;

  for (let i = 0; i < sorted.length; i++) {
    const expense = sorted[i];
    if (categoryFilter.value !== "all" && expense.category !== categoryFilter.value) {
      continue;
    }
    shown++;
    shownTotal = shownTotal + expense.amount;
    list.appendChild(createExpenseItem(expense));
  }

  // Summary line above the list
  let summary = "Showing " + shown + " of " + expenses.length + " expenses · Total: " +
    formatMoney(roundMoney(shownTotal)) + " " + CURRENCY;
  if (expenses.length === 0) {
    summary = "";
  }
  document.getElementById("list-summary").textContent = summary;

  if (expenses.length === 0) {
    list.appendChild(createElement("li", "No expenses yet. Add your first expense using the form above.", "empty-box"));
  } else if (shown === 0) {
    list.appendChild(createElement("li", "No expenses in this category.", "empty-box"));
  }
}

function createExpenseItem(expense) {
  const category = getCategory(expense.category);

  const item = createElement("li", null, "expense-item");
  item.style.setProperty("--cat-color", category.color);
  item.style.setProperty("--cat-light", category.light);

  const icon = createElement("span", category.icon, "expense-icon");
  icon.setAttribute("aria-hidden", "true");
  item.appendChild(icon);

  const info = createElement("div");
  info.appendChild(createElement("p", expense.name, "expense-name"));
  const meta = createElement("p", null, "expense-meta");
  meta.appendChild(createElement("span", expense.category, "category-label"));
  meta.appendChild(createElement("span", "📅 " + formatDate(expense.date)));
  info.appendChild(meta);
  item.appendChild(info);

  item.appendChild(createElement("span", "-" + formatMoney(expense.amount) + " " + CURRENCY, "expense-amount"));

  const deleteButton = createElement("button", "🗑 Delete", "btn-delete");
  deleteButton.type = "button";
  deleteButton.setAttribute("aria-label", "Delete " + expense.name + ", " + formatMoney(expense.amount) + " " + CURRENCY);
  deleteButton.addEventListener("click", function () {
    deleteExpense(expense);
  });
  item.appendChild(deleteButton);

  return item;
}

function deleteExpense(expense) {
  const question = 'Delete "' + expense.name + '" (' + formatMoney(expense.amount) + " " + CURRENCY + ")?";
  if (!confirm(question)) {
    return;
  }
  const remaining = [];
  for (let i = 0; i < expenses.length; i++) {
    if (expenses[i].id !== expense.id) {
      remaining.push(expenses[i]);
    }
  }
  expenses = remaining;
  saveData();
  refreshAll();
  showMessage("Expense deleted 🗑️");
}

// ===================================================
// Start the app
// ===================================================
function refreshAll() {
  renderDashboard();
  renderExpenseList();
  updateBudgetForm();
}

// Show the currency name in the form labels
const currencyLabels = document.querySelectorAll(".currency-name");
for (let i = 0; i < currencyLabels.length; i++) {
  currencyLabels[i].textContent = CURRENCY;
}

createCategoryOptions();
createFilterOptions();
refreshAll();
