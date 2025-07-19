const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const cols = 10;
const rows = 20;
const blockSize = 30;

canvas.width = cols * blockSize;
canvas.height = rows * blockSize;
