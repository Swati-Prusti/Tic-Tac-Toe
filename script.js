let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameMode = "player";
let gameOver = false;

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");

function startGame(mode) {
    gameMode = mode;
    resetGame();
}

function createBoard() {
    boardElement.innerHTML = "";
    board.forEach((cell, index) => {
        const cellElement = document.createElement("div");
        cellElement.classList.add("cell");
        cellElement.textContent = cell;
        cellElement.addEventListener("click", () => makeMove(index, cellElement));
        boardElement.appendChild(cellElement);
    });
}

function makeMove(index, cellElement) {
    if (board[index] === "" && !gameOver) {
        board[index] = currentPlayer;
        cellElement.textContent = currentPlayer;
        cellElement.classList.add("placed");

        if (checkWin()) {
            statusElement.textContent = `${currentPlayer} Wins! 🎉`;
            gameOver = true;
            return;
        }
        if (board.every(cell => cell !== "")) {
            statusElement.textContent = "It's a Draw!";
            gameOver = true;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";

        if (gameMode === "computer" && currentPlayer === "O" && !gameOver) {
            setTimeout(computerMove, 500);
        }
    }
}

function computerMove() {
    let emptyCells = board.map((val, idx) => val === "" ? idx : null).filter(val => val !== null);
    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const cellElement = boardElement.children[randomIndex];
    makeMove(randomIndex, cellElement);
}

function checkWin() {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    return winPatterns.some(pattern => {
        return pattern.every(index => board[index] === currentPlayer);
    });
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;
    statusElement.textContent = "";
    createBoard();
}

createBoard();
