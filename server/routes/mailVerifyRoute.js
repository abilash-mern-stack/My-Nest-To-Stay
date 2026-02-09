const express = require("express");
const { sendOtp, verifyOtp, sendPasswordResetOtp, resetPassword } = require("../Controller/mailVerifyController");
const router = express.Router();

router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.post('/forgot-password', sendPasswordResetOtp);
router.post('/reset-password', resetPassword);

module.exports = router;

