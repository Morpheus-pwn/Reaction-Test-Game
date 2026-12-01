const startButton = document.getElementById('start');
const clickButton = document.getElementById('click');
const messageElement = document.getElementById('message');
const resultElement = document.getElementById('result');
const historyList = document.getElementById('HistoryList');

let startTime = 0;
let gameActive = false;
let inputMode = '';

let NewreactionHistory = JSON.parse(localStorage.getItem('reactionHistory')) || [];

function delay(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

function randomizeSpacebarorClick(){
    const random = Math.random();
    if (random < 0.5) {
        inputMode = 'spacebar';
        clickButton.disabled = true;
        messageElement.textContent = 'Get Ready! Press Spacebar to Activate';
    } else {
        inputMode = 'click';
        clickButton.disabled = true;
        messageElement.textContent = 'Get Ready! Press ClickMe to Activate';
    }
    console.log("selected input mode: " + inputMode);
}

async function startGame() {
    startButton.disabled = true;
    clickButton.disabled = true;
    gameActive = false;
    resultElement.textContent = 'Current Reaction Time: --';

    randomizeSpacebarorClick();

    for (let i=3; i>0; i--) {
        messageElement.textContent = `Get ready... ${i}`;
        await delay(1000);
    }

    const randomDelay = Math.floor(Math.random() * 3000) + 1000; // Random delay between 1 to 4 seconds

    messageElement.textContent = 'Wait For GO...';
    await delay(randomDelay);

    startTime = performance.now();
    gameActive = true;

    if (inputMode === 'click') {
        messageElement.textContent = 'GO! Click the button now!';
        clickButton.disabled = false;
    } else {
        messageElement.textContent = 'GO! Press the Spacebar now!';
    }

}

function recordReactionTime() {
    if (!gameActive) {
        return;
    }

    const endTime = performance.now();
    const reactionTime = endTime - startTime;
    gameActive = false;
    clickButton.disabled = true;
    startButton.disabled = false;

    resultElement.textContent = `Current Reaction Time: ${reactionTime.toFixed(2)} ms`;

    // Store the reaction time in history
    NewreactionHistory.push(reactionTime.toFixed(2));
    localStorage.setItem('reactionHistory', JSON.stringify(NewreactionHistory));
    updateHistoryList();
    displayHistory();
}

function displayHistory() {
    historyList.innerHTML = '';
    reactionHistory.slice().reverse().forEach(function(time, index) {
        const li = document.createElement('li');
        li.textContent = `Attempt ${reactionHistory.length - index}: ${time} ms`;
        historyList.appendChild(li);
    });
}

function spacebarGame(event) {
    if(event.code !== 'Space') return; // Ignore if not spacebar
    if (inputMode !=='spacebar') {
        return; // Ignore if not spacebar mode or if key is held down
    }
    event.preventDefault(); // Prevent default spacebar action (like scrolling)
    if(event.repeat) return; // Ignore if key is held down

    if (gameActive) {
        recordReactionTime();
    }
}


// randomizeSpacebarorClick();

startButton.addEventListener('click', startGame);
clickButton.addEventListener('click', function(){
    if(inputMode === 'click' && gameActive) {
        recordReactionTime();
    }
});
document.addEventListener('keydown', spacebarGame);

displayHistory();
