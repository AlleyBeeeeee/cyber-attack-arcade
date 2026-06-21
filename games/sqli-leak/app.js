// ==========================================
// 1. DOM ELEMENT SELECTORS
// ==========================================
const passwordInput = document.getElementById("password");
const usernameInput = document.getElementById("username");
const queryUserSpan = document.getElementById("query-user");
const queryPassSpan = document.getElementById("query-pass");
const submitBtn = document.getElementById("submit-btn");
const feedback = document.getElementById("terminal-feedback");
const dbVault = document.getElementById("db-vault");
const dataTable = document.getElementById("data-table");
const vaultStatus = document.querySelector(".vault-status");
const diffToggleBtn = document.getElementById("difficulty-toggle-btn");
const intelToggleBtn = document.getElementById("intel-toggle-btn");
const intelContent = document.getElementById("intel-content");

let isHardMode = false;

// ==========================================
// 2. REAL-TIME QUERY MIRRORING & VISUALIZER
// ==========================================
if (passwordInput && queryPassSpan) {
  passwordInput.addEventListener("input", (e) => {
    let rawInput = e.target.value;

    // If the user types nothing, keep the visualizer empty
    if (rawInput === "") {
      queryPassSpan.innerHTML = "";
      return;
    }

    let formattedHTML = rawInput;

    // A. Highlight standard SQL comment strings in a dimmed out state style
    if (formattedHTML.includes("--")) {
      formattedHTML = formattedHTML.replace(
        "--",
        '<span style="color: #4a5568; font-style: italic;">-- (Rest of Query Ignored)</span>',
      );
    }

    // B. Highlight logical bypass components prominently in Red
    formattedHTML = formattedHTML.replace(
      /OR 1=1/gi,
      '<span style="color: #ff3333; font-weight: bold; text-shadow: 0 0 5px rgba(255,51,51,0.5);">OR 1=1</span>',
    );
    formattedHTML = formattedHTML.replace(
      /or '1'='1'/gi,
      "<span style=\"color: #ff3333; font-weight: bold; text-shadow: 0 0 5px rgba(255,51,51,0.5);\">or '1'='1'</span>",
    );
    formattedHTML = formattedHTML.replace(
      /\|\|/g,
      '<span style="color: #ff3333; font-weight: bold;">||</span>',
    );

    // C. Highlight the single quote injector in notification orange
    formattedHTML = formattedHTML.replace(
      /'/g,
      '<span style="color: #ffcc00; font-weight: bold;">\'</span>',
    );

    queryPassSpan.innerHTML = formattedHTML;
  });
}

if (usernameInput && queryUserSpan) {
  usernameInput.addEventListener("input", (e) => {
    queryUserSpan.textContent = e.target.value;
  });
}

// ==========================================
// 3. KEYBOARD EVENT LISTENERS (ENTER KEY)
// ==========================================
if (passwordInput && submitBtn) {
  passwordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // Prevent standard browser form refreshes
      submitBtn.click(); // Programmatically click the submit button
    }
  });
}

// ==========================================
// 4. FIREWALL MODE TOGGLE LOGIC
// ==========================================
if (diffToggleBtn) {
  diffToggleBtn.addEventListener("click", () => {
    isHardMode = !isHardMode;
    if (isHardMode) {
      diffToggleBtn.textContent = "HARD MODE (WAF ACTIVE)";
      diffToggleBtn.style.color = "#ff3333";
      diffToggleBtn.style.borderColor = "#ff3333";
      feedback.innerHTML = `<span style="color: #ff3333;">[SYS] Web Application Firewall (WAF) Enabled. Strict string filters are now active.</span>`;
    } else {
      diffToggleBtn.textContent = "EASY MODE (OFF)";
      diffToggleBtn.style.color = "#00ff66";
      diffToggleBtn.style.borderColor = "#00ff66";
      feedback.innerHTML = `<span style="color: #00ff66;">[SYS] WAF disabled. Raw input queries accepted down to internal engine.</span>`;
    }
    resetVault();
  });
}

// ==========================================
// 5. MAIN ATTACK EVALUATION LOGIC
// ==========================================
if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    const passwordPayload = passwordInput.value.trim();
    const usernamePayload = usernameInput.value.trim();

    // Check for general malicious characters
    const isSQLiPattern =
      /'|OR|--|#/i.test(passwordPayload) || /'|OR|--|#/i.test(usernamePayload);

    // Logical verification parameters
    const syntaxValid =
      passwordPayload.includes("'") &&
      (passwordPayload.toLowerCase().includes("or") ||
        passwordPayload.includes("||"));

    // If Hard Mode is enabled, enforce the firewall rules
    if (isHardMode) {
      const fireWallBlocked =
        passwordPayload.includes("OR") || passwordPayload.includes("--");
      if (fireWallBlocked) {
        feedback.innerHTML = `<span style="color: #ff3333;">[WAF BLOCK] Malicious payload block alert: Input patterns containing uppercase 'OR' or '--' are forbidden by defense filter!</span>`;
        resetVault();
        return;
      }
    }

    // Evaluate victory condition
    if (syntaxValid && isSQLiPattern) {
      feedback.innerHTML = `<span style="color: #00ff66;">[SUCCESS] SQL Query Evaluated to ALWAYS TRUE. Authentication Layer Bypassed!</span>`;
      if (vaultStatus)
        vaultStatus.textContent = "🔓 ACCESS GRANTED: DATABASE DUMPED";
      if (dbVault) {
        dbVault.classList.add("unlocked");
        dbVault.classList.remove("locked");
      }
      if (dataTable) dataTable.classList.remove("hidden");
    } else if (isSQLiPattern) {
      feedback.innerHTML = `<span style="color: #ff3333;">[SQL ERROR] You broke the syntax string query, but did not dump data. Check your logic parameters!</span>`;
      resetVault();
    } else {
      feedback.innerHTML = `<span style="color: #ffaa00;">[FAIL] Invalid Credentials. Database structure remains locked.</span>`;
      resetVault();
    }
  });
}

function resetVault() {
  if (dbVault) {
    dbVault.classList.remove("unlocked");
    dbVault.classList.add("locked");
  }
  if (vaultStatus) vaultStatus.textContent = "🔒 DATABASE LOCKED";
  if (dataTable) dataTable.classList.add("hidden");
}

// ==========================================
// 6. EDUCATIONAL PANEL EXPANSION TOGGLE
// ==========================================
if (intelToggleBtn && intelContent) {
  intelToggleBtn.addEventListener("click", () => {
    intelContent.classList.toggle("hidden");
    if (intelContent.classList.contains("hidden")) {
      intelToggleBtn.textContent = "📡 FETCH SYSTEM INTEL (DEFINITIONS)";
    } else {
      intelToggleBtn.textContent = "📡 CLOSE SYSTEM INTEL PANEL";
    }
  });
}
