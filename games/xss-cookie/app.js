const commentInput = document.getElementById("comment-input");
const postBtn = document.getElementById("post-btn");
const commentsStream = document.getElementById("comments-stream");
const cookieAsset = document.getElementById("cookie-asset");
const lootVault = document.getElementById("loot-vault");
const vaultStatus = document.querySelector(".vault-status");
const stolenDataLog = document.getElementById("stolen-data-log");
const lootOutput = document.getElementById("loot-output");

postBtn.addEventListener("click", () => {
  const userInput = commentInput.value.trim();
  if (!userInput) return;

  // 1. Create and render the new comment text visually onto the board
  const newComment = document.createElement("div");
  newComment.className = "comment";
  newComment.innerHTML = `<strong>Hacker:</strong> ${userInput}`;
  commentsStream.appendChild(newComment);
  commentsStream.scrollTop = commentsStream.scrollHeight; // Autoscroll to bottom

  // 2. Evaluate if input matches standard JavaScript execution snippets
  const hasScriptTags =
    userInput.toLowerCase().includes("<script>") &&
    userInput.toLowerCase().includes("</script>");
  const hasMaliciousJS =
    userInput.toLowerCase().includes("cookie") ||
    userInput.toLowerCase().includes("steal");

  if (
    hasScriptTags ||
    (userInput.toLowerCase().includes("javascript:") && hasMaliciousJS)
  ) {
    // Trigger Exfiltration Game Simulation Animation Routine
    setTimeout(() => {
      // Animate cookie sliding out of browser mockup
      cookieAsset.classList.add("exfiltrated");

      setTimeout(() => {
        // Unlock Hacker command receiver vault frame state
        vaultStatus.textContent = "🔓 LOOT CAPTURED SECURELY";
        lootVault.classList.add("unlocked");
        stolenDataLog.classList.remove("hidden");

        // Print hijacked text variables dynamically onto the interface
        lootOutput.textContent =
          "document.cookie => 'SESSION_ID=XYZ_ADMIN_TOKEN_777'";
      }, 1000);
    }, 600);
  }

  // Reset input text box box parameters
  commentInput.value = "";
});

// System Intel Toggle Panel Logic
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
