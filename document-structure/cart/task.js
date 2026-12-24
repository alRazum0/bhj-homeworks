const controls = document.querySelectorAll('.product__quantity-controls');
const cartProducts = document.querySelector('.cart__products');
const products = document.querySelectorAll('.product')

function addCart(id, src, count) {
    const existing = Array.from(cartProducts.children).find(function(item) {
        return item.dataset.id === id;
    });

    if (existing) {
        const cartCount = existing.querySelector('.cart__product-count');
        cartCount.textContent = Number(cartCount.textContent) + Number(count);
        return;
    }

    const cart = document.createElement('div');
    cart.classList.add('cart__product');
    cart.dataset.id = id;

    const image = document.createElement('img');
    image.classList.add('cart__product-image')
    image.src = src;

    const cartCount = document.createElement('div');
    cartCount.classList.add('cart__product-count');
    cartCount.textContent = count;

    cart.appendChild(image);
    cart.appendChild(cartCount);
    cartProducts.appendChild(cart);
};

controls.forEach(function(control) {
    const dec = control.querySelector('.product__quantity-control_dec');
    const inc = control.querySelector('.product__quantity-control_inc');
    const value = control.querySelector('.product__quantity-value');

    inc.addEventListener('click', () => {
        value.textContent = Number(value.textContent) + 1;
    });

    dec.addEventListener('click', () => {
        const current = Number(value.textContent);
        if(current > 1) {
            value.textContent = current - 1;
        }
    });
});

products.forEach(function(product) {
    const img = product.querySelector('.product__image');
    const value = product.querySelector('.product__quantity-value');
    const add = product.querySelector('.product__add');

    add.addEventListener('click', () => {
        addCart(product.dataset.id, img.src, Number(value.textContent));
    });
});