const express = require('express');
const router = express.Router();
const { createSupportRequest, getAllSupportRequests, updateSupportRequest } = require('../controllers/supportController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.post('/', createSupportRequest);
router.get('/admin', protect, authorizeRoles('admin'), getAllSupportRequests);
router.put('/admin/:id', protect, authorizeRoles('admin'), updateSupportRequest);

module.exports = router;