const element = document.getElementById("cookie");
const clickerCounter = document.getElementById("clicker__counter");
const clickerSpeed = document.getElementById("clicker__speed");
let clickCount = Number(clickerCounter.textContent);
let lastClick = null;

element.onclick = function() {
    const now = new Date();
    if(lastClick !== null) {
        clickerSpeed.textContent = String((1 / ((now - lastClick) / 1000)).toFixed(2));
    };
    lastClick = now;
    clickCount += 1;    
    clickerCounter.textContent = String(clickCount);
    if(element.width === 250) {
        element.width = 200;
    } else {
        element.width = 250;
    }
}