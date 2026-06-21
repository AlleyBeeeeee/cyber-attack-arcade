// ==========================================
// 1. DOM ELEMENT SELECTORS
// ==========================================
const cmdInput = document.getElementById("cmd-input");
const submitBtn = document.getElementById("submit-btn");
const feedback = document.getElementById("terminal-feedback");
const terminalScreen = document.getElementById("terminal-screen");
const diffToggleBtn = document.getElementById("difficulty-toggle-btn");
const intelToggleBtn = document.getElementById("intel-toggle-btn");
const intelContent = document.getElementById("intel-content");

let isHardMode = false;
const hiddenFlag = "CTF{SH3LL_H1J4CK_SUCC3SS_2026}";

// ==========================================
// 2. KEYBOARD EVENT LISTENERS (ENTER KEY)
// ==========================================
if (cmdInput && submitBtn) {
  cmdInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitBtn.click();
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
      diffToggleBtn.textContent = "HARD MODE (SANITY REGEX FILTER ACTIVE)";
      diffToggleBtn.style.color = "#ff3333";
      diffToggleBtn.style.borderColor = "#ff3333";
      feedback.innerHTML = `<span style="color: #ff3333;">[SYS] Input inspection routine active. Blocking standard shell control metacharacters (; and &&).</span>`;
    } else {
      diffToggleBtn.textContent = "EASY MODE (OFF)";
      diffToggleBtn.style.color = "#00ff66";
      diffToggleBtn.style.borderColor = "#00ff66";
      feedback.innerHTML = `<span style="color: #00ff66;">[SYS] Input verification protocols offline. Raw string sequences piped directly to system runtime shell.</span>`;
    }
  });
}

// ==========================================
// 4. COMMAND INJECTION SIMULATION ENGINE
// ==========================================
if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    const userInput = cmdInput.value.trim();

    if (userInput === "") {
      feedback.innerHTML = `<span style="color: #ffaa00;">[WARN] Execution target routing string cannot be empty.</span>`;
      return;
    }

    // Output initialization
    terminalScreen.innerHTML = `root@vulnerable-web-server:~# ping -c 2 ${userInput}\n`;
    feedback.innerHTML = `[RUNNING] Executing backend shell process diagnostic routines...`;

    // --- HARD MODE WAF INSPECTION ---
    if (isHardMode) {
      // Check for explicit standard shell operator tokens
      if (userInput.includes(";") || userInput.includes("&&")) {
        setTimeout(() => {
          terminalScreen.innerHTML += `<span style="color: #ff3333;">[FILTER ERROR] Malicious meta-characters detected. Bash subprocess termination thrown.\nExecution halted by Web Security Filter.</span>`;
          feedback.innerHTML = `<span style="color: #ff3333;">[BLOCK] Command execution denied by active server regex filter parameters.</span>`;
        }, 600);
        return;
      }
    }

    // --- SIMULATED PROCESS LATENCY DELAY ---
    setTimeout(() => {
      // Generate standard utility output strings
      let outputText = `PING ${userInput.split(/[;|]/)[0]} (56 bytes of data):\n64 bytes from ${userInput.split(/[;|]/)[0] || "127.0.0.1"}: icmp_seq=1 ttl=64 time=0.045 ms\n64 bytes from ${userInput.split(/[;|]/)[0] || "127.0.0.1"}: icmp_seq=2 ttl=64 time=0.052 ms\n\n--- diagnostic statistics ---\n2 packets transmitted, 2 received, 0% packet loss\n`;

      // Evaluate if injection characters exist
      const listsFiles = userInput.includes("ls");
      const readsFlag =
        userInput.includes("cat secret_flag.txt") || userInput.includes("cat");
      const hardModeBypassAttempt = userInput.includes("|");

      // Logic gate mapping checks
      if (userInput.includes(";") || hardModeBypassAttempt) {
        outputText += `\n[SHELL OVERRIDE SPANNED - PIPING NEXT COMMAND EQUAL PROTOCOLS]:\n`;

        if (readsFlag) {
          outputText += `<span style="color: #ffcc00; font-weight: bold;">[ACCESS GRANTED] Opening root node system registry file structure...\n====================================\nFLAG FOUND: ${hiddenFlag}\n====================================</span>\n`;
          feedback.innerHTML = `<span style="color: #00ff66;">[SUCCESS] OS Command Injection Exploit Successful! Root flag parameter exposed.</span>`;
        } else if (listsFiles) {
          outputText += `index.html\nstyle.css\napp.js\nsecret_flag.txt\n`;
          feedback.innerHTML = `<span style="color: #ffaa00;">[INFO] System directory mapping listed, but flag text remains unread. Execute 'cat' on target file!</span>`;
        } else {
          outputText += `sh: command not found: instruction syntax string unmapped inside target simulator console.\n`;
          feedback.innerHTML = `<span style="color: #ff3333;">[SQL ERROR] Subprocess connection hijacked, but parameters invalid. Try using 'ls' or 'cat secret_flag.txt'.</span>`;
        }
      } else {
        feedback.innerHTML = `<span style="color: #94a3b8;">[INFO] Diagnostic routing executed cleanly. No unauthorized process calls were intercepted.</span>`;
      }

      terminalScreen.innerHTML += outputText;
      terminalScreen.scrollTop = terminalScreen.scrollHeight;
    }, 1000);
  });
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
