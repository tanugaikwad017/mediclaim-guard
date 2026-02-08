/***********************
 LOGIN LOGIC
************************/
function login() {
  const hospital = document.getElementById("hospitalName").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("loginMsg");

  if (hospital.trim().length > 2 && password === "1234") {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("hospitalName", hospital);
    window.location.href = "index.html";
  } else {
    msg.innerText = "Invalid hospital name or password";
    msg.style.color = "red";
  }
}

/***********************
 AUTH CHECK
************************/
function checkAuth() {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }
}

/***********************
 LOGOUT
************************/
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

/***********************
 FRAUD DETECTION
************************/
let bills = [];

function submitBill() {
  const patientId = document.getElementById("patientId").value;
  const amount = Number(document.getElementById("amount").value);
  const code = document.getElementById("medicalCode").value;

  let status = "Valid";
  let reason = "No issues detected";

  if (amount > 50000) {
    status = "Fraud Suspected";
    reason = "Unusually high claim amount";
  }

  if (bills.some(b => b.patientId === patientId)) {
    status = "Fraud Suspected";
    reason = "Duplicate claim for same patient";
  }

  const bill = { patientId, amount, code, status, reason };
  bills.push(bill);

  updateTable();

  document.getElementById("result").innerText =
    status === "Valid"
      ? "✅ Claim looks valid"
      : "⚠️ Fraud suspected: " + reason;
}

/***********************
 UPDATE TABLE
************************/
function updateTable() {
  const tableBody = document.getElementById("fraudTableBody");
  tableBody.innerHTML = "";

  bills.forEach((bill, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${bill.patientId}</td>
      <td>${bill.amount}</td>
      <td>${bill.code}</td>
      <td style="color:${bill.status === "Valid" ? "green" : "red"}">
        ${bill.status}
      </td>
      <td>${bill.reason}</td>
    `;

    tableBody.appendChild(row);
  });
}
