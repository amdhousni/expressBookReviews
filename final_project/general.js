/*
 * general.js - client for the Book Review application.
 *
 * Tasks 10 to 13: retrieve all books and their details based on author,
 * title and ISBN using Axios with async/await (and promise callbacks).
 * The server has to be running: `npm start` (http://localhost:5000).
 */

const axios = require('axios');

const BASE_URL = process.env.BOOK_REVIEW_API || 'http://localhost:5000';

// Get the list of all the books in the shop
async function getAllBooks() {
    const response = await axios.get(`${BASE_URL}/`);
    return response.data;
}

// Get the details of a book based on its ISBN (promise callback style)
function getBookByISBN(isbn) {
    return axios.get(`${BASE_URL}/isbn/${isbn}`)
        .then((response) => response.data)
        .catch((error) => error.response.data);
}

// Get all the books written by a given author
async function getBooksByAuthor(author) {
    const response = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
    return response.data;
}

// Get all the books matching a given title
async function getBooksByTitle(title) {
    const response = await axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`);
    return response.data;
}

// Get the reviews of a book based on its ISBN
async function getBookReview(isbn) {
    const response = await axios.get(`${BASE_URL}/review/${isbn}`);
    return response.data;
}

module.exports = {
    getAllBooks,
    getBookByISBN,
    getBooksByAuthor,
    getBooksByTitle,
    getBookReview,
};

// Run all the functions when the file is executed directly
if (require.main === module) {
    (async () => {
        console.log('All books:', await getAllBooks());
        console.log('Book ISBN 1:', await getBookByISBN(1));
        console.log('Books by author "Unknown":', await getBooksByAuthor('Unknown'));
        console.log('Books by title "Pride and Prejudice":', await getBooksByTitle('Pride and Prejudice'));
        console.log('Reviews for ISBN 1:', await getBookReview(1));
    })();
}
