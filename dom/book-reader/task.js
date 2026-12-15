const bookControls = document.querySelectorAll('.book__control');
const book = document.getElementById('book');

bookControls.forEach((bookControl) => {
    const links = bookControl.querySelectorAll('a');
    const activeClass = bookControl.classList.contains('book__control_font-size') ? 'font-size_active' : 'color_active';

    links.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            links.forEach((item) => item.classList.remove(activeClass));
            link.classList.add(activeClass);
            
            if (bookControl.classList.contains('book__control_font-size')) {
                book.classList.remove('book_fs-small', 'book_fs-big');
                if (link.dataset.size) {
                    book.classList.add('book_fs-' + link.dataset.size);
                }
            } else if (bookControl.classList.contains('book__control_color')) {
                book.classList.remove('book_color-black', 'book_color-gray', 'book_color-whitesmoke');
                book.classList.add('book_color-' + link.dataset.textColor);
            } else if (bookControl.classList.contains('book__control_background')) {
                book.classList.remove('book_bg-black', 'book_bg-gray', 'book_bg-white');
                book.classList.add('book_bg-' + link.dataset.bgColor);
            }
        });
    });
});
