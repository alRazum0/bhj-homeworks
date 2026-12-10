const tabs = Array.from(document.querySelectorAll('.tab'));
const tabContents = Array.from(document.querySelectorAll('.tab__content'));

tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
        const index = tabs.indexOf(tab);

        tabs.forEach(function(item) {
            item.classList.remove('tab_active');
        });
        tabContents.forEach(function(item) {
            item.classList.remove('tab__content_active');
        });

        tab.classList.add('tab_active');
        tabContents[index].classList.add('tab__content_active');
    });
});

console.log(tabs, tabContents);