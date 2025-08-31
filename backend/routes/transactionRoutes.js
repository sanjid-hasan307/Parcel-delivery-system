const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { topupBalance, getTransactionHistory } = require('../controllers/transactionController');

const router = express.Router();

router.route('/topup').post(protect, topupBalance);
router.route('/history').get(protect, getTransactionHistory);

module.exports = router;
