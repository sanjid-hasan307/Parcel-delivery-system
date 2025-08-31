const mongoose = require('mongoose');

const supportRequestSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
    },
    phoneNumber: {
      type: String,
      required: [true, 'Please add a phone number'],
    },
    message: {
      type: String,
      required: [true, 'Please add a message'],
    },
    solution: {
      type: String,
      default: '',
    },
    solutionTimestamp: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['pending', 'resolved'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('SupportRequest', supportRequestSchema);