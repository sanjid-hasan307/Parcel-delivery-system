const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/parcelController');
const { protect, adminProtect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createParcelRequest);
router.get('/available', protect, getAvailableParcelRequests);
router.get('/my-sent', protect, getMySentParcelRequests);
router.get('/my-accepted', protect, getMyAcceptedParcelRequests);
router.get('/my-completed', protect, getMyCompletedDeliveries);


router.get('/all', protect, adminProtect, getAllParcelRequests);

router.route('/:id').get(protect, getParcelRequestById);
router.put('/:id/accept', protect, acceptParcelRequest);
router.put('/:id/status', protect, updateParcelRequestStatus);


router.route('/:id').delete(protect, adminProtect, deleteParcelRequest);
router.route('/:id').put(protect, adminProtect, updateParcelRequest);

module.exports = router;