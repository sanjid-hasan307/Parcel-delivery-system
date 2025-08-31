const Review = require('../models/reviewModel');
const User = require('../models/userModel');

// @desc    Search for travelers (for senders to review)
// @route   GET /api/reviews/search-travelers?query=...
// @access  Private (Sender only)
const searchTravelers = async (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ message: 'Search query is required' });
  }

  try {
    const travelers = await User.find({
      role: 'traveler',
      $or: [
        { firstName: { $regex: query, $options: 'i' } },
        { lastName: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
        { phoneNumber: { $regex: query, $options: 'i' } },
      ],
    }).select('-password -nid -otp -otpExpires'); // Exclude sensitive fields

    res.json(travelers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search for senders (for travelers to review)
// @route   GET /api/reviews/search-senders?query=...
// @access  Private (Traveler only)
const searchSenders = async (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ message: 'Search query is required' });
  }

  try {
    const senders = await User.find({
      role: 'sender',
      $or: [
        { firstName: { $regex: query, $options: 'i' } },
        { lastName: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
        { phoneNumber: { $regex: query, $options: 'i' } },
      ],
    }).select('-password -nid -otp -otpExpires'); // Exclude sensitive fields

    res.json(senders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit a review
// @route   POST /api/reviews
// @access  Private
const submitReview = async (req, res) => {
  const { reviewedUserId, rating, comment } = req.body;
  const reviewerId = req.user._id; // Assuming req.user is populated by auth middleware
  const reviewerRole = req.user.role;

  if (!reviewedUserId || !rating) {
    return res.status(400).json({ message: 'Reviewed user ID and rating are required' });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5' });
  }

  try {
    const reviewedUser = await User.findById(reviewedUserId);

    if (!reviewedUser) {
      return res.status(404).json({ message: 'User being reviewed not found' });
    }

    // Logic to ensure correct roles are reviewing each other
    if (reviewerRole === 'sender' && reviewedUser.role !== 'traveler') {
      return res.status(400).json({ message: 'Sender can only review travelers' });
    }
    if (reviewerRole === 'traveler' && reviewedUser.role !== 'sender') {
      return res.status(400).json({ message: 'Traveler can only review senders' });
    }

    // Prevent self-review
    if (reviewerId.toString() === reviewedUserId.toString()) {
      return res.status(400).json({ message: 'Cannot review yourself' });
    }

    const review = await Review.create({
      reviewer: reviewerId,
      reviewedUser: reviewedUserId,
      rating,
      comment,
    });

    res.status(201).json({ message: 'Review submitted successfully', review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews written by the current sender
// @route   GET /api/reviews/my-reviews-by-sender
// @access  Private (Sender only)
const getReviewsBySender = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewer: req.user._id })
      .populate('reviewedUser', 'firstName lastName profilePicture email')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews written by the current traveler
// @route   GET /api/reviews/my-reviews-by-traveler
// @access  Private (Traveler only)
const getReviewsByTraveler = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewer: req.user._id })
      .populate('reviewedUser', 'firstName lastName profilePicture email')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews for a specific traveler (reviews from senders)
// @route   GET /api/reviews/for-traveler/:id
// @access  Private (Accessible by anyone who wants to see a traveler's reviews)
const getReviewsForTraveler = async (req, res) => {
  try {
    const travelerId = req.params.id;

    const reviews = await Review.find({ reviewedUser: travelerId })
      .populate('reviewer', 'firstName lastName profilePicture email')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews for a specific sender (reviews from travelers)
// @route   GET /api/reviews/for-sender/:id
// @access  Private (Accessible by anyone who wants to see a sender's reviews)
const getReviewsForSender = async (req, res) => {
  try {
    const senderId = req.params.id;

    const reviews = await Review.find({ reviewedUser: senderId })
      .populate('reviewer', 'firstName lastName profilePicture email')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews written by travelers for senders
// @route   GET /api/reviews/traveler-reviews-for-senders
// @access  Private
const getTravelerReviewsForSenders = async (req, res) => {
  try {
    const reviews = await Review.find({})
      .populate({
        path: 'reviewer',
        match: { role: 'traveler' }, // Filter by reviewer role
        select: 'firstName lastName profilePicture email',
      })
      .populate({
        path: 'reviewedUser',
        match: { role: 'sender' }, // Filter by reviewedUser role
        select: 'firstName lastName profilePicture email',
      })
      .sort({ createdAt: -1 });

    // Filter out reviews where populate match failed (i.e., reviewer or reviewedUser didn't match role)
    const filteredReviews = reviews.filter(review => review.reviewer && review.reviewedUser);

    res.json(filteredReviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  searchTravelers,
  searchSenders,
  submitReview,
  getReviewsBySender,
  getReviewsByTraveler,
  getReviewsForTraveler,
  getReviewsForSender,
  getTravelerReviewsForSenders,
};