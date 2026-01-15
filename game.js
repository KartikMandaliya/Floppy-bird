const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// MEDIA
const startSound = document.getElementById("startSound");
const loseSound = document.getElementById("loseSound");
const winScreen = document.getElementById("winScreen");
const winVideo = document.getElementById("winVideo");
const winText = document.getElementById("winText");
const winRestart = document.getElementById("winRestart");

// GAME VARIABLES
let birdY;
let velocity;
let pipes;
let score;
let gameStopped;
let gameStarted;
let gameWon;
let startSoundPlayed;

// CONSTANTS
const gravity = 0.3;
const jumpStrength = -5;
const pipeGap = 130;
const pipeSpeed = 2;
const WIN_SCORE = 10;

// MESSAGES
const restartMessages = [
  "Flower trusted you… maybe too much 🥲",
  "It’s okay, Flower forgives you 🐤💗",
  "That pipe was rude 😤",
  "One more try pls 🥺",
  "Still cute though 🥹"
];

// JUMP FUNCTION
function jumpBird() {
  if (!gameStarted) {
    gameStarted = true;

    if (!startSoundPlayed) {
      startSound.play();
      startSoundPlayed = true;
    }
  }

  if (!gameStopped) velocity = jumpStrength;
}

// INPUTS
canvas.addEventListener("click", jumpBird);
document.addEventListener("keydown", e => {
  if (e.code === "Space" && !e.repeat) {
    e.preventDefault();
    jumpBird();
  }
});

// CREATE PIPE
function createPipe() {
  if (!gameStarted || gameStopped || gameWon) return;

  const top = Math.random() * 200 + 40;
  pipes.push({ x: canvas.width, top, passed: false });
}

// RESET GAME
function resetGame() {
  birdY = canvas.height / 2;
  velocity = 0;
  pipes = [];
  score = 0;
  gameStopped = false;
  gameStarted = false;
  gameWon = false;
  startSoundPlayed = false;

  canvas.style.display = "block";

  // Hide win screen
  winScreen.style.display = "none";
  winVideo.pause();
  winVideo.currentTime = 0;
  winVideo.style.opacity = 0;
  winText.style.opacity = 0;
  winRestart.style.opacity = 0;

  // Hide restart screen
  document.getElementById("restartScreen").style.display = "none";
}

// GAME OVER
function gameOver() {
  if (gameStopped) return;

  gameStopped = true;
  loseSound.play();

  document.getElementById("endTitle").innerText = "😵 Oops…";
  document.getElementById("restartText").innerHTML =
    restartMessages[Math.floor(Math.random() * restartMessages.length)] +
    "<br><br><strong>You already won my heart ❤️<br>Happy Birthday 🎂</strong>";

  document.getElementById("restartScreen").style.display = "block";
}

// WIN GAME
function winGame() {
  if (gameWon) return;

  gameWon = true;
  gameStopped = true;

  // Hide canvas & restart screen
  canvas.style.display = "none";
  document.getElementById("restartScreen").style.display = "none";

  // Show win screen
  winScreen.style.display = "block";
  winVideo.style.opacity = 1;
  winVideo.play();
  winVideo.loop = true;

  winText.style.opacity = 1;
  winRestart.style.opacity = 1;
}

// RESTART GAME
function restartGame() {
  resetGame();
}

// GAME LOOP
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "26px Arial";
  ctx.fillText("🌸", 50, birdY);

  if (gameStarted && !gameStopped) {
    velocity += gravity;
    birdY += velocity;

    pipes.forEach(p => {
      p.x -= pipeSpeed;
      ctx.fillRect(p.x, 0, 30, p.top);
      ctx.fillRect(p.x, p.top + pipeGap, 30, canvas.height);

      // COLLISION
      if (50 > p.x && 50 < p.x + 30 && (birdY < p.top + 5 || birdY > p.top + pipeGap - 5)) {
        gameOver();
      }

      // SCORE
      if (!p.passed && p.x + 30 < 50) {
        p.passed = true;
        score++;
        if (score === WIN_SCORE) winGame();
      }
    });

    pipes = pipes.filter(p => p.x > -30);

    // CEILING / GROUND
    if (birdY > canvas.height - 10 || birdY < 10) {
      gameOver();
    }
  }

  ctx.fillText("Score: " + score + " / " + WIN_SCORE, 10, 30);
  requestAnimationFrame(update);
}

// START
resetGame();
setInterval(createPipe, 1500);
update();


