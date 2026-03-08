const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

//book data
let books = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', pages: 180, status: 'available' },
    { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', pages: 281, status: 'checked-out' },
    { id: 3, title: '1984', author: 'George Orwell', pages: 328, status: 'available' }
];

//Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

//Home route
app.get('/', (req, res) => {
    res.render('index', { books });
});

//Add a new book
app.post('/add', (req, res) => {
    const { title, author, pages } = req.body;
    const newBook = { id: books.length + 1, title, author, pages: parseInt(pages), status: 'available' };
    books.push(newBook);
    res.render('index', { books });
});

//Update book status
app.post('/update', (req, res) => {
    const { id, status } = req.body;
    const book = books.find(b => b.id === parseInt(id));
    if (book) {
        book.status = status;
    }
    res.render('index', { books });
});

//delete a book
app.post('/delete', (req, res) => {
    const { id } = req.body;
    books = books.filter(b => b.id !== parseInt(id));
    res.render('index', { books });
});

//Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});