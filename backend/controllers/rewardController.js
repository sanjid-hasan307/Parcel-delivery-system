const RewardTransaction = require('../models/rewardTransactionModel');
const User = require('../models/userModel');

// @desc    Get reward history for the current user
// @route   GET /api/rewards/history
// @access  Private (Traveler)
const getRewardHistory = async (req, res) => {
  try {
    const history = await RewardTransaction.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .populate('parcelId', 'parcelDetails'); // Populate parcel details if available
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current day's earned points for the current user
// @route   GET /api/rewards/daily-points
// @access  Private (Traveler)
const getDailyPoints = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Start of today
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1); // Start of tomorrow

    const dailyPointsTransactions = await RewardTransaction.find({
      userId: req.user._id,
      type: 'points_earned',
      createdAt: { $gte: today, $lt: tomorrow },
    });

    const totalDailyPoints = dailyPointsTransactions.reduce((sum, t) => sum + t.points, 0);

    // Check if bonus already awarded for today
    const bonusAwardedToday = await RewardTransaction.findOne({
      userId: req.user._id,
      type: 'bonus_awarded',
      createdAt: { $gte: today, $lt: tomorrow },
    });

    res.json({
      totalDailyPoints,
      bonusAwardedToday: !!bonusAwardedToday, // Convert to boolean
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getRewardHistory,
  getDailyPoints,
};
