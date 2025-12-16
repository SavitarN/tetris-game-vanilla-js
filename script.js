const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let gameStarted = false;
let gameInterval;

document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("startModal").style.display = "none";
  startGameLoop();
});
function startGameLoop() {
  if (!gameStarted) {
    gameStarted = true;
    gameInterval = setInterval(gameLoop, 1000 / 60);
  }
}
// sound
const sounds = {
  move: new Audio("sounds/move.wav"),
  rotate: new Audio("sounds/rotate.wav"),
  lock: new Audio("sounds/lock.wav"),
  lineBreak: new Audio("sounds/brokeSound.wav"),
  gameOver: new Audio("sounds/gameOver.wav"),
};
const cols = 10;
const rows = 20;
const blockSize = 30;

canvas.width = cols * blockSize;
canvas.height = rows * blockSize;

function drawBlock(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x * blockSize, y * blockSize, blockSize, blockSize);

  ctx.strokeStyle = "#222"; // or any border color like "black"
  ctx.lineWidth = 2; // thickness of the border
  ctx.strokeRect(x * blockSize, y * blockSize, blockSize, blockSize);
}

// Utility class : matrix rotation function
function rotateMatrix(matrix) {
  const size = matrix.length;
  const result = [];

  for (let i = 0; i < size; i++) {
    result.push([]);
    for (let j = 0; j < size; j++) {
      result[i][j] = matrix[size - j - 1][i];
    }
  }

  return result;
}

// grid of 10 by 20
class Grid {
  constructor(rows, cols) {
    this.rows = rows; //20
    this.cols = cols; //10
    this.grid = this.CreateEmptyGrid();
  }

  CreateEmptyGrid() {
    const gridArr = [];
    for (let i = 0; i < this.rows; i++) {
      gridArr.push(new Array(this.cols).fill(0));
    }
    return gridArr;
  }

  draw() {
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        if (this.grid[i][j] !== 0) {
          drawBlock(j, i, this.grid[i][j]);
        } else {
          ctx.strokeStyle = "#444";
          ctx.strokeRect(j * blockSize, i * blockSize, blockSize, blockSize);
        }
      }
    }
  }
}
const gameGrid = new Grid(rows, cols);
gameGrid.draw();

//now we create Tetromino class//
const TETROMINOES = {
  I: {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    color: "#00f0f0",
  },
  O: {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: "#f0f000",
  },
  T: {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#a000f0",
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
    color: "#00f000",
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
    color: "#f00000",
  },
  J: {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#0000f0",
  },
  L: {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#f0a000",
  },
};

class Tetromino {
  constructor(type) {
    this.type = type;
    this.shape = TETROMINOES[type].shape;
    this.color = TETROMINOES[type].color;

    this.x = 3; // to center horizontally
    this.y = 0; // vertically
  }

  draw() {
    for (let row = 0; row < this.shape.length; row++) {
      for (let col = 0; col < this.shape[row].length; col++) {
        if (this.shape[row][col] !== 0) {
          drawBlock(this.x + col, this.y + row, this.color);
        }
      }
    }
  }
  rotate() {
    const rotatedShape = rotateMatrix(this.shape);

    // Temporarily apply the rotation to test collision
    const originalShape = this.shape;
    this.shape = rotatedShape;

    if (checkCollision(this, 0, 0)) {
      this.shape = originalShape; // revert if invalid
    }
  }
}
let currentTetromino = new Tetromino("T");
currentTetromino.draw();

document.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "ArrowLeft":
    case "a":
    case "A":
      if (!checkCollision(currentTetromino, -1, 0)) {
        currentTetromino.x -= 1;
        sounds.move.play();
      }
      break;

    case "ArrowRight":
    case "d":
    case "D":
      if (!checkCollision(currentTetromino, 1, 0)) {
        currentTetromino.x += 1;
        sounds.move.play();
      }
      break;

    case "ArrowDown":
    case "s":
    case "S":
      if (!checkCollision(currentTetromino, 0, 1)) {
        currentTetromino.y += 1;
        sounds.move.play();
      }
      break;
    case "ArrowUp":
    case "w":
    case "W":
      currentTetromino.rotate();
      sounds.rotate.play();
      break;

    case "r":
    case "R":
      if (isGameOver) {
        restartGame();
      }
      break;
  }
});

