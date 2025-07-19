const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const cols = 10;
const rows = 20;
const blockSize = 30;

canvas.width = cols * blockSize;
canvas.height = rows * blockSize;

function drawBlock(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x * blockSize, y * blockSize, blockSize, blockSize);
}

<<<<<<< HEAD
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

=======
>>>>>>> develop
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
<<<<<<< HEAD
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
=======
}
const currentTetromino = new Tetromino("T");
>>>>>>> develop
currentTetromino.draw();

document.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "ArrowLeft":
    case "a":
    case "A":
<<<<<<< HEAD
      if (!checkCollision(currentTetromino, -1, 0)) {
        currentTetromino.x -= 1;
      }
=======
      currentTetromino.x -= 1;
>>>>>>> develop
      break;

    case "ArrowRight":
    case "d":
    case "D":
<<<<<<< HEAD
      if (!checkCollision(currentTetromino, 1, 0)) {
        currentTetromino.x += 1;
      }
=======
      currentTetromino.x += 1;
>>>>>>> develop
      break;

    case "ArrowDown":
    case "s":
    case "S":
<<<<<<< HEAD
      if (!checkCollision(currentTetromino, 0, 1)) {
        currentTetromino.y += 1;
      }
      break;
    case "ArrowUp":
    case "w":
    case "W":
      currentTetromino.rotate();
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

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  dropCounter++;
  // attempt to move down every few frames
  if (dropCounter >= dropInterval) {
    if (!checkCollision(currentTetromino, 0, 1)) {
      currentTetromino.y += 1;
    } else {
      //if it can't move down lock it
      lockTetromino(currentTetromino);
      //drop a random tetromino

      currentTetromino = new Tetromino(getRandomType());
    }
    dropCounter = 0;
  }

=======
      currentTetromino.y += 1;
      break;
  }
});

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
>>>>>>> develop
  gameGrid.draw();
  currentTetromino.draw();
}

setInterval(gameLoop, 1000 / 60);
<<<<<<< HEAD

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
  for (let row = 0; row < tetromino.shape.length; row++) {
    for (let col = 0; col < tetromino.shape[row].length; col++) {
      if (tetromino.shape[row][col] !== 0) {
        const gridX = tetromino.x + col;
        const gridY = tetromino.y + row;

        if (gridY >= 0) {
          gameGrid.grid[gridY][gridX] = tetromino.color;
        }
      }
    }
  }
}
=======
>>>>>>> develop
