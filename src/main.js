import { getProducts } from './fetch-helpers.js';
import { renderProducts } from './dom-helpers.js';

const errorMessageEl = document.querySelector('#error-message');

// Fetch and render products on page load
getProducts().then(({ data, error }) => {
    if (error) {
        errorMessageEl.textContent = error.message;
        return;
    }

    renderProducts(data);
});
