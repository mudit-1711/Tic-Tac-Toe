const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const message = document.getElementById('message');
const restartBtn = document.getElementById('restart');
const pvpBtn = document.getElementById('pvp');
const pvcBtn = document.getElementById('pvc');

let boardState = Array(9).fill('');
let currentPlayer = 'X';
let gameActive = false;
let mode = ''; // 'pvp' or 'pvc'

const winningCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// Start game
function startGame(selectedMode) {
    mode = selectedMode;
    boardState.fill('');
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x','o');
        cell.style.pointerEvents = 'auto';
    });
    currentPlayer = 'X';
    gameActive = true;
    message.textContent = `Current Turn: ${currentPlayer}`;
}

// Check winner
function checkWinner() {
    let won = false;
    for(let combo of winningCombos) {
        const [a,b,c] = combo;
        if(boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            won = true;
            break;
        }
    }

    if(won) {
        message.textContent = `${currentPlayer} Wins! 🎉`;
        gameActive = false;
        cells.forEach(cell => cell.style.pointerEvents = 'none');
    } else if(!boardState.includes('')) {
        message.textContent = "It's a Draw! 🤝";
        gameActive = false;
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        message.textContent = `Current Turn: ${currentPlayer}`;
        if(mode === 'pvc' && currentPlayer === 'O' && gameActive) setTimeout(computerMove, 300);
    }
}

// Handle cell click
function handleCellClick(e) {
    const index = e.target.dataset.index;
    if(boardState[index] || !gameActive) return;

    boardState[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add(currentPlayer.toLowerCase());
    checkWinner();
}

// Smart Computer AI
function computerMove() {
    // Try to win first
    let move = findBestMove('O');
    if(move === -1) move = findBestMove('X'); // Block player
    if(move === -1){ // Pick random
        let available = [];
        boardState.forEach((val, idx) => { if(!val) available.push(idx); });
        move = available[Math.floor(Math.random()*available.length)];
    }

    boardState[move] = currentPlayer;
    const cell = cells[move];
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    checkWinner();
}

// Find winning/blocking move
function findBestMove(player) {
    for(let combo of winningCombos){
        let values = combo.map(i => boardState[i]);
        if(values.filter(v=>v===player).length===2 && values.includes('')) {
            return combo[values.indexOf('')];
        }
    }
    return -1;
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', () => startGame(mode));
pvpBtn.addEventListener('click', () => startGame('pvp'));
pvcBtn.addEventListener('click', () => startGame('pvc'));
