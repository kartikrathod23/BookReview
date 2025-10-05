const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { addOrUpdateReview, deleteReview } = require('../controllers/reviewController');

router.post('/:bookId', auth, addOrUpdateReview); // add or update review by same user
router.delete('/:id', auth, deleteReview); // delete by review id

module.exports = router;
