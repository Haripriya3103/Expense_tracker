let expenses = [];

function addExpense() {
  const desc = document.getElementById("desc").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const date = document.getElementById("date").value;

  if (!desc || !amount || !date) {
    alert("Please fill all fields");
    return;
  }

  expenses.push({ desc, amount, date });
  updateList();
  clearInputs();
}

function updateList() {
  const list = document.getElementById("expense-list");
  const total = document.getElementById("total");
  list.innerHTML = "";

  let sum = 0;
  expenses.forEach((exp, i) => {
    sum += exp.amount;
    const item = document.createElement("li");
    item.textContent = `${exp.date} - ${exp.desc} : ₹${exp.amount}`;
    list.appendChild(item);
  });

  total.textContent = sum.toFixed(2);
}

function clearInputs() {
  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("date").value = "";
}
