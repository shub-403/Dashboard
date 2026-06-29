
const mainBox = document.querySelector(".main-content-box");
const settingsBox = document.querySelector(".settings");
const closeBtn = document.querySelector(".close");
const settingsBtn = document.querySelector(".settings-btn");
const dashboardBtn = document.querySelector(".dashboard-btn");
const logoutBtn = document.querySelector(".top button");

const body = document.body;
const transactionBtn = document.querySelector(".addTransaction");
const transactionPopUp = document.querySelector(".transaction-popup");
const transactionPopUpBox = document.querySelector(".transaction-box");
const popUpForm = document.querySelector(".popUp-form");
const activityList = document.querySelector("#activity-list");
const searchInput = document.querySelector("#activity-search");
const filterSelect = document.querySelector("#filter");

const totalBalanceDisplay = document.querySelector("#total-balance-value");
const incomeDisplay = document.querySelector("#income-value");
const expenseDisplay = document.querySelector("#expense-value");
const userNameLabel = document.querySelector("#user-name-label");
const settingsForm = document.querySelector(".settings-form");
const settingsNameInput = document.querySelector("#name");
const currencySelect = document.querySelector("#currency");

const html = document.documentElement;
const themeBtn = document.querySelector("#darkThemeToggle");
const switchBox = document.querySelector(".switch");

const CURRENT_USER_KEY = "currentUser";
const USERS_KEY = "users";
let transactions = [];

function getCurrentUser() {
  return localStorage.getItem(CURRENT_USER_KEY) || "";
}

function loadTransactions() {
  const currentUser = getCurrentUser();
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  const user = users.find((item) => item.username === currentUser);
  transactions = user?.transactions || [];
}

function saveTransactions() {
  const currentUser = getCurrentUser();
  if (!currentUser) return;

  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  const updatedUsers = users.map((item) =>
    item.username === currentUser ? { ...item, transactions } : item
  );

  localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
}

const currencySymbols = {
  usd: "$",
  eur: "€",
  gbp: "£",
  inr: "₹"
};

function formatMoney(value) {
  const currentUserData = getCurrentUserData();
  const currency = currentUserData?.currency || "usd";
  return `${currencySymbols[currency] || "$"}${Number(value).toLocaleString()}`;
}

function getNumber(value) {
  return Number(String(value).replace(/[$,]/g, "")) || 0;
}

function renderActivities() {
  const query = searchInput?.value.trim().toLowerCase() || "";
  const filter = filterSelect?.value || "all";

  const filtered = transactions.filter((item) => {
    const matchesFilter = filter === "all" || item.type === filter;
    const matchesQuery = item.description.toLowerCase().includes(query);
    return matchesFilter && matchesQuery;
  });

  if (!activityList) return;

  if (!filtered.length) {
    activityList.innerHTML = '<div class="activity-one"><span>No transactions found</span></div>';
    return;
  }

  activityList.innerHTML = filtered
    .map((item) => `
      <div class="activity-one flexbox">
        <div>
          <input type="checkbox">
          <span>${item.description}</span>
        </div>
        <span>${new Date(item.date).toLocaleDateString()}</span>
        <span>${item.time || "--"}</span>
        <span>${item.type === "income" ? "+" : "-"}${formatMoney(item.amount)}</span>
        <span><span class="dot ${item.type}"></span> ${item.type === "income" ? "Income" : "Expense"}</span>
      </div>
    `)
    .join("");
}

function getCurrentUserData() {
  const currentUser = getCurrentUser();
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  return users.find((item) => item.username === currentUser) || null;
}

function updateUserInfo() {
  const currentUser = getCurrentUser() || "Guest";
  const userData = getCurrentUserData();

  if (userNameLabel) {
    userNameLabel.textContent = userData?.fullName || currentUser;
  }

  if (settingsNameInput && userData?.fullName) {
    settingsNameInput.value = userData.fullName;
  }

  if (currencySelect && userData?.currency) {
    currencySelect.value = userData.currency;
  }
}

function saveUserProfile(fullName, currency) {
  const currentUser = getCurrentUser();
  if (!currentUser) return;

  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  const updatedUsers = users.map((item) =>
    item.username === currentUser ? { ...item, fullName, currency } : item
  );

  localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
}

function updateSummary() {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = income - expense;

  incomeDisplay.textContent = formatMoney(income);
  expenseDisplay.textContent = formatMoney(expense);
  totalBalanceDisplay.textContent = formatMoney(balance);
}

function openPopup() {
  transactionPopUp.style.zIndex = "99";
  transactionPopUp.style.opacity = "1";
  transactionPopUpBox.style.top = "50%";
  body.style.overflow = "hidden";
  transactionPopUp.style.pointerEvents = "auto";
}

function closePopup() {
  transactionPopUp.style.zIndex = "-99";
  transactionPopUp.style.opacity = "0";
  transactionPopUpBox.style.top = "40%";
  body.style.overflow = "visible";
  transactionPopUp.style.pointerEvents = "none";
}

transactionBtn.addEventListener("click", openPopup);
closeBtn.addEventListener("click", closePopup);

popUpForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(popUpForm);
  const data = Object.fromEntries(formData.entries());

  if (data.category && data.description && data.amount) {
    const amount = Number(data.amount);

    const transaction = {
      id: Date.now(),
      type: data.type,
      description: data.description,
      amount,
      date: data.date || new Date().toISOString().split("T")[0],
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      category: data.category
    };

    transactions.unshift(transaction);
    saveTransactions();
    updateSummary();
    renderActivities();

    closePopup();
    popUpForm.reset();
  }
});

settingsBtn.addEventListener("click", () => {
  mainBox.style.display = "none";
  settingsBox.style.display = "block";
  updateUserInfo();
});

dashboardBtn.addEventListener("click", () => {
  mainBox.style.display = "flex";
  settingsBox.style.display = "none";
});

logoutBtn?.addEventListener("click", () => {
  localStorage.removeItem(CURRENT_USER_KEY);
  window.location.href = "../login.html";
});

settingsForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const fullName = settingsNameInput?.value.trim() || getCurrentUser();
  const currency = currencySelect?.value || "usd";
  saveUserProfile(fullName, currency);
  updateUserInfo();
  updateSummary();
  renderActivities();
});

searchInput?.addEventListener("input", renderActivities);
filterSelect?.addEventListener("change", renderActivities);

themeBtn.addEventListener("change", () => {
  const theme = themeBtn.checked ? "dark" : "light";
  html.setAttribute("data-theme", theme);

  switchBox.classList.toggle("darkSwitch", themeBtn.checked);
  switchBox.classList.toggle("lightSwitch", !themeBtn.checked);
});

loadTransactions();
updateUserInfo();
updateSummary();
renderActivities();