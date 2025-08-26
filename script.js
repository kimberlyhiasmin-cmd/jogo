const container = document.getElementById("puzzle-container");
const message = document.getElementById("message");
const timerDisplay = document.getElementById("timer");

const gridSize = 5; // 5x5
const totalPieces = gridSize * gridSize;
let draggedPiece = null;
let timer;
let seconds = 0;
let interval;

// Cores para alternar
const bgColors = ['#1E1E2F', '#2F1E1E', '#1E2F1E', '#1E2F2F', '#2F2F1E'];
let imageUrl = '';

function startNewGame() {
    clearInterval(interval);
    seconds = 0;
    updateTimer();
  
    // Imagens locais e cores de fundo
    const imagens = [
      'img1.jpg',
      'img2.jpg',
      'img3.jpg',
      'img4.jpg'
    ];
  
    imageUrl = imagens[Math.floor(Math.random() * imagens.length)];
  
    const randomColor = bgColors[Math.floor(Math.random() * bgColors.length)];
    document.body.style.backgroundColor = randomColor;
  
    container.innerHTML = '';
  
    let positions = Array.from({ length: totalPieces }, (_, i) => i);
    shuffle(positions);
  
    positions.forEach(pos => {
      const piece = document.createElement("div");
      piece.classList.add("piece");
      piece.draggable = true;
      piece.dataset.position = pos;
      piece.style.backgroundImage = `url('${imageUrl}')`;
      piece.style.backgroundPosition = `${-(pos % gridSize) * 150}px ${-Math.floor(pos / gridSize) * 150}px`;
  
      piece.addEventListener("dragstart", dragStart);
      piece.addEventListener("dragover", dragOver);
      piece.addEventListener("drop", drop);
      piece.addEventListener("dragenter", dragEnter);
      piece.addEventListener("dragleave", dragLeave);
  
      container.appendChild(piece);
    });
  
    message.textContent = '';
    startTimer();
  }
  

function dragStart() {
  draggedPiece = this;
  setTimeout(() => this.style.opacity = "0.5", 0);
}

function dragOver(e) {
  e.preventDefault();
}

function dragEnter(e) {
  e.preventDefault();
  this.style.border = "2px dashed #00ffcc";
}

function dragLeave() {
  this.style.border = "1px solid #444";
}

function drop() {
  this.style.border = "1px solid #444";
  draggedPiece.style.opacity = "1";

  const tempPos = draggedPiece.dataset.position;
  draggedPiece.dataset.position = this.dataset.position;
  this.dataset.position = tempPos;

  const tempBG = draggedPiece.style.backgroundPosition;
  draggedPiece.style.backgroundPosition = this.style.backgroundPosition;
  this.style.backgroundPosition = tempBG;

  checkWin();
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function checkWin() {
  const pieces = document.querySelectorAll(".piece");
  const correct = Array.from(pieces).every((piece, index) => {
    return parseInt(piece.dataset.position) === index;
  });

  if (correct) {
    clearInterval(interval);
    message.textContent = `🎉 Você completou em ${formatTime(seconds)}!`;
  } else {
    message.textContent = '';
  }
}

// Cronômetro
function startTimer() {
  interval = setInterval(() => {
    seconds++;
    updateTimer();
  }, 1000);
}

function updateTimer() {
  timerDisplay.textContent = `⏱️ ${formatTime(seconds)}`;
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

// Tela cheia
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

// Começar ao carregar
startNewGame();
