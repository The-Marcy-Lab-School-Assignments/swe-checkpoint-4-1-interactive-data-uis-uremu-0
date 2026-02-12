export const renderProducts = (products) => {
    const productsList = document.querySelector('#products-list');
    const productCount = document.querySelector('#product-count');


    productsList.innerHTML = '';


    productCount.textContent = products.length;


    products.forEach((product) => {
        const li = document.createElement('li');
        li.dataset.id = product.id;

        const img = document.createElement('img');
        img.src = product.thumbnail;
        img.alt = product.title;

        const title = document.createElement('h3');
        title.textContent = product.title;

        const price = document.createElement('p');
        price.textContent = `$${product.price}`;

        li.appendChild(img);
        li.appendChild(title);
        li.appendChild(price);

        productsList.appendChild(li);
    });
};

export const renderProductDetails = (product) => {

};
