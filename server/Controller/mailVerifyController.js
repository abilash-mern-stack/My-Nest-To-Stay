const nodemailer = require("nodemailer");
const crypto = require("crypto");
const dotenv = require("dotenv");
const User = require("../models/User");

dotenv.config();
let otpStore = {};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendOtp = async (req, res) => {
  const { email } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        msg: "This email is already registered. Please login instead." 
      });
    }
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }

  const otp = crypto.randomInt(100000, 999999).toString();

  otpStore[email] = {
    otp,
    expiry: Date.now() + 10 * 60 * 1000, // 10 minutes expiry
  };

  const mailOptions = {
    from: `"My Nest to Stay" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "🔑 Your OTP Code - My Nest to Stay",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border-radius: 12px; background: #f9f9f9; border: 1px solid #ddd;">
        <h2 style="color: #2c3e50; text-align: center;">My Nest to Stay</h2>
        <p style="font-size: 16px; color: #333;">Dear User,</p>
        <p style="font-size: 16px; color: #333;">
          Thank you for choosing <b>My Nest to Stay</b>. Please use the following One-Time Password (OTP) to complete your verification:
        </p>
        
        <div style="text-align: center; margin: 20px 0;">
          <span style="font-size: 28px; font-weight: bold; color: #ffffff; background: #3498db; padding: 12px 24px; border-radius: 8px; letter-spacing: 4px;">
            ${otp}
          </span>
        </div>

        <p style="font-size: 14px; color: #555;">
          ⚠️ This OTP is valid for <b>10 minutes</b>. Please do not share it with anyone.
        </p>

        <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">

        <p style="font-size: 12px; color: #888; text-align: center;">
          If you did not request this OTP, please ignore this email.<br>
          &copy; ${new Date().getFullYear()} My Nest to Stay. All rights reserved.
        </p>
      </div>
    `,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return res.status(500).json({ msg: "Failed to send OTP", error });
    }
    res.status(200).json({ msg: "OTP sent successfully!" });
  });
};

const verifyOtp = (req, res) => {
  const { email, otp } = req.body;

  if (otpStore[email]) {
    const storedOtp = otpStore[email].otp;
    const expiryTime = otpStore[email].expiry;

    if (Date.now() > expiryTime) {
      delete otpStore[email];
      return res
        .status(400)
        .json({ msg: "OTP expired, please request a new one." });
    }

    if (otp === storedOtp) {
      delete otpStore[email];
      return res.status(200).json({ msg: "OTP verified successfully!" });
    } else {
      return res.status(400).json({ msg: "Invalid OTP. Please try again." });
    }
  } else {
    return res.status(400).json({ msg: "OTP not found. Please request a new one." });
  }
};

// NEW: Send password reset OTP
const sendPasswordResetOtp = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ msg: "No account with this email exists." });
    }

    const otp = crypto.randomInt(100000, 999999).toString();

    otpStore[email] = {
      otp,
      expiry: Date.now() + 10 * 60 * 1000,
      resetPassword: true // Flag to identify password reset OTP
    };

    const mailOptions = {
      from: `"My Nest to Stay" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "🔒 Password Reset OTP - My Nest to Stay",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border-radius: 12px; background: #f9f9f9; border: 1px solid #ddd;">
          <h2 style="color: #2c3e50; text-align: center;">Password Reset Request</h2>
          <p style="font-size: 16px; color: #333;">Hello,</p>
          <p style="font-size: 16px; color: #333;">
            You requested to reset your password. Use the following OTP to proceed:
          </p>
          
          <div style="text-align: center; margin: 20px 0;">
            <span style="font-size: 28px; font-weight: bold; color: #ffffff; background: #e74c3c; padding: 12px 24px; border-radius: 8px; letter-spacing: 4px;">
              ${otp}
            </span>
          </div>

          <p style="font-size: 14px; color: #555;">
            ⚠️ This OTP is valid for <b>10 minutes</b>. If you did not request a password reset, please ignore this email.
          </p>

          <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">

          <p style="font-size: 12px; color: #888; text-align: center;">
            &copy; ${new Date().getFullYear()} My Nest to Stay. All rights reserved.
          </p>
        </div>
      `,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        return res.status(500).json({ msg: "Failed to send password reset OTP" });
      }
      res.status(200).json({ msg: "Password reset OTP sent successfully!" });
    });
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
};

// NEW: Reset password after OTP verification
const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;

  try {
    if (!otpStore[email] || !otpStore[email].resetPassword) {
      return res.status(400).json({ msg: "Invalid password reset request." });
    }

    const storedOtp = otpStore[email].otp;
    const expiryTime = otpStore[email].expiry;

    if (Date.now() > expiryTime) {
      delete otpStore[email];
      return res.status(400).json({ msg: "OTP expired. Please request a new one." });
    }

    if (otp !== storedOtp) {
      return res.status(400).json({ msg: "Invalid OTP." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ msg: "User not found." });
    }

    const bcrypt = require("bcryptjs");
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    delete otpStore[email];

    res.status(200).json({ msg: "Password reset successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  sendOtp,
  verifyOtp,
  sendPasswordResetOtp,
  resetPassword
};
