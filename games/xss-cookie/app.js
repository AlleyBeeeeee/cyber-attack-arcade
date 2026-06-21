// ==========================================
// 1. DOM ELEMENT SELECTORS
// ==========================================
const commentInput = document.getElementById("comment-input");
const submitBtn = document.getElementById("submit-btn");
const feedback = document.getElementById("terminal-feedback");
const guestbookFeed = document.getElementById("guestbook-feed");
const dbVault = document.getElementById("db-vault");
const dataTable = document.getElementById("data-table");
const vaultStatus = document.querySelector(".vault-status");
const diffToggleBtn = document.getElementById("difficulty-toggle-btn");
const intelToggleBtn = document.getElementById("intel-toggle-btn");
const intelContent = document.getElementById("intel-content");

let isHardMode = false;

// ==========================================
// 2. KEYBOARD EVENT LISTENERS (ENTER KEY)
// ==========================================
if (commentInput && submitBtn) {
  commentInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Stop standard line break behavior
      submitBtn.click(); // Deploy exploit script
    }
  });
}

// ==========================================
// 3. FIREWALL MODE TOGGLE LOGIC
// ==========================================
if (diffToggleBtn) {
  diffToggleBtn.addEventListener("click", () => {
    isHardMode = !isHardMode;
    if (isHardMode) {
      diffToggleBtn.textContent = "HARD MODE (WAF ACTIVE)";
      diffToggleBtn.style.color = "#ff3333";
      diffToggleBtn.style.borderColor = "#ff3333";
      feedback.innerHTML = `<span style="color: #ff3333;">[SYS] Web Application Firewall enabled. Filtering out explicit &lt;script&gt; structures.</span>`;
    } else {
      diffToggleBtn.textContent = "EASY MODE (OFF)";
      diffToggleBtn.style.color = "#00ff66";
      diffToggleBtn.style.borderColor = "#00ff66";
      feedback.innerHTML = `<span style="color: #00ff66;">[SYS] Firewall down. Inputs being compiled directly into target document environment.</span>`;
    }
    resetExfiltration();
  });
}

// ==========================================
// 4. MAIN XSS ATTACK EVALUATION ENGINE
// ==========================================
if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    const payload = commentInput.value.trim();

    if (payload === "") {
      feedback.innerHTML = `<span style="color: #ffaa00;">[WARN] Input stream cannot be blank. Feed entry rejected.</span>`;
      return;
    }

    // Core checking vectors for running cross site scripts
    const basicScriptPattern = /<script>/i.test(payload);
    const eventHandlerPattern =
      /onerror|onload|onclick/i.test(payload) &&
      /<img|<svg|<body/i.test(payload);

    // --- HARD MODE WAF EVALUATION ---
    if (isHardMode) {
      if (basicScriptPattern) {
        feedback.innerHTML = `<span style="color: #ff3333;">[WAF BLOCK] Malicious character signature matching error: The keyword '&lt;script&gt;' was flagged and blocked by the gateway firewall!</span>`;
        resetExfiltration();
        return;
      }
    }

    // --- RENDER INPUT DIRECTLY INSIDE VIEWPORT ---
    // Mimicking the structural dynamic vulnerability of insecure innerHTML compilation
    const newComment = document.createElement("div");
    newComment.style.borderBottom = "1px dashed #232931";
    newComment.style.paddingBottom = "8px";
    newComment.style.marginBottom = "8px";
    newComment.innerHTML = `<strong>Guest_${Math.floor(Math.random() * 900) + 100}:</strong> ${payload}`;
    guestbookFeed.appendChild(newComment);

    // --- EVALUATE SUCCESS CONDITIONS ---
    if (eventHandlerPattern) {
      feedback.innerHTML = `<span style="color: #00ff66;">[SUCCESS] Advanced XSS Bypass Executed! Event handlers triggered background payload. Cookie transmitted.</span>`;
      triggerCookieDump();
    } else if (basicScriptPattern) {
      feedback.innerHTML = `<span style="color: #00ff66;">[SUCCESS] Basic Stored XSS Executed! Script executed seamlessly in template space. Cookie object seized.</span>`;
      triggerCookieDump();
    } else {
      feedback.innerHTML = `<span style="color: #94a3b8;">[INFO] Comment posted safely. The data contained no active script execution components.</span>`;
      resetExfiltration();
    }

    // Clear user input area for next try
    commentInput.value = "";
  });
}

function triggerCookieDump() {
  if (vaultStatus)
    vaultStatus.textContent = "🔓 COOKIE EXFILTRATED: SESSION COMPROMISED";
  if (dbVault) {
    dbVault.classList.add("unlocked");
    dbVault.classList.remove("locked");
  }
  if (dataTable) dataTable.classList.remove("hidden");
}

function resetExfiltration() {
  if (dbVault) {
    dbVault.classList.remove("unlocked");
    dbVault.classList.add("locked");
  }
  if (vaultStatus) vaultStatus.textContent = "🔒 NO COOKIES EXFILTRATED";
  if (dataTable) dataTable.classList.add("hidden");
}

// ==========================================
// 5. EDUCATIONAL PANEL EXPANSION TOGGLE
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
