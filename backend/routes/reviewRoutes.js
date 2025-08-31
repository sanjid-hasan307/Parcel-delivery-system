const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  searchTravelers,
  searchSenders,
  submitReview,
  getReviewsBySender,
  getReviewsByTraveler,
  getReviewsForTraveler,
  getReviewsForSender,
  getTravelerReviewsForSenders,
} = require('../controllers/reviewController');


router.route('/').post(protect, submitReview);


router.get('/search-travelers', protect, searchTravelers); 
router.get('/search-senders', protect, searchSenders);     

router.get('/my-reviews-by-sender', protect, getReviewsBySender);     
router.get('/my-reviews-by-traveler', protect, getReviewsByTraveler); 


router.get('/for-traveler/:id', protect, getReviewsForTraveler); 
router.get('/for-sender/:id', protect, getReviewsForSender);     

router.get('/traveler-reviews-for-senders', protect, getTravelerReviewsForSenders);

module.exports = router;