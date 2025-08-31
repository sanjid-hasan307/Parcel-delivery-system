const express = require('express');
const router = express.Router();
const { adminLogin, getAllUsers, deleteUser, updateUserByAdmin, getAllReviews, deleteReview } = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.post('/login', adminLogin);
router.route('/users').get(protect, authorizeRoles('admin'), getAllUsers);
router.route('/users/:id').delete(protect, authorizeRoles('admin'), deleteUser).put(protect, authorizeRoles('admin'), updateUserByAdmin);


router.route('/reviews').get(protect, authorizeRoles('admin'), getAllReviews);
router.route('/reviews/:id').delete(protect, authorizeRoles('admin'), deleteReview);

module.exports = router;