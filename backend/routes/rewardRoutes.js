const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getRewardHistory, getDailyPoints } = require('../controllers/rewardController');

router.get('/history', protect, getRewardHistory);
router.get('/daily-points', protect, getDailyPoints);

module.exports = router;
