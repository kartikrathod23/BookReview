const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createBook, updateBook, deleteBook, getBooks, getBookById } = require('../controllers/bookController');

router.post('/', auth, createBook);
router.get('/', getBooks);
router.get('/:id', getBookById);
router.put('/:id', auth, updateBook);
router.delete('/:id', auth, deleteBook);

module.exports = router;
