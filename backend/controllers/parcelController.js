const ParcelRequest = require('../models/parcelModel');
const User = require('../models/userModel');
const Transaction = require('../models/transactionModel');
const RewardTransaction = require('../models/rewardTransactionModel'); 
const sendEmail = require('../utils/sendEmail');


// @desc    Create a new parcel request
// @route   POST /api/parcel-requests
// @access  Private (Sender)
const createParcelRequest = async (req, res) => {
  const {
    parcelDetails,
    pickupLocation,
    destinationLocation,
    deliveryTimeframe,
    offerPrice,
    contactInfo,
  } = req.body;

  try {
    const parcelRequest = await ParcelRequest.create({
      sender: req.user._id,
      parcelDetails,
      pickupLocation,
      destinationLocation,
      deliveryTimeframe,
      offerPrice,
      contactInfo,
    });

    res.status(201).json(parcelRequest);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all available parcel requests (for Travelers)
// @route   GET /api/parcel-requests/available
// @access  Private (Traveler)
const getAvailableParcelRequests = async (req, res) => {
  const { originCity, departureDate, addressKeyword } = req.query; // Removed destinationCity and returnDate

  let filter = { status: 'pending', sender: { $ne: req.user._id } };

  if (originCity) {
    filter['pickupLocation.city'] = new RegExp(originCity, 'i');
  }
  if (departureDate) {
    filter['deliveryTimeframe.pickupStartDate'] = { $gte: new Date(departureDate) };
  }

  if (addressKeyword) {
    const addressRegex = new RegExp(addressKeyword, 'i');
    // If filter.$or already exists, add to it, otherwise create it
    filter.$or = filter.$or ? [...filter.$or, { 'pickupLocation.address': addressRegex }, { 'destinationLocation.address': addressRegex }] : [{ 'pickupLocation.address': addressRegex }, { 'destinationLocation.address': addressRegex }];
  }

  try {
    const parcelRequests = await ParcelRequest.find(filter).populate('sender', 'firstName lastName email phoneNumber');
    res.json(parcelRequests);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get a single parcel request by ID
// @route   GET /api/parcel-requests/:id
// @access  Private
const getParcelRequestById = async (req, res) => {
  try {
    const parcelRequest = await ParcelRequest.findById(req.params.id).populate('sender traveler', 'firstName lastName email phoneNumber');

    if (parcelRequest) {
      res.json(parcelRequest);
    } else {
      res.status(404).json({ message: 'Parcel request not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Traveler accepts a parcel request
// @route   PUT /api/parcel-requests/:id/accept
// @access  Private (Traveler)
const acceptParcelRequest = async (req, res) => {
  try {
    const parcelRequest = await ParcelRequest.findById(req.params.id);

    if (parcelRequest) {
      if (parcelRequest.status !== 'pending') {
        res.status(400);
        throw new Error('Parcel request is not pending');
      }
      if (parcelRequest.sender.toString() === req.user._id.toString()) {
        res.status(400);
        throw new Error('Cannot accept your own parcel request');
      }

      parcelRequest.traveler = req.user._id;
      parcelRequest.status = 'accepted';

      const updatedParcelRequest = await parcelRequest.save();

      // Send email to sender
      const sender = await User.findById(parcelRequest.sender);
      if (sender) {
        const message = `
          Dear ${sender.firstName},

          Great news! Your parcel request has been accepted by a traveler.

          Parcel Details:
          - Pickup: ${parcelRequest.pickupLocation.city}
          - Destination: ${parcelRequest.destinationLocation.city}

          You can view the full details and contact the traveler through your dashboard.

          Thank you for using CarryWave!

          Sincerely,
          The CarryWave Team
        `;
        await sendEmail({
          email: sender.email,
          subject: 'Your Parcel Request has been Accepted!',
          message,
        });
      }

      res.json(updatedParcelRequest);
    } else {
      res.status(404).json({ message: 'Parcel request not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update parcel request status
// @route   PUT /api/parcel-requests/:id/status
// @access  Private (Sender or Traveler)
const updateParcelRequestStatus = async (req, res) => {
  const { status } = req.body;

  try {
    const parcelRequest = await ParcelRequest.findById(req.params.id);

    if (parcelRequest) {
      // Only sender or assigned traveler can update status
      if (
        parcelRequest.sender.toString() !== req.user._id.toString() &&
        (parcelRequest.traveler && parcelRequest.traveler.toString() !== req.user._id.toString())
      ) {
        res.status(401);
        throw new Error('Not authorized to update this parcel request');
      }

      parcelRequest.status = status || parcelRequest.status;

      if (status === 'delivered') {
        const sender = await User.findById(parcelRequest.sender);
        const traveler = await User.findById(parcelRequest.traveler);

        if (!sender) {
          res.status(404);
          throw new Error('Sender not found.');
        }
        if (!traveler) {
          res.status(404);
          throw new Error('Traveler not found.');
        }

        const amount = Number(parcelRequest.offerPrice) || 0; // Ensure amount is a number, default to 0

        if (sender.coins < amount) {
          console.log(`Sender (${sender._id}) coins: ${sender.coins}, Amount: ${amount}`);
          res.status(400);
          throw new Error('Sender does not have enough coins.');
        }

        console.log(`Before transfer - Sender (${sender._id}) coins: ${sender.coins}, Traveler (${traveler._id}) coins: ${traveler.coins}`);

        sender.coins -= amount;
        traveler.coins += amount;

        // --- Reward Logic Start ---
        const POINTS_PER_DELIVERY = 10;
        const DAILY_BONUS_THRESHOLD = 30; // points
        const DAILY_BONUS_AMOUNT = 200; // Taka

        // 1. Award points for delivery
        await RewardTransaction.create({
          userId: traveler._id,
          type: 'points_earned',
          points: POINTS_PER_DELIVERY,
          description: `Points for completing delivery of parcel ${parcelRequest._id.toString().substring(0, 6)}...`,
          parcelId: parcelRequest._id,
        });

        // 2. Check daily points for bonus
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Start of today
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1); // Start of tomorrow

        const dailyPointsTransactions = await RewardTransaction.find({
          userId: traveler._id,
          type: 'points_earned',
          createdAt: { $gte: today, $lt: tomorrow },
        });

        const totalDailyPoints = dailyPointsTransactions.reduce((sum, t) => sum + t.points, 0);

        // Check if bonus already awarded for today
        const bonusAwardedToday = await RewardTransaction.findOne({
          userId: traveler._id,
          type: 'bonus_awarded',
          createdAt: { $gte: today, $lt: tomorrow },
        });

        if (totalDailyPoints >= DAILY_BONUS_THRESHOLD && !bonusAwardedToday) {
          traveler.coins += DAILY_BONUS_AMOUNT;
          await RewardTransaction.create({
            userId: traveler._id,
            type: 'bonus_awarded',
            amount: DAILY_BONUS_AMOUNT,
            description: `Bonus for reaching ${DAILY_BONUS_THRESHOLD} daily points.`,
          });
          // Optionally send a notification to the user about the bonus
          console.log(`Traveler ${traveler.firstName} awarded ${DAILY_BONUS_AMOUNT} Taka bonus!`);
        }
        // --- Reward Logic End ---

        await sender.save();
        await traveler.save();

        console.log(`After traveler save - Traveler (${traveler._id}) coins: ${traveler.coins}`);

        console.log(`After transfer - Sender (${sender._id}) coins: ${sender.coins}, Traveler (${traveler._id}) coins: ${traveler.coins}`);

        await Transaction.create({
          user: sender._id,
          type: 'delivery-payment',
          amount: amount,
          relatedUser: traveler._id,
        });

        await Transaction.create({
          user: traveler._id,
          type: 'payment-received',
          amount: amount,
          relatedUser: sender._id,
        });
      }

      const updatedParcelRequest = await parcelRequest.save();

      // Send email to sender
      const sender = await User.findById(parcelRequest.sender);
      if (sender) {
        let subject = '';
        let message = '';

        switch (status) {
          case 'in-transit':
            subject = 'Your Parcel is On Its Way!';
            message = `
              Dear ${sender.firstName},

              Your parcel is now in transit! The traveler has picked it up and is on their way to the destination.

              Parcel Details:
              - Pickup: ${parcelRequest.pickupLocation.city}
              - Destination: ${parcelRequest.destinationLocation.city}

              You can track the progress from your dashboard.

              Thank you for using CarryWave!

              Sincerely,
              The CarryWave Team
            `;
            break;
          case 'delivered':
            subject = 'Your Parcel has been Delivered!';
            message = `
              Dear ${sender.firstName},

              Your parcel has been successfully delivered to its destination.

              Parcel Details:
              - Pickup: ${parcelRequest.pickupLocation.city}
              - Destination: ${parcelRequest.destinationLocation.city}

              We hope you had a great experience with CarryWave. Please confirm the delivery in your dashboard.

              Thank you for choosing us!

              Sincerely,
              The CarryWave Team
            `;
            break;
          default:
            break;
        }

        if (subject && message) {
          await sendEmail({
            email: sender.email,
            subject,
            message,
          });
        }
      }

      res.json(updatedParcelRequest);
    } else {
      res.status(404).json({ message: 'Parcel request not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get parcel requests created by the current sender
// @route   GET /api/parcel-requests/my-sent
// @access  Private (Sender)
const getMySentParcelRequests = async (req, res) => {
  try {
    const parcelRequests = await ParcelRequest.find({ sender: req.user._id }).populate('traveler', 'firstName lastName email phoneNumber').populate('sender', 'firstName lastName email phoneNumber'); // Populate sender
    res.json(parcelRequests);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get parcel requests accepted by the current traveler
// @route   GET /api/parcel-requests/my-accepted
// @access  Private (Traveler)
const getMyAcceptedParcelRequests = async (req, res) => {
  try {
    const parcelRequests = await ParcelRequest.find({ traveler: req.user._id }).populate('sender', 'firstName lastName email phoneNumber').populate('traveler', 'firstName lastName email phoneNumber'); // Populate traveler
    res.json(parcelRequests);
  } catch (error) { // Added missing catch block
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get parcel requests with 'delivered' status for the current traveler
// @route   GET /api/parcel-requests/my-completed
// @access  Private (Traveler)
const getMyCompletedDeliveries = async (req, res) => {
  try {
    const parcelRequests = await ParcelRequest.find({ traveler: req.user._id, status: 'delivered' }).populate('sender', 'firstName lastName email phoneNumber');
    res.json(parcelRequests);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all parcel requests (Admin)
// @route   GET /api/parcel-requests/all
// @access  Private (Admin)
const getAllParcelRequests = async (req, res) => {
  try {
    const parcelRequests = await ParcelRequest.find({})
      .populate({ path: 'sender', select: 'firstName lastName email phoneNumber', options: { lean: true, strictPopulate: false } })
      .populate({ path: 'traveler', select: 'firstName lastName email phoneNumber', options: { lean: true, strictPopulate: false } });
    res.json(parcelRequests);
  } catch (error) {
    console.error('Error in getAllParcelRequests:', error);
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a parcel request (Admin)
// @route   DELETE /api/parcel-requests/:id
// @access  Private (Admin)
const deleteParcelRequest = async (req, res) => {
  try {
    const parcelRequest = await ParcelRequest.findById(req.params.id);

    if (parcelRequest) {
      await parcelRequest.deleteOne();
      res.json({ message: 'Parcel request removed' });
    } else {
      res.status(404).json({ message: 'Parcel request not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a parcel request (Admin)
// @route   PUT /api/parcel-requests/:id
// @access  Private (Admin)
const updateParcelRequest = async (req, res) => {
  const { parcelDetails, pickupLocation, destinationLocation, deliveryTimeframe, offerPrice, status, contactInfo } = req.body;

  try {
    const parcelRequest = await ParcelRequest.findById(req.params.id);

    if (parcelRequest) {
      parcelRequest.parcelDetails = parcelDetails || parcelRequest.parcelDetails;
      parcelRequest.pickupLocation = pickupLocation || parcelRequest.pickupLocation;
      parcelRequest.destinationLocation = destinationLocation || parcelRequest.destinationLocation;
      parcelRequest.deliveryTimeframe = deliveryTimeframe || parcelRequest.deliveryTimeframe;
      parcelRequest.offerPrice = offerPrice || parcelRequest.offerPrice;
      parcelRequest.status = status || parcelRequest.status;
      parcelRequest.contactInfo = contactInfo || parcelRequest.contactInfo;

      const updatedParcelRequest = await parcelRequest.save();
      res.json(updatedParcelRequest);
    } else {
      res.status(404).json({ message: 'Parcel request not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createParcelRequest,
  getAvailableParcelRequests,
  getParcelRequestById,
  acceptParcelRequest,
  updateParcelRequestStatus,
  getMySentParcelRequests,
  getMyAcceptedParcelRequests,
  getMyCompletedDeliveries,
  getAllParcelRequests,
  deleteParcelRequest,
  updateParcelRequest,
};