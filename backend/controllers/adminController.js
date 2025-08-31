const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const Review = require('../models/reviewModel'); 
const sendEmail = require('../utils/sendEmail');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Auth Admin & get token
// @route   POST /api/admin/login
// @access  Public
const adminLogin = async (req, res) => {
  const { username, password } = req.body;

  // Hardcoded admin credentials
  if (username === 'admin' && password === 'admin') {
    res.json({
      _id: 'admin',
      username: 'admin',
      email: 'carrywave@admin.com',
      role: 'admin',
      token: generateToken('admin', 'admin'),
    });
  } else {
    res.status(401).json({ message: 'Invalid admin credentials' });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
  const users = await User.find({});
  res.json(users);
};

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    await user.deleteOne();
    const message = `Dear ${user.firstName},

Your account with email ${user.email} has been successfully deleted from CarryWave by an administrator.

If you believe this was an error, please contact support.

Sincerely,
CarryWave Team`;

    await sendEmail({
      email: user.email,
      subject: 'CarryWave Account Deletion Notification',
      message,
    });

    res.json({ message: 'User removed' });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
};

// @desc    Update user by admin
// @route   PUT /api/admin/users/:id
// @access  Private/Admin
const updateUserByAdmin = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    user.firstName = req.body.firstName || user.firstName;
    user.lastName = req.body.lastName || user.lastName;
    user.email = req.body.email || user.email;
    user.role = req.body.role || user.role;
    user.isVerified = req.body.isVerified !== undefined ? req.body.isVerified : user.isVerified;

    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    const message = `Dear ${updatedUser.firstName},

Your account details on CarryWave have been updated by an administrator.

Updated details:
- First Name: ${updatedUser.firstName}
- Last Name: ${updatedUser.lastName}
- Email: ${updatedUser.email}
- Role: ${updatedUser.role}
- Verified: ${updatedUser.isVerified ? 'Yes' : 'No'}

If you did not authorize these changes, please contact support immediately.

Sincerely,
CarryWave Team`;

    await sendEmail({
      email: updatedUser.email,
      subject: 'CarryWave Account Update Notification',
      message,
    });

    res.json({
      _id: updatedUser._id,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      email: updatedUser.email,
      role: updatedUser.role,
      isVerified: updatedUser.isVerified,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
};

// @desc    Get all reviews
// @route   GET /api/admin/reviews
// @access  Private/Admin
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find({})
      .populate('reviewer', 'firstName lastName role')
      .populate('reviewedUser', 'firstName lastName role')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a review
// @route   DELETE /api/admin/reviews/:id
// @access  Private/Admin
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (review) {
      await review.deleteOne();
      res.json({ message: 'Review removed' });
    } else {
      res.status(404).json({ message: 'Review not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { adminLogin, getAllUsers, deleteUser, updateUserByAdmin, getAllReviews, deleteReview };