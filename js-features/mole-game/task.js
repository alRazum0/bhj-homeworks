const deadCounter = document.getElementById("dead");
const lostCounter = document.getElementById("lost");

function gameOver() {
    deadCounter.textContent = 0;
    lostCounter.textContent = 0;
}

for (let i = 1; i < 10; i++) {
    const hole = document.getElementById("hole" + i);

    hole.onclick = function() {
        if (hole.classList.contains("hole_has-mole")) {
            deadCounter.textContent = Number(deadCounter.textContent) + 1;
        } else {
            lostCounter.textContent = Number(lostCounter.textContent) + 1;
        };

        if (Number(deadCounter.textContent) === 10) {
            alert("Победа!");
            gameOver();
        }

        if (Number(lostCounter.textContent) === 5) {
            alert("Вы проиграли!");
            gameOver();
        }
    }    
}