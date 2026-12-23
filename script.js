const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

let gameStarted = false;

function drawInitialTrack() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Factory floor track
  ctx.fillStyle = "#2b3038";
  ctx.fillRect(0, 380, canvas.width, 160);

  // Lane markings
  ctx.strokeStyle = "#f5b700";
  ctx.lineWidth = 4;
  ctx.setLineDash([28, 20]);
  ctx.beginPath();
  ctx.moveTo(0, 460);
  ctx.lineTo(canvas.width, 460);
  ctx.stroke();
  ctx.setLineDash([]);

  // Placeholder HUD text
  ctx.fillStyle = "#f4f6f8";
  ctx.font = "bold 20px Segoe UI, sans-serif";
  ctx.fillText("Factory Sprint (G0071) - Ready", 24, 42);
}

function startGame() {
  if (gameStarted) return;
  gameStarted = true;
  startScreen.style.display = "none";
  canvas.hidden = false;
  drawInitialTrack();
}

startBtn.addEventListener("click", startGame);
