const timeContainer = document.getElementById("time-container");
const startStopButton = document.getElementById("start-stop-button");
const resetButton = document.getElementById("reset-button");

let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;
let currButtonIsStart = true;

//Starting by creating an interval that invokes the updateTime function every milisecond
function start() {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
    timer = setInterval(updateTime, 1);
    isRunning = true;
  }
}

//Pausing the timer by clearing the interval and saving the elapsed time
function stop() {
  if (isRunning) {
    clearInterval(timer);
    elapsedTime = Date.now() - startTime;
    isRunning = false;
  }
}

//Clears the interval and resets all states
function reset() {
  clearInterval(timer);
  startTime = 0;
  elapsedTime = 0;
  isRunning = false;
  timeContainer.textContent = "00:00:00:00";
}

//Calculates eslapsed time by subtracting the current time to start time, then formatting it for stopwatch readability
function updateTime() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;

  let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
  let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
  let seconds = Math.floor((elapsedTime / 1000) % 60);
  let milliseconds = Math.floor((elapsedTime % 1000) / 10);

  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");
  milliseconds = String(milliseconds).padStart(2, "0");

  timeContainer.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;
}

// Invokes start or stop button depending on currButtionIsStart. Text content is changes to either show start or stop button.
startStopButton.addEventListener("click", () => {
  if (currButtonIsStart) {
    start();
    currButtonIsStart = false;
    startStopButton.textContent = "Stop";
  } else {
    stop();
    currButtonIsStart = true;
    startStopButton.textContent = "Start";
  }
});

// Invokes the reset function when reset button is pressed, then resets the start stop button's text to its initial 'start' state
resetButton.addEventListener("click", () => {
  reset();
  currButtonIsStart = true;
  startStopButton.textContent = "Start";
});
