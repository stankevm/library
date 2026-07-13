// Relative path: same-origin in every environment.
// - dev:  Vite proxies /api -> http://localhost:8080 (see vite.config.js)
// - prod: nginx proxies /api -> the backend container (see frontend/nginx.conf)
const API_URL = '/api/books';

async function handleResponse(response) {
    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }
    if (response.status === 204) {
        return null;
    }
    return response.json();
}

export const getBooks = async () => {
    const response = await fetch(API_URL);
    return handleResponse(response);
};

export const getBook = async (book) => {
    const response = await fetch(`${API_URL}/${book.id}`);
    return handleResponse(response);
};

export const createBook = async (book) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        body: JSON.stringify(book),
        headers: {
            'Content-Type': 'application/json',
        },
    });
    return handleResponse(response);
};

export const updateBook = async (book) => {
    const response = await fetch(`${API_URL}/${book.id}`, {
        method: 'PUT',
        body: JSON.stringify(book),
        headers: {
            'Content-Type': 'application/json',
        },
    });
    return handleResponse(response);
};

export const deleteBook = async (book) => {
    const response = await fetch(`${API_URL}/${book.id}`, {
        method: 'DELETE',
    });
    return handleResponse(response);
};