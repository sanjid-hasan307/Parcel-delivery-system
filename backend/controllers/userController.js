const User = require('../models/userModel');
const Review = require('../models/reviewModel'); // Import Review model
const jwt = require('jsonwebtoken');
const otpGenerator = require('otp-generator');
const sendEmail = require('../utils/sendEmail');

// Helper function to calculate average rating for a user
const getAverageRatingForUser = async (userId) => {
  const reviews = await Review.find({ reviewedUser: userId });
  if (reviews.length === 0) {
    return 0;
  }
  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
  return totalRating / reviews.length;
};

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
  const { firstName, lastName, gender, dateOfBirth, phoneNumber, email, nid, role, password } = req.body;

  try {
    const userExists = await User.findOne({ $or: [{ email }, { nid }] });

    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    const user = await User.create({
      firstName,
      lastName,
      gender,
      dateOfBirth,
      phoneNumber,
      email,
      nid,
      role,
      password,
    });

    const otp = otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false });
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    const message = `Dear ${user.firstName},

Thank you for registering with CarryWave! To complete your registration and verify your account, please use the following One-Time Password (OTP):

Your OTP: ${otp}

This OTP is valid for 10 minutes. Please do not share this code with anyone.

If you did not attempt to register, please disregard this email.

Sincerely,
The CarryWave Team`;

    await sendEmail({
      email: user.email,
      subject: 'CarryWave Email Verification',
      message,
    });

    res.status(201).json({ message: 'OTP sent to your email' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Verify OTP
// @route   POST /api/users/verify-otp
// @access  Public
const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      res.status(400);
      throw new Error('User not found');
    }

    if (user.otp !== otp || user.otpExpires < Date.now()) {
      res.status(400);
      throw new Error('Invalid or expired OTP');
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json({
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      phoneNumber: user.phoneNumber, // Added phoneNumber
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      if (!user.isVerified) {
        res.status(401);
        throw new Error('Please verify your email to login');
      }

      // Ensure coins field exists for existing users
      if (user.coins === undefined || user.coins === null) {
        user.coins = 0;
        await user.save(); // Save to persist the new coins field
      }

      res.json({
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        phoneNumber: user.phoneNumber,
        coins: user.coins,
        profilePicture: user.profilePicture, // Add profilePicture here
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.firstName = req.body.firstName !== undefined ? req.body.firstName : user.firstName;
    user.lastName = req.body.lastName !== undefined ? req.body.lastName : user.lastName;
    user.gender = req.body.gender !== undefined ? req.body.gender : user.gender;
    user.dateOfBirth = req.body.dateOfBirth !== undefined ? req.body.dateOfBirth : user.dateOfBirth;
    user.phoneNumber = req.body.phoneNumber !== undefined ? req.body.phoneNumber : user.phoneNumber;

    // Handle unique fields (email, nid)
    if (req.body.email !== undefined && req.body.email !== user.email) {
      const emailExists = await User.findOne({ email: req.body.email });
      if (emailExists) {
        res.status(400);
        throw new Error('Email already exists');
      }
      user.email = req.body.email;
    }

    if (req.body.nid !== undefined && req.body.nid !== user.nid) {
      const nidExists = await User.findOne({ nid: req.body.nid });
      if (nidExists) {
        res.status(400);
        throw new Error('NID already exists');
      }
      user.nid = req.body.nid;
    }

    if (req.body.password) {
      user.password = req.body.password;
    }

    if (req.file) {
      user.profilePicture = `/uploads/${req.file.filename}`;
    }

    // Ensure coins field exists for existing users
    if (user.coins === undefined || user.coins === null) {
      user.coins = 0;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      email: updatedUser.email,
      role: updatedUser.role,
      phoneNumber: updatedUser.phoneNumber, // Added phoneNumber
      dateOfBirth: updatedUser.dateOfBirth,
      profilePicture: updatedUser.profilePicture,
      token: generateToken(updatedUser._id, updatedUser.role),
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    if (req.user) {
      res.json({
        _id: req.user._id,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        email: req.user.email,
        role: req.user.role,
        phoneNumber: req.user.phoneNumber,
        coins: req.user.coins,
        profilePicture: req.user.profilePicture,
        dateOfBirth: req.user.dateOfBirth,
      });
    } else {
      res.status(401).json({ message: 'No user logged in.' });
    }
  } catch (error) {
    console.error('Error in getUserProfile:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// @desc    Get all senders with average rating
// @route   GET /api/users/senders
// @access  Private
const getAllSenders = async (req, res) => {
  try {
    const senders = await User.find({ role: 'sender' }).select('-password -nid -otp -otpExpires');
    const sendersWithRatings = await Promise.all(senders.map(async (sender) => {
      const averageRating = await getAverageRatingForUser(sender._id);
      return { ...sender.toObject(), averageRating };
    }));
    res.json(sendersWithRatings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all travelers with average rating
// @route   GET /api/users/travelers
// @access  Private
const getAllTravelers = async (req, res) => {
  try {
    const travelers = await User.find({ role: 'traveler' }).select('-password -nid -otp -otpExpires');
    const travelersWithRatings = await Promise.all(travelers.map(async (traveler) => {
      const averageRating = await getAverageRatingForUser(traveler._id);
      return { ...traveler.toObject(), averageRating };
    }));
    res.json(travelersWithRatings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  verifyOTP,
  loginUser,
  updateUserProfile,
  getUserProfile,
  getAllSenders,
  getAllTravelers,
};