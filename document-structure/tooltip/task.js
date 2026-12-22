const hasTooltips = document.querySelectorAll(".has-tooltip");
let tooltip = document.createElement('div');
tooltip.classList.add('tooltip');

[...hasTooltips].forEach(el => {
    el.addEventListener('click', (event) => {
        event.preventDefault();

        tooltip.innerText = el.title;

        const rect = el.getBoundingClientRect();
        tooltip.style.left = rect.left + 'px';
        tooltip.style.top = rect.bottom + 'px';

        el.insertAdjacentElement('afterend', tooltip);
        tooltip.classList.add('tooltip_active');
    });
});