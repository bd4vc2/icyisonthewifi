const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;
const paddleWidth = 10;
const paddleHeight = 80;

// paddles
let leftPaddle = { x: 10, y: canvasHeight / 2 - paddleHeight/2, dy: 0 };
let rightPaddle = { x: canvasWidth - 20, y: canvasHeight / 2 - paddleHeight/2, dy: 2 };

// ball
let ball = { x: canvasWidth/2, y: canvasHeight/2, r: 8, dx: 2, dy: 2 }; // slow start
const speedIncrease = 0.1; // speed increase per hit
const maxSpeed = 8;

// scoring
let score = 0;
let losses = 0;

// controls
document.addEventListener('keydown', e => {
    if(e.key === 'w') leftPaddle.dy = -5;
    if(e.key === 's') leftPaddle.dy = 5;
});
document.addEventListener('keyup', e => {
    if(e.key === 'w' || e.key === 's') leftPaddle.dy = 0;
});

// draw functions
function drawPaddle(paddle){
    ctx.fillStyle = 'white';
    ctx.fillRect(paddle.x, paddle.y, paddleWidth, paddleHeight);
}

function drawBall(){
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI*2);
    ctx.fill();
}

function drawScore(){
    ctx.font = "20px Arial";
    ctx.fillStyle = 'white';
    ctx.fillText(`Score: ${score}`, canvasWidth - 150, 30);
    ctx.fillText(`Losses: ${losses}`, canvasWidth - 150, 55);
}

function drawSpeedMeter(){
    const speed = Math.sqrt(ball.dx*ball.dx + ball.dy*ball.dy);
    const percentage = speed / maxSpeed;
    const meterWidth = canvasWidth * 0.5;
    const meterHeight = 10;
    const x = 20;
    const y = 20;

    ctx.fillStyle = '#555';
    ctx.fillRect(x, y, meterWidth, meterHeight);

    ctx.fillStyle = 'lime';
    ctx.fillRect(x, y, meterWidth * Math.min(percentage,1), meterHeight);

    ctx.strokeStyle = 'white';
    ctx.strokeRect(x, y, meterWidth, meterHeight);

    ctx.fillStyle = 'white';
    ctx.font = '12px Arial';
    ctx.fillText('Ball Speed', x, y - 2);
}

// update game
function update(){
    // move player paddle
    leftPaddle.y += leftPaddle.dy;
    if(leftPaddle.y < 0) leftPaddle.y = 0;
    if(leftPaddle.y + paddleHeight > canvasHeight) leftPaddle.y = canvasHeight - paddleHeight;

    // simple AI paddle
    if(ball.y < rightPaddle.y + paddleHeight/2) rightPaddle.y -= rightPaddle.dy;
    if(ball.y > rightPaddle.y + paddleHeight/2) rightPaddle.y += rightPaddle.dy;
    if(rightPaddle.y < 0) rightPaddle.y = 0;
    if(rightPaddle.y + paddleHeight > canvasHeight) rightPaddle.y = canvasHeight - paddleHeight;

    // move ball
    ball.x += ball.dx;
    ball.y += ball.dy;

    // bounce top/bottom
    if(ball.y - ball.r < 0 || ball.y + ball.r > canvasHeight) ball.dy *= -1;

    // paddle collisions
    if(ball.x - ball.r < leftPaddle.x + paddleWidth &&
       ball.y > leftPaddle.y &&
       ball.y < leftPaddle.y + paddleHeight) {
        ball.dx *= -1;
        ball.x = leftPaddle.x + paddleWidth + ball.r;
        increaseSpeed();
        score++;
    }

    if(ball.x + ball.r > rightPaddle.x &&
       ball.y > rightPaddle.y &&
       ball.y < rightPaddle.y + paddleHeight) {
        ball.dx *= -1;
        ball.x = rightPaddle.x - ball.r;
        increaseSpeed();
    }

    // ball past left side = loss
    if(ball.x < 0){
        losses++;
        resetBall();
        score = 0; // reset score on loss
    }

    // ball past right side = AI scores, optional
    if(ball.x > canvasWidth){
        resetBall();
    }
}

// increase speed gradually
function increaseSpeed(){
    if(Math.abs(ball.dx) < maxSpeed) ball.dx += (ball.dx>0 ? speedIncrease : -speedIncrease);
    if(Math.abs(ball.dy) < maxSpeed) ball.dy += (ball.dy>0 ? speedIncrease : -speedIncrease);
}

// reset ball to center with slow speed
function resetBall(){
    ball.x = canvasWidth/2;
    ball.y = canvasHeight/2;
    ball.dx = 2 * (Math.random() > 0.5 ? 1 : -1);
    ball.dy = 2 * (Math.random() > 0.5 ? 1 : -1);
}

// draw everything
function draw(){
    ctx.clearRect(0,0,canvasWidth,canvasHeight);
    drawPaddle(leftPaddle);
    drawPaddle(rightPaddle);
    drawBall();
    drawScore();
    drawSpeedMeter();
}

// main loop
function loop(){
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();
