const express = require('express');
const { 
  registerUser, 
  getTotalRegistrations,
  getRecentRegistrations,
  getRegistrationStats,
  checkPhoneExists
} = require('../Controller/registerController');
const router = express.Router();

router.get('/check-phone/:phone', checkPhoneExists);

// POST route for user registration
router.post('/register', registerUser);

// GET route for total registrations countn
router.get('/registrations/count', getTotalRegistrations);

// GET route for recent registrations
router.get('/registrations/recent', getRecentRegistrations);

// GET route for statistics (today, week, month)
router.get('/registrations/stats', getRegistrationStats);

// GET route for all registrations (optional)
router.get('/registrations', getRecentRegistrations);

module.exports = router;