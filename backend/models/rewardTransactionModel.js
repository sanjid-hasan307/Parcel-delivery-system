const mongoose = require('mongoose');

const rewardTransactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['points_earned', 'bonus_awarded'],
    required: true,
  },
  points: {
    type: Number,
    default: 0,
  },
  amount: {
    type: Number,
    default: 0,
  },
  description: {
    type: String,
    required: true,
  },
  parcelId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ParcelRequest',
    required: false, 
  },
}, {
  timestamps: true,
});

const RewardTransaction = mongoose.model('RewardTransaction', rewardTransactionSchema);

module.exports = RewardTransaction;
