const timerDisplay = document.getElementById("countdown-timer");
const statusDisplay = document.getElementById("status-display");
const killswitchInput = document.getElementById("killswitch-input");
const defendBtn = document.getElementById("defend-btn");
const feedback = document.getElementById("terminal-feedback");

let timeLeft = 30;
let gameActive = true;
let encryptionInterval;
let countdownInterval;

const files = [
  { id: "f1", name: "financials.xlsx" },
  { id: "f2", name: "payroll_2026.csv" },
  { id: "f3", name: "core_source.git" },
  { id: "f4", name: "network_map.pdf" },
  { id: "f5", name: "database_backup.bak" },
  { id: "f6", name: "executive_brief.docx" },
];

let encryptedCount = 0;

// 1. Core Threat Simulation Loop (Encrypts a file every 5 seconds)
function startMalwareAttack() {
  encryptionInterval = setInterval(() => {
    if (encryptedCount < files.length && gameActive) {
      const targetFile = document.getElementById(files[encryptedCount].id);
      targetFile.classList.add("encrypted");
      targetFile.textContent = `🔒 ${files[encryptedCount].name}.locked`;
      encryptedCount++;

      if (encryptedCount === files.length) {
        gameOver(false);
      }
    }
  }, 4500);

  // 2. Countdown Clock ticking downwards
  countdownInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `00:${timeLeft < 10 ? "0" + timeLeft : timeLeft}`;

    if (timeLeft <= 0) {
      gameOver(false);
    }
  }, 1000);
}

// 3. Countermeasure Triage Evaluation Logic
defendBtn.addEventListener("click", () => {
  if (!gameActive) return;
  const submission = killswitchInput.value.trim().toLowerCase();

  if (submission === "sinkhole.wanna-kill.local") {
    gameOver(true);
  } else {
    feedback.innerHTML = `<span style="color: #ff3333;">[ERROR] Active callback failed. Payload rejected by security daemon. The clock is ticking!</span>`;
  }
});

function gameOver(isWin) {
  gameActive = false;
  clearInterval(encryptionInterval);
  clearInterval(countdownInterval);

  if (isWin) {
    statusDisplay.textContent =
      "🟢 DEFENSE ACTIVE: MALWARE BLOCK CHAIN DEPLOYED SUCCESSFULLY";
    statusDisplay.style.borderColor = "#00ff66";
    statusDisplay.style.color = "#00ff66";
    statusDisplay.style.background = "rgba(0, 255, 102, 0.1)";
    feedback.innerHTML = `<span style="color: #00ff66;">[SUCCESS] Sinkhole registered securely. Ransomware process killed globally. Incident handled cleanly!</span>`;
  } else {
    statusDisplay.textContent =
      "💀 CRITICAL SYSTEM BREACH: TOTAL SERVER ENCRYPTION COMPLETED";
    feedback.innerHTML = `<span style="color: #ff3333;">[FAIL] Incident Response timeline exceeded. All assets lost to encryption logic. Requesting offsite backups.</span>`;
  }
}

// Initialize attack execution instantly on window render
window.onload = startMalwareAttack;

// System Intel Toggle Panel Logic
const intelToggleBtn = document.getElementById("intel-toggle-btn");
const intelContent = document.getElementById("intel-content");
intelToggleBtn.addEventListener("click", () => {
  intelContent.classList.toggle("hidden");
  intelToggleBtn.textContent = intelContent.classList.contains("hidden")
    ? "📡 FETCH SYSTEM INTEL (DEFINITIONS)"
    : "📡 CLOSE SYSTEM INTEL PANEL";
});
