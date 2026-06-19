const passwordInput = document.getElementById("password");
const usernameInput = document.getElementById("username");
const queryUserSpan = document.getElementById("query-user");
const queryPassSpan = document.getElementById("query-pass");
const submitBtn = document.getElementById("submit-btn");
const feedback = document.getElementById("terminal-feedback");
const dbVault = document.getElementById("db-vault");
const dataTable = document.getElementById("data-table");
const vaultStatus = document.querySelector(".vault-status");

// 1. Real-time Query Visualizer Updates
passwordInput.addEventListener("input", (e) => {
  queryPassSpan.textContent = e.target.value;
});

usernameInput.addEventListener("input", (e) => {
  queryUserSpan.textContent = e.target.value;
});

// 2. Attack Execution Processing Logic
submitBtn.addEventListener("click", () => {
  const passwordPayload = passwordInput.value.trim();
  const usernamePayload = usernameInput.value.trim();

  // Highlighting standard SQL Injection patterns
  const isSQLiPattern =
    /'|OR|--|#/i.test(passwordPayload) || /'|OR|--|#/i.test(usernamePayload);

  // Core Logic Evaluation: Does the payload trick the logic gate into evaluating to True?
  const isSuccessfulBypass =
    passwordPayload.includes("' OR '1'='1") ||
    passwordPayload.includes("' OR 1=1") ||
    passwordPayload.includes("'--") ||
    usernamePayload.includes("' OR 1=1");

  if (isSuccessfulBypass) {
    // Success State Action
    feedback.innerHTML = `<span style="color: #00ff66;">[SUCCESS] SQL Query Evaluated to ALWAYS TRUE. Authentication Layer Bypassed!</span>`;
    vaultStatus.textContent = "🔓 ACCESS GRANTED: DATABASE DUMPED";
    dbVault.classList.add("unlocked");
    dbVault.classList.remove("locked");
    dataTable.classList.remove("hidden");
  } else if (isSQLiPattern) {
    // SQL Syntax Error Simulation
    feedback.innerHTML = `<span style="color: #ff3333;">[SQL ERROR] You broke the syntax string query, but did not dump data. Check your quotes and comment structures!</span>`;
    resetVault();
  } else {
    // Standard Incorrect Input Feedback
    feedback.innerHTML = `<span style="color: #ffaa00;">[FAIL] Invalid Credentials. Database structure remains locked. Try analyzing the logic construct above.</span>`;
    resetVault();
  }
});

function resetVault() {
  dbVault.classList.remove("unlocked");
  dbVault.classList.add("locked");
  vaultStatus.textContent = "🔒 DATABASE LOCKED";
  dataTable.classList.add("hidden");
}
const intelToggleBtn = document.getElementById("intel-toggle-btn");
const intelContent = document.getElementById("intel-content");

intelToggleBtn.addEventListener("click", () => {
  intelContent.classList.toggle("hidden");
  if (intelContent.classList.contains("hidden")) {
    intelToggleBtn.textContent = "📡 FETCH SYSTEM INTEL (DEFINITIONS)";
  } else {
    intelToggleBtn.textContent = "📡 CLOSE SYSTEM INTEL PANEL";
  }
});
