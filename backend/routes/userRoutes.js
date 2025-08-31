const express = require('express');
const router = express.Router();
const {
  registerUser,
  verifyOTP,
  loginUser,
  updateUserProfile,
  getUserProfile,
  getAllSenders,
  getAllTravelers,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../utils/multer');

router.post('/register', registerUser);
router.post('/verify-otp', verifyOTP);
router.post('/login', loginUser);
router.route('/profile').get(protect, getUserProfile).put(protect, upload.single('profilePicture'), updateUserProfile);

router.get('/senders', protect, getAllSenders);
router.get('/travelers', protect, getAllTravelers);

module.exports = router;
