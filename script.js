let timer;
let totalSeconds = 0;
let isRunning = false;

const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");
const display = document.getElementById("display");
const message = document.getElementById("message");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

function updateDisplay() {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;

    display.textContent =
        String(mins).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0");
}

function startTimer() {
    if (isRunning) return;

    const mins = parseInt(minutesInput.value) || 0;
    const secs = parseInt(secondsInput.value) || 0;

    if (mins < 0 || secs < 0 || secs > 59) {
        message.textContent = "กรุณากรอกเวลาให้ถูกต้อง";
        return;
    }

    totalSeconds = mins * 60 + secs;

    if (totalSeconds <= 0) {
        message.textContent = "กรุณาใส่เวลามากกว่า 0";
        return;
    }

    message.textContent = "";
    isRunning = true;

    timer = setInterval(() => {
        if (totalSeconds <= 0) {
            clearInterval(timer);
            isRunning = false;
            message.textContent = "หมดเวลาแล้ว!";
            return;
        }

        totalSeconds--;
        updateDisplay();
    }, 1000);

    updateDisplay();
}

function pauseTimer() {
    if (!isRunning) return;

    clearInterval(timer);
    isRunning = false;
    pauseBtn.textContent = "PLAY";
}

function resumeTimer() {
    if (isRunning || totalSeconds <= 0) return;

    isRunning = true;
    pauseBtn.textContent = "PAUSE";

    timer = setInterval(() => {
        if (totalSeconds <= 0) {
            clearInterval(timer);
            isRunning = false;
            message.textContent = "หมดเวลาแล้ว!";
            return;
        }

        totalSeconds--;
        updateDisplay();
    }, 1000);
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    totalSeconds = 0;
    display.textContent = "00:00";
    message.textContent = "";
    pauseBtn.textContent = "PAUSE";
}

startBtn.addEventListener("click", startTimer);

pauseBtn.addEventListener("click", () => {
    if (isRunning) {
        pauseTimer();
    } else {
        resumeTimer();
    }
});

resetBtn.addEventListener("click", resetTimer);