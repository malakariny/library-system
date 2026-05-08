/* ========================
DATA.JS — Storage Layer
======================== */

const STORAGE_KEY = 'bibliotheca_books';

// Seed default books if empty
function seedBooks() {
const covers = ['📗','📘','📙','📕','📓','📔'];
const defaults = [
{ id: 1, title: 'The Great Gatsby',         author: 'F. Scott Fitzgerald', genre: 'Classic',  year: 1925, borrowed: false, borrower: '', cover: '📗' },
{ id: 2, title: '1984',                      author: 'George Orwell',       genre: 'Dystopian', year: 1949, borrowed: true,  borrower: 'Ahmed',  cover: '📕' },
{ id: 3, title: 'To Kill a Mockingbird',     author: 'Harper Lee',          genre: 'Fiction',   year: 1960, borrowed: false, borrower: '', cover: '📘' },
{ id: 4, title: 'The Alchemist',             author: 'Paulo Coelho',        genre: 'Adventure', year: 1988, borrowed: false, borrower: '', cover: '📙' },
{ id: 5, title: 'Sapiens',                   author: 'Yuval Noah Harari',   genre: 'History',   year: 2011, borrowed: true,  borrower: 'Sara',   cover: '📓' },
];
localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
return defaults;
}

function getBooks() {
const raw = localStorage.getItem(STORAGE_KEY);
if (!raw) return seedBooks();
try { return JSON.parse(raw); }
catch { return seedBooks(); }
}

function saveBooks(books) {
localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function addBook(title, author, genre, year) {
const books = getBooks();
const covers = ['📗','📘','📙','📕','📓','📔'];
const newBook = {
id: Date.now(),
title: title.trim(),
author: author.trim(),
genre: genre.trim() || 'General',
year: parseInt(year) || new Date().getFullYear(),
borrowed: false,
borrower: '',
cover: covers[Math.floor(Math.random() * covers.length)]
};
books.push(newBook);
saveBooks(books);
return newBook;
}

function deleteBook(id) {
const books = getBooks().filter(b => b.id !== id);
saveBooks(books);
}

function borrowBook(id, borrowerName) {
const books = getBooks();
const book = books.find(b => b.id === id);
if (!book || book.borrowed) return false;
book.borrowed = true;
book.borrower = borrowerName.trim();
saveBooks(books);
return true;
}

function returnBook(id) {
const books = getBooks();
const book = books.find(b => b.id === id);
if (!book || !book.borrowed) return false;
book.borrowed = false;
book.borrower = '';
saveBooks(books);
return true;
}

function searchBooks(query) {
const q = query.toLowerCase();
return getBooks().filter(b =>
b.title.toLowerCase().includes(q) ||
b.author.toLowerCase().includes(q) ||
b.genre.toLowerCase().includes(q)
);
}