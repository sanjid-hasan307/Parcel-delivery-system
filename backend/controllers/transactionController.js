const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const Transaction = require('../models/transactionModel');

// @desc    Top up user balance
// @route   POST /api/transactions/topup
// @access  Private
const topupBalance = asyncHandler(async (req, res) => {
  const { amount } = req.body;
  const user = await User.findById(req.user._id);

  if (user) {
    if (user.role !== 'sender') {
      res.status(400);
      throw new Error('Only senders can top up their balance.');
    }

    const topupAmount = Number(amount);

    if (isNaN(topupAmount) || topupAmount <= 0) {
      res.status(400);
      throw new Error('Invalid top-up amount.');
    }

    if (user.coins + topupAmount > 50000) {
      res.status(400);
      throw new Error('Your balance cannot exceed 50,000.');
    }

    user.coins += topupAmount;
    await user.save();

    await Transaction.create({
      user: user._id,
      type: 'top-up',
      amount: topupAmount,
    });

    res.json({
      message: 'Top-up successful',
      coins: user.coins,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Get user transaction history
// @route   GET /api/transactions/history
// @access  Private
const getTransactionHistory = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id }).populate('relatedUser', 'firstName lastName email phoneNumber').sort({ createdAt: -1 });
  res.json(transactions);
});

module.exports = { topupBalance, getTransactionHistory };
