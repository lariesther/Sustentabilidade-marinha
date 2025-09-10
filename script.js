const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const recordMessage = document.getElementById("recordMessage");
const bgMusic = document.getElementById("bgMusic");

let score = 0;
let itemInterval;

// Volume da música
bgMusic.volume = 0.2;

// Carrega ou inicia maior pontuação
let highScore = localStorage.getItem("highScore") || 0;
highScoreDisplay.textContent = "🏆 Maior Pontuação: " + highScore;

let newRecordShown = false; // Para mostrar aviso apenas uma vez por jogo

// Movimento do peixinho
document.addEventListener("keydown", (e) => {
  const left = parseInt(window.getComputedStyle(player).getPropertyValue("left"));
  if (e.key === "ArrowLeft" && left > 0) {
    player.style.left = left - 20 + "px";
  }
  if (e.key === "ArrowRight" && left < 360) {
    player.style.left = left + 20 + "px";
  }
});

function createItem(type) {
  const item = document.createElement("div");
  item.classList.add(type);
  item.innerText = type === "lixo" ? "🗑️" : "🐚";
  item.style.left = Math.floor(Math.random() * 370) + "px";
  gameArea.appendChild(item);

  let fallInterval = setInterval(() => {
    const itemTop = parseInt(window.getComputedStyle(item).getPropertyValue("top"));
    if (itemTop >= 470) {
      clearInterval(fallInterval);
      item.remove();
    } else {
      item.style.top = itemTop + 5 + "px";
    }

    const playerLeft = parseInt(window.getComputedStyle(player).getPropertyValue("left"));
    const itemLeft = parseInt(item.style.left);

    if (
      itemTop > 430 &&
      itemLeft >= playerLeft - 20 &&
      itemLeft <= playerLeft + 40
    ) {
      if (type === "lixo") {
        clearInterval(fallInterval);
        endGame();
      } else if (type === "concha") {
        score++;
        scoreDisplay.textContent = "Pontuação: " + score;

        // Novo recorde?
        if (score > highScore) {
          highScore = score;
          localStorage.setItem("highScore", highScore);
          highScoreDisplay.textContent = "🏆 Maior Pontuação: " + highScore;

          if (!newRecordShown) {
            showNewRecordMessage();
            newRecordShown = true;
          }
        }

        clearInterval(fallInterval);
        item.remove();
      }
    }
  }, 30);
}

function showNewRecordMessage() {
  recordMessage.style.display = "block";
  setTimeout(() => {
    recordMessage.style.display = "none";
  }, 2000); // Esconde após 2 segundos
}

function startGame() {
  score = 0;
  newRecordShown = false;
  scoreDisplay.textContent = "Pontuação: 0";

  itemInterval = setInterval(() => {
    const type = Math.random() < 0.7 ? "lixo" : "concha";
    createItem(type);
  }, 1000);
}

function endGame() {
  clearInterval(itemInterval);
  alert("💀 Você encostou no lixo!\nPontuação final: " + score);
  location.reload();
}

startGame();
