const boardEl = document.getElementById('board');
const startBtn = document.getElementById('startBtn');

let rows = 8, cols = 8, mines = 10;
let board = [];

startBtn.addEventListener('click', () => {
    rows = parseInt(document.getElementById('rows').value);
    cols = parseInt(document.getElementById('cols').value);
    mines = parseInt(document.getElementById('mines').value);
    initBoard();
});

function initBoard() {
    board = Array(rows).fill().map(() => Array(cols).fill({mine:false, revealed:false, flagged:false, count:0}));
    placeMines();
    calculateCounts();
    renderBoard();
}

function placeMines() {
    let placed = 0;
    while (placed < mines) {
        let r = Math.floor(Math.random()*rows);
        let c = Math.floor(Math.random()*cols);
        if (!board[r][c].mine) { board[r][c].mine=true; placed++; }
    }
}

function calculateCounts() {
    const dirs=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
    for(let r=0;r<rows;r++){
        for(let c=0;c<cols;c++){
            if(board[r][c].mine) continue;
            let count=0;
            dirs.forEach(([dr,dc])=>{
                let nr=r+dr,nc=c+dc;
                if(nr>=0&&nr<rows&&nc>=0&&nc<cols&&board[nr][nc].mine) count++;
            });
            board[r][c].count=count;
        }
    }
}

function renderBoard() {
    boardEl.innerHTML='';
    boardEl.style.gridTemplateColumns=`repeat(${cols},30px)`;
    for(let r=0;r<rows;r++){
        for(let c=0;c<cols;c++){
            const cellEl=document.createElement('div');
            cellEl.classList.add('cell');
            cellEl.addEventListener('click',()=>revealCell(r,c));
            cellEl.addEventListener('contextmenu',(e)=>{e.preventDefault(); toggleFlag(r,c);});
            boardEl.appendChild(cellEl);
        }
    }
}

function revealCell(r,c){
    if(board[r][c].revealed||board[r][c].flagged) return;
    board[r][c].revealed=true;
    const cellEl=boardEl.children[r*cols+c];
    cellEl.classList.add('revealed');
    if(board[r][c].mine){ cellEl.textContent='💣'; alert('Game Over!'); revealAll(); return;}
    if(board[r][c].count>0) cellEl.textContent=board[r][c].count;
    else { const dirs=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]; dirs.forEach(([dr,dc])=>{let nr=r+dr,nc=c+dc;if(nr>=0&&nr<rows&&nc>=0&&nc<cols) revealCell(nr,nc);});}
}

function toggleFlag(r,c){
    if(board[r][c].revealed) return;
    board[r][c].flagged=!board[r][c].flagged;
    const cellEl=boardEl.children[r*cols+c];
    cellEl.textContent=board[r][c].flagged?'🚩':'';
}

function revealAll(){ for(let r=0;r<rows;r++){ for(let c=0;c<cols;c++){ if(!board[r][c].revealed) revealCell(r,c); } } }

initBoard();
