const Review = require('../models/Review');
const Book = require('../models/Book');

exports.addOrUpdateReview = async (req, res) => {
  try {
    const { bookId } = req.params;
    const { rating, reviewText } = req.body;
    const userId = req.user.id;

    // ensure book exists
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    // attempt update if review exists
    let review = await Review.findOne({ bookId, userId });
    if (review) {
      review.rating = rating;
      review.reviewText = reviewText;
      await review.save();
      return res.json({ message: 'Review updated', review });
    }

    review = new Review({ bookId, userId, rating, reviewText });
    await review.save();
    res.status(201).json({ message: 'Review added', review });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'You already reviewed this book' });
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const { id } = req.params; // review id
    const review = await Review.findById(id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    if (review.userId.toString() !== req.user.id) return res.status(403).json({ message: 'Unauthorized' });
    await review.remove();
    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
