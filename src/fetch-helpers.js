const BASE_URL = 'https://dummyjson.com/products';


export const getProducts = () => {
    return fetch(`${BASE_URL}?limit=0`)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Request failed: ${response.status} ${response.statusText}`);
            }
            return response.json();
        })
        .then((json) => {
            return { data: json.products, error: null };
        })
        .catch((error) => {
            return { data: null, error };
        });
};

// You will implement these in later parts
export const getProductById = (id) => { };
export const searchProducts = (query) => { };
