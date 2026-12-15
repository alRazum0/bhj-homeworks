const reveals = document.querySelectorAll("div.reveal");

function checkReveals() {
    reveals.forEach((reveal) => {
        const revealPosition = reveal.getBoundingClientRect();

        if (revealPosition.top > 0 && revealPosition.top < 600) {
            reveal.classList.add("reveal_active");
        } else {
            reveal.classList.remove("reveal_active");
        }
    });
}

window.addEventListener('scroll', checkReveals);