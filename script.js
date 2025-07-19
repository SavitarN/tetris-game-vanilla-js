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
}
const currentTetromino = new Tetromino("T");
currentTetromino.draw();

document.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "ArrowLeft":
    case "a":
    case "A":
      currentTetromino.x -= 1;
      break;

    case "ArrowRight":
    case "d":
    case "D":
      currentTetromino.x += 1;
      break;

    case "ArrowDown":
    case "s":
    case "S":
      currentTetromino.y += 1;
      break;
  }
});

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  gameGrid.draw();
  currentTetromino.draw();
}

setInterval(gameLoop, 1000 / 60);
