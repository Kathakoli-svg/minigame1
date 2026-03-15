let score = 0;
const winScore = 10;
const timeLimit = 30; // seconds within which player must win
let timeRemaining = timeLimit;
let moleInterval = null; // stores the interval for game loop
let timerInterval = null;
const holes = document.querySelectorAll(".hole");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timeLimit");
const statusDisplay = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

function randomHole() {
  const index = Math.floor(Math.random() * holes.length);
  return holes[index];
}

function updateTimer() {
  if (timerDisplay) {
    timerDisplay.textContent = timeRemaining;
  }
}

function setStatus(message, statusType = "info") {
  if (!statusDisplay) return;

  if (!message) {
    statusDisplay.textContent = "";
    statusDisplay.classList.remove(
      "status-info",
      "status-success",
      "status-warning",
      "status-error",
    );
    statusDisplay.style.display = "none";
    return;
  }

  statusDisplay.textContent = message;
  statusDisplay.classList.remove(
    "status-info",
    "status-success",
    "status-warning",
    "status-error",
  );
  statusDisplay.classList.add(`status-${statusType}`);
  statusDisplay.style.display = "inline-block";
}

function stopGame(message, statusType = "error") {
  clearInterval(moleInterval);
  moleInterval = null;
  clearInterval(timerInterval);
  timerInterval = null;
  startBtn.disabled = true;

  setStatus(message || "Game stopped", statusType);
}

function checkGameState() {
  if (score >= winScore) {
    stopGame("You win! 🎉", "success");
    return;
  }

  if (timeRemaining <= 0) {
    stopGame("Game over 😞 - time's up", "error");
    return;
  }
}

function showMole() {
  const hole = randomHole();
  const mole = document.createElement("img");
  mole.src = "mole.png"; // your mole image
  mole.classList.add("mole-img");

  // Click mole to score
  mole.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    mole.remove();
    checkGameState();
  });

  hole.appendChild(mole);

  // Mole disappears after 1 second
  setTimeout(() => {
    if (hole.contains(mole)) {
      mole.remove();
      checkGameState();
    }
  }, 1000);
}

function startGame() {
  if (moleInterval) return;

  timeRemaining = timeLimit;
  updateTimer();

  timerInterval = setInterval(() => {
    if (timeRemaining <= 0) {
      timeRemaining = 0;
      updateTimer();
      checkGameState();
      return;
    }

    timeRemaining -= 1;
    if (timeRemaining < 0) timeRemaining = 0;
    updateTimer();

    if (timeRemaining <= 0) {
      checkGameState();
    }
  }, 1000);

  moleInterval = setInterval(showMole, 1200);
  startBtn.disabled = false;
}

// Start button
startBtn.addEventListener("click", () => {
  startGame();
});

// Reset button
resetBtn.addEventListener("click", () => {
  clearInterval(moleInterval);
  moleInterval = null;

  // Remove all moles
  holes.forEach((hole) => {
    const mole = hole.querySelector(".mole-img");
    if (mole) mole.remove();
  });

  // Reset score
  score = 0;
  timeRemaining = timeLimit;
  scoreDisplay.textContent = score;
  updateTimer();

  // Clear previous status message from previous round
  setStatus("");

  // Re-enable start when resetting
  startBtn.disabled = false;

  // Start immediately after reset
  startGame();
});
