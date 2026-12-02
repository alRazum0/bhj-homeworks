const startTimer = document.getElementById("timer");
const downloadLink = document.getElementById("downloadLink");
let seconds = Number(startTimer.textContent);
let timerId;
seconds = 5;

function render() {
    startTimer.textContent = "00:00:" + String(seconds).padStart(2, "0");
}

const countDown = function() {
    if (seconds > 0) {
        seconds -= 1;
        render();
    } else {
        clearInterval(timerId);
        alert("Вы победили в конкурсе!")
        downloadLink.href = "files/meme.zip";
        downloadLink.download = "meme.zip";
        downloadLink.click();
    }
}

render();
timerId = setInterval(countDown, 1000);