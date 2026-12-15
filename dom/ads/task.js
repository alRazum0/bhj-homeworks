const rotatorCases = document.querySelectorAll('span.rotator');

rotatorCases.forEach((element) => {
    const rotatorCase = [...element.children];
    let i = 0;

    function show() {
        rotatorCase.forEach((rotator) => {
            rotator.classList.remove('rotator__case_active');
        });

        rotatorCase[i].classList.add('rotator__case_active');
        rotatorCase[i].style.color = rotatorCase[i].dataset.color;
        
        setTimeout(rotation, Number(rotatorCase[i].dataset.speed));
    };

    function rotation() {
        i++;
        if (i === rotatorCase.length) {
            i = 0;
        };
        show();
    }

    show();
})
