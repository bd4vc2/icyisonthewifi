const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;
const cellSize = 20;

// snake
let snake = [
    { x: 4, y: 10 } // initial head
];
let direction = 'RIGHT';
let nextDirection = 'RIGHT';

// food
let food = { x: 0, y: 0 };

// score
let score = 0;

// place first food
placeFood();

// controls
document.addEventListener('keydown', e => {
    if(e.key === 'ArrowUp' && direction !== 'DOWN') nextDirection = 'UP';
    if(e.key === 'ArrowDown' && direction !== 'UP') nextDirection = 'DOWN';
    if(e.key === 'ArrowLeft' && direction !== 'RIGHT') nextDirection = 'LEFT';
    if(e.key === 'ArrowRight' && direction !== 'LEFT') nextDirection = 'RIGHT';
});

// main loop
let gameInterval = setInterval(gameLoop, 100);

function gameLoop(){
    direction = nextDirection;
    moveSnake();

    if(checkCollision()){
        alert('Game Over! Score: ' + score);
        resetGame();
        return;
    }

    if(snake[0].x === food.x && snake[0].y === food.y){
        score++;
        growSnake();
        placeFood();
    }

    draw();
}

// move snake: each segment follows the previous one
function moveSnake(){
    // store previous positions
    const prevPositions = snake.map(segment => ({ ...segment }));

    // move head
    if(direction === 'UP') snake[0].y--;
    if(direction === 'DOWN') snake[0].y++;
    if(direction === 'LEFT') snake[0].x--;
    if(direction === 'RIGHT') snake[0].x++;

    // move body segments
    for(let i = 1; i < snake.length; i++){
        snake[i] = { ...prevPositions[i-1] }; // follow previous segment
    }
}

// grow snake by adding a segment at tail
function growSnake(){
    const tail = snake[snake.length - 1];
    snake.push({ ...tail }); // new segment follows tail
}

// check collisions with walls or self
function checkCollision(){
    const head = snake[0];

    // walls
    if(head.x < 0 || head.x >= canvasWidth/cellSize ||
       head.y < 0 || head.y >= canvasHeight/cellSize) return true;

    // self
    for(let i=1; i<snake.length; i++){
        if(head.x === snake[i].x && head.y === snake[i].y) return true;
    }

    return false;
}

// place food randomly
function placeFood(){
    food.x = Math.floor(Math.random() * (canvasWidth/cellSize));
    food.y = Math.floor(Math.random() * (canvasHeight/cellSize));

    // avoid placing on snake
    for(let segment of snake){
        if(segment.x === food.x && segment.y === food.y){
            placeFood();
            return;
        }
    }
}

// draw everything
function draw(){
    ctx.fillStyle = '#111';
    ctx.fillRect(0,0,canvasWidth,canvasHeight);

    // draw snake
    ctx.fillStyle = 'green';
    for(let segment of snake){
        ctx.fillRect(segment.x*cellSize, segment.y*cellSize, cellSize, cellSize);
    }

    // draw food
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x*cellSize, food.y*cellSize, cellSize, cellSize);

    // draw score
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText('Score: ' + score, 10, 25);
}

// reset game
function resetGame(){
    snake = [{ x: 4, y: 10 }];
    direction = 'RIGHT';
    nextDirection = 'RIGHT';
    score = 0;
    placeFood();
}
