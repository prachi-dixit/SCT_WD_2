let startTime = 0;
let elapsedTime = 0;
let timer = null;
let isRunning = false;

function updateDisplay() {
    const ms = elapsedTime % 1000;
    const totalSeconds = Math.floor(elapsedTime / 1000);
    const secs = totalSeconds % 60;
    const mins = Math.floor((totalSeconds / 60) % 60);
    const hrs = Math.floor(totalSeconds / 3600);

    document.getElementById("time").textContent =
        String(hrs).padStart(2, "0") + ":" +
        String(mins).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0");

    document.getElementById("ms").textContent =
        String(ms).padStart(3, "0");
}

function start() {
    if (!isRunning) {
        isRunning = true;
        startTime = Date.now() - elapsedTime;

        timer = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);
    }
}

function pause() {
    isRunning = false;
    clearInterval(timer);
}

function reset() {
    isRunning = false;
    clearInterval(timer);
    elapsedTime = 0;
    updateDisplay();
    document.getElementById("laps").innerHTML = "";
}

function lap() {
    if (isRunning) {
        const li = document.createElement("li");
        li.textContent =
            document.getElementById("time").textContent + "." +
            document.getElementById("ms").textContent;
        document.getElementById("laps").appendChild(li);
    }
}