function getRandomType() {
  const types = Object.keys(TETROMINOES);
  const randomIndex = Math.floor(Math.random() * types.length);
  return types[randomIndex];
}

let dropCounter = 0;
let dropInterval = 30;
let isGameOver = false;

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (isGameOver) {
    endGame();
    return;
  }

  dropCounter++;
  // attempt to move down every few frames
  if (dropCounter >= dropInterval) {
    if (!checkCollision(currentTetromino, 0, 1)) {
      currentTetromino.y += 1;
    } else {
      //if it can't move down lock it
      lockTetromino(currentTetromino);
      const lines = clearLines();
      console.log("lines-cleared", lines);
      if (lines > 0) {
        const lineScore = [0, 100, 300, 500, 800];
        score += lineScore[lines] || lines * 200;
      }
      //drop a random tetromino

      currentTetromino = new Tetromino(getRandomType());

      if (checkCollision(currentTetromino, 0, 0)) {
        endGame();
        return;
      }
    }
    dropCounter = 0;
  }

  gameGrid.draw();
  currentTetromino.draw();
  updateScore();
}

// setInterval(gameLoop, 1000 / 60);

// Checking collision

function checkCollision(tetromino, dx, dy) {
  for (let row = 0; row < tetromino.shape.length; row++) {
    for (let col = 0; col < tetromino.shape[row].length; col++) {
      if (tetromino.shape[row][col] !== 0) {
        const newX = tetromino.x + col + dx;
        const newY = tetromino.y + row + dy;

        // if shapes are going out of wall in left or right
        if (newX < 0 || newX >= cols) {
          return true;
        }

        // if shapes are going out of wall in top or bottom
        if (newY >= rows) {
          return true;
        }

        // Collision with settled blocks
        if (newY >= 0 && gameGrid.grid[newY][newX] !== 0) {
          return true;
        }
      }
    }
  }
  return false;
}

// locking the shape if it reach bottom
function lockTetromino(tetromino) {
  sounds.lock.play();
  for (let row = 0; row < tetromino.shape.length; row++) {
    for (let col = 0; col < tetromino.shape[row].length; col++) {
      if (tetromino.shape[row][col] !== 0) {
        const gridX = tetromino.x + col;
        const gridY = tetromino.y + row;

        if (gridY < 0) {
          endGame();
          return;
        }

        gameGrid.grid[gridY][gridX] = tetromino.color;
      }
    }
  }
}

// line clearing//
function clearLines() {
  let linesCleared = 0;

  for (let row = gameGrid.rows - 1; row >= 0; row--) {
    if (gameGrid.grid[row].every((cell) => cell !== 0)) {
      gameGrid.grid.splice(row, 1);
      gameGrid.grid.unshift(new Array(gameGrid.cols).fill(0));
      linesCleared++;
      sounds.lineBreak.play();
      row++; // recheck the shifted row
    }
  }

  return linesCleared;
}

// score
let score = 0;
function updateScore() {
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText(`Score:${score}`, 10, 25);
}

function endGame() {
  isGameOver = true;
  sounds.gameOver.play();
  ctx.fillStyle = "red";
  ctx.font = "bold 32px Arial";
  ctx.fillText("Game Over !!", canvas.width / 2 - 90, canvas.height / 2);
  ctx.font = "20px Arial";
  ctx.fillStyle = "White";
  ctx.fillText(
    "Press R to Restart",
    canvas.width / 2 - 85,
    canvas.height / 2 + 40
  );
}

function restartGame() {
  isGameOver = false;
  score = 0;
  gameGrid.grid = gameGrid.CreateEmptyGrid();
  currentTetromino = new Tetromino(getRandomType());
}

// restart game
document.getElementById("restartBtn").addEventListener("click", () => {
  if (confirm("Are you Sure You want to restart the game")) {
    restartGame();
  }
});
