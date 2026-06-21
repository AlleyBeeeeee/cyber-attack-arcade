// ==========================================
// 1. DOM ELEMENT SELECTORS
// ==========================================
const domainInput = document.getElementById("domain-input");
const submitBtn = document.getElementById("submit-btn");
const resetBtn = document.getElementById("reset-btn");
const feedback = document.getElementById("terminal-feedback");
const networkStream = document.getElementById("network-stream");
const percentageCounter = document.getElementById("percentage-counter");
const progressFill = document.getElementById("progress-fill");
const dbVault = document.getElementById("db-vault");
const dataTable = document.getElementById("data-table");
const vaultStatus = document.querySelector(".vault-status");
const diffToggleBtn = document.getElementById("difficulty-toggle-btn");
const intelToggleBtn = document.getElementById("intel-toggle-btn");
const intelContent = document.getElementById("intel-content");

let isHardMode = false;
let cryptoProgress = 0;
let clockTicker = null;
const targetKillSwitch = "iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea.com";

const noiseDomains = [
  "api.internal-metrics.local",
  "db-cluster-01.local",
  "cdn.globalassets.net",
  "auth-service.security.internal",
  "telemetry.os-update.com",
  "heartbeat.node-check.local",
];

// ==========================================
// 2. TIMED SIMULATION LOGIC
// ==========================================
function startRansomwareCycle() {
  clearInterval(clockTicker);
  cryptoProgress = 0;
  networkStream.innerHTML = "";
  if (domainInput) domainInput.value = "";

  feedback.innerHTML = `<span style="color: #ff3333;">[ALERT] Encryption routine running... Find and sinkhole the callout address immediately!</span>`;
  if (vaultStatus) vaultStatus.textContent = "⚠️ SYSTEM ARRAY COMPROMISED";

  // Set speed based on mode: Hard mode ticks up much faster!
  const tickSpeed = isHardMode ? 200 : 500;

  clockTicker = setInterval(() => {
    cryptoProgress += 1;
    if (percentageCounter) percentageCounter.textContent = `${cryptoProgress}%`;
    if (progressFill) progressFill.style.width = `${cryptoProgress}%`;

    // Generate network logs continuously
    generateNetworkLog();

    // Failure Condition reached
    if (cryptoProgress >= 100) {
      clearInterval(clockTicker);
      feedback.innerHTML = `<span style="color: #ff0000; font-weight:bold;">[FATAL] 100% ENCRYPTED. Total system lockdown complete. Assets lost.</span>`;
      if (vaultStatus)
        vaultStatus.textContent = "🔒 STORAGE VAULT FOREVER CRYPTO-LOCKED";
    }
  }, tickSpeed);
}

function generateNetworkLog() {
  const timestamp = new Date().toISOString().slice(11, 19);
  let logLine = "";

  if (isHardMode) {
    // HARD MODE: Flood the screen with noise, occasionally dropping the target
    const diceRoll = Math.random();
    if (diceRoll > 0.85) {
      // Drop the actual target domain
      logLine = `[${timestamp}] <span style="color: #ffcc00; font-weight:bold;">OUTBOUND DNS QUERY -> DST: ${targetKillSwitch} | STATUS: NXDOMAIN (UNREGISTERED)</span>\n`;
    } else {
      // Drop common internal server traffic background noise
      const randomNoise =
        noiseDomains[Math.floor(Math.random() * noiseDomains.length)];
      logLine = `[${timestamp}] OUTBOUND TCP/IP - SRC: 192.168.1.45 -> DST: ${randomNoise} | STATUS: ALLOWED\n`;
    }
  } else {
    // EASY MODE: Quiet stream, only drops the target domain every few cycles
    if (cryptoProgress % 5 === 0) {
      logLine = `[${timestamp}] <span style="color: #ffcc00; font-weight:bold;">OUTBOUND DNS QUERY -> DST: ${targetKillSwitch} | STATUS: NXDOMAIN (UNREGISTERED)</span>\n`;
    }
  }

  if (logLine !== "") {
    networkStream.innerHTML += logLine;
    networkStream.scrollTop = networkStream.scrollHeight; // Auto-scroll to track live packets
  }
}

// ==========================================
// 3. EVENT LISTENERS
// ==========================================
if (diffToggleBtn) {
  diffToggleBtn.addEventListener("click", () => {
    isHardMode = !isHardMode;
    if (isHardMode) {
      diffToggleBtn.textContent = "HARD MODE (TRAFFIC NOISE OVERLOAD)";
      diffToggleBtn.style.color = "#ff3333";
      diffToggleBtn.style.borderColor = "#ff3333";
    } else {
      diffToggleBtn.textContent = "EASY MODE (CLEAN STREAM)";
      diffToggleBtn.style.color = "#00ff66";
      diffToggleBtn.style.borderColor = "#00ff66";
    }
    startRansomwareCycle();
  });
}

if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    const userAttempt = domainInput.value.trim().toLowerCase();

    if (cryptoProgress >= 100) {
      feedback.innerHTML = `<span style="color: #ff3333;">[ERROR] Too late. Cryptographic algorithms have already locked down system assets. REBOOT required.</span>`;
      return;
    }

    if (userAttempt === targetKillSwitch) {
      clearInterval(clockTicker);
      feedback.innerHTML = `<span style="color: #00ff66; font-weight:bold;">[SUCCESS] Sinkhole Registered! Ransomware kill-switch initiated safely. System saved!</span>`;
      if (vaultStatus)
        vaultStatus.textContent =
          "🔓 ENCRYPTION HALTED: NETWORK SINKHOLE ACTIVE";
      if (dbVault) {
        dbVault.classList.add("unlocked");
        dbVault.classList.remove("locked");
      }
      if (dataTable) dataTable.classList.remove("hidden");
    } else {
      feedback.innerHTML = `<span style="color: #ffaa00;">[FAIL] Registration Rejected. '${userAttempt}' is not the correct execution vector. Scan logs!</span>`;
    }
  });
}

if (domainInput) {
  domainInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitBtn.click();
    }
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", startRansomwareCycle);
}

// Start simulation on engine initialization
startRansomwareCycle();

// ==========================================
// 4. EDUCATIONAL PANEL EXPANSION TOGGLE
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
