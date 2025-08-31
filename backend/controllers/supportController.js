const SupportRequest = require('../models/supportModel');
const sendEmail = require('../utils/sendEmail');

// @desc    Create a new support request
// @route   POST /api/support
// @access  Public
const createSupportRequest = async (req, res) => {
  const { name, email, phoneNumber, message } = req.body;

  if (!name || !email || !phoneNumber || !message) {
    res.status(400);
    throw new Error('Please enter all fields');
  }

  const supportRequest = new SupportRequest({
    name,
    email,
    phoneNumber,
    message,
  });

  const createdSupportRequest = await supportRequest.save();
  res.status(201).json(createdSupportRequest);
};

// @desc    Get all support requests
// @route   GET /api/admin/support
// @access  Private/Admin
const getAllSupportRequests = async (req, res) => {
  const supportRequests = await SupportRequest.find({});
  res.json(supportRequests);
};

// @desc    Update support request (add solution)
// @route   PUT /api/admin/support/:id
// @access  Private/Admin
const updateSupportRequest = async (req, res) => {
  const { solution } = req.body;

  const supportRequest = await SupportRequest.findById(req.params.id);

  if (supportRequest) {
    supportRequest.solution = solution || supportRequest.solution;
    supportRequest.solutionTimestamp = Date.now();
    supportRequest.status = 'resolved';

    const updatedSupportRequest = await supportRequest.save();

    // Send email to user with the solution
    const message = `Dear ${updatedSupportRequest.name},

Thank you for reaching out to CarryWave Support. Your request has been reviewed and a solution has been provided.

Your Message:
"${updatedSupportRequest.message}"

Our Solution:
"${updatedSupportRequest.solution}"

If you have any further questions, please do not hesitate to contact us.

Sincerely,
CarryWave Support Team`;

    await sendEmail({
      email: updatedSupportRequest.email,
      subject: 'CarryWave Support Request Resolved',
      message,
    });

    res.json(updatedSupportRequest);
  } else {
    res.status(404);
    throw new Error('Support request not found');
  }
};

module.exports = { createSupportRequest, getAllSupportRequests, updateSupportRequest };
