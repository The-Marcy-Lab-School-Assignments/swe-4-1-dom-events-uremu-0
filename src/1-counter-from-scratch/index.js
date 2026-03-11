// ----- Core counter -----
let count = 0;

const countEl = document.querySelector('#count');
const plusBtn = document.querySelector('#plus');
const resetBtn = document.querySelector('#reset');

// ----- Bonus game state -----
let timeLeft = 10;
let score = 0;
let timerId = null;
let gameActive = false;
const highScores = [];

const timeEl = document.querySelector('#time');
const scoreEl = document.querySelector('#score');
const highScoresEl = document.querySelector('#high-scores');

function render() {
    countEl.textContent = String(count);
    timeEl.textContent = String(timeLeft);
    scoreEl.textContent = String(score);
}

function renderHighScores() {
    highScoresEl.innerHTML = '';
    highScores.forEach((s) => {
        const li = document.createElement('li');
        li.textContent = String(s);
        highScoresEl.append(li);
    });
}

function stopTimer() {
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
}

function endGame() {
    gameActive = false;
    stopTimer();

    highScores.push(score);
    highScores.sort((a, b) => b - a);
    highScores.splice(5);

    renderHighScores();
}

function startGameIfNeeded() {
    if (gameActive) return;

    gameActive = true;
    timerId = setInterval(() => {
        timeLeft -= 1;
        render();

        if (timeLeft <= 0) {
            timeLeft = 0;
            render();
            endGame();
        }
    }, 1000);
}

plusBtn.addEventListener('click', () => {
    // Requirements: increment count + update heading
    count += 1;
    render();

    // Bonus: game score
    if (timeLeft > 0) {
        startGameIfNeeded();
        score += 1;
        render();
    }
});

resetBtn.addEventListener('click', () => {
    // Requirements: reset count to 0
    count = 0;

    // Bonus: reset timer + score
    stopTimer();
    gameActive = false;
    timeLeft = 10;
    score = 0;

    render();
});

render();