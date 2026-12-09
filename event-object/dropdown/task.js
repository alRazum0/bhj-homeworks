const items = document.querySelectorAll(".dropdown__item");
const dropdownValues = document.querySelectorAll(".dropdown__value");

items.forEach(function(item) {
    item.addEventListener("click", function(event) {
        event.preventDefault();

        const dropdown = item.closest(".dropdown");
        const dropdownValue = dropdown.querySelector(".dropdown__value");
        const dropdownList = dropdown.querySelector(".dropdown__list");

        dropdownValue.textContent = item.textContent;
        dropdownList.classList.remove("dropdown__list_active");
        return false;
    });
});

dropdownValues.forEach(function(value) {
    value.addEventListener('click', function() {
        const dropdownList = value.closest(".dropdown").querySelector(".dropdown__list");
        if (!dropdownList.classList.contains("dropdown__list_active")) {
            dropdownList.classList.add("dropdown__list_active");
        } else {
            dropdownList.classList.remove("dropdown__list_active");
        }
    });
});


