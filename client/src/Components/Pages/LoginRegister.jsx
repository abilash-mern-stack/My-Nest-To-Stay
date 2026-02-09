import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Typography,
  Snackbar,
  Alert,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Avatar,
  CircularProgress,
  IconButton,
  InputAdornment,
  Button,
  Box,
  useMediaQuery,
  useTheme,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
} from "@mui/material";
import {
  Lock as LockIcon,
  Email as EmailIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  Cake as CakeIcon,
  Visibility,
  VisibilityOff,
  Edit as EditIcon,
} from "@mui/icons-material";
import axios from "axios";
import config from "../../config";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";

// Icon Background Component
const IconBackgroundGrid = () => {
  const icons = ['🏠︎', '🏢︎', '🏬︎', '🏭︎', '🏛︎', '🏗︎', '🏘︎', '🏚︎', '🏪︎', '🏫︎', '🏨︎', '🏩︎', '🏦︎', '🏗︎'];
  const rows = 12;
  const cols = 18;
  const iconSpacingX = 100 / (cols - 1);
  const iconSpacingY = 100 / (rows - 1);
  const iconGrid = [];
  
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      iconGrid.push({
        icon: icons[(row * cols + col) % icons.length],
        top: `${row * iconSpacingY}%`,
        left: `${col * iconSpacingX}%`,
      });
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      overflow: 'hidden',
      zIndex: 5,
      pointerEvents: 'none',
    }}>
      {iconGrid.map((item, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            fontSize: '28px',
            opacity: 0.08,
            color: '#667eea',
            transform: 'translate(-50%, -50%)',
            filter: 'grayscale(0.2)',
            top: item.top,
            left: item.left,
          }}
        >
          {item.icon}
        </div>
      ))}
    </div>
  );
};

const LoginRegister = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [isRegistering, setIsRegistering] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formLoaded, setFormLoaded] = useState(false);
  const [isEmailLocked, setIsEmailLocked] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [canResendOtp, setCanResendOtp] = useState(true);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [forgotPasswordOtp, setForgotPasswordOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [forgotPasswordStep, setForgotPasswordStep] = useState(1);
  const [forgotOtpSent, setForgotOtpSent] = useState(false);
  const [forgotOtpTimer, setForgotOtpTimer] = useState(0);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    otp: "",
    password: "",
    phoneNumber: "",
    age: "",
    gender: "",
    about: "",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    let interval = null;
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prevTimer) => {
          if (prevTimer <= 1) {
            setCanResendOtp(true);
            clearInterval(interval);
            return 0;
          }
          return prevTimer - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [otpTimer]);

  useEffect(() => {
    let interval = null;
    if (forgotOtpTimer > 0) {
      interval = setInterval(() => {
        setForgotOtpTimer((prevTimer) => {
          if (prevTimer <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prevTimer - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [forgotOtpTimer]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoginForm(true);
      setTimeout(() => setFormLoaded(true), 100);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData({ ...registerData, [name]: value });
  };

  const handleProfileImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateEmail = (email) => {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return regex.test(email);
  };

  const validatePhoneNumber = (phoneNumber) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(phoneNumber);
  };

  const validatePassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(password);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${config.apiURL}/api/login`, loginData);
      if (response.status === 200) {
        const { token, msg, id, username } = response.data;
        const oneDayInMilliseconds = 24 * 60 * 60 * 1000;
        const expiryTime = new Date().getTime() + oneDayInMilliseconds;
        localStorage.setItem("authToken", token);
        localStorage.setItem("userId", id);
        localStorage.setItem("username", username);
        localStorage.setItem("expiryTime", expiryTime);
        setSnackbarMessage(msg || "Login successful!");
        setSnackbarSeverity("success");
        navigate("/");
      } else {
        setSnackbarMessage(response.data.msg || "Login failed. Please check your credentials.");
        setSnackbarSeverity("error");
      }
    } catch (error) {
      setSnackbarMessage(error.response?.data?.msg || "An error occurred. Please try again.");
      setSnackbarSeverity("error");
    } finally {
      setLoading(false);
      setSnackbarOpen(true);
    }
  };

  const handleSendOtp = async () => {
    if (!validateEmail(registerData.email)) {
      setSnackbarMessage("Please enter a valid email address.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${config.apiURL}/mailverify/send-otp`, {
        email: registerData.email,
      });
      if (response.status === 200) {
        setOtpSent(true);
        setIsEmailLocked(true);
        setCanResendOtp(false);
        setOtpTimer(120);
        setSnackbarMessage("OTP sent to your email!");
        setSnackbarSeverity("success");
      }
    } catch (error) {
      console.error("Error sending OTP", error);
      setSnackbarMessage(error.response?.data?.msg || "Error sending OTP. Please try again.");
      setSnackbarSeverity("error");
    } finally {
      setLoading(false);
      setSnackbarOpen(true);
    }
  };

  const handleResendOtp = async () => {
    if (!canResendOtp) return;
    await handleSendOtp();
  };

  const handleVerifyOtp = async () => {
    if (!registerData.otp || registerData.otp.length !== 6) {
      setSnackbarMessage("Please enter a valid 6-digit OTP.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${config.apiURL}/mailverify/verify-otp`, {
        email: registerData.email,
        otp: registerData.otp,
      });
      if (response.status === 200) {
        setOtpVerified(true);
        setOtpTimer(0);
        setSnackbarMessage("OTP verified successfully!");
        setSnackbarSeverity("success");
      }
    } catch (error) {
      console.error("Error verifying OTP", error);
      setSnackbarMessage("Invalid OTP. Please try again.");
      setSnackbarSeverity("error");
    } finally {
      setLoading(false);
      setSnackbarOpen(true);
    }
  };

  const handleUnlockEmail = () => {
    if (otpVerified) {
      setSnackbarMessage("Email is already verified. Cannot change email after verification.");
      setSnackbarSeverity("warning");
      setSnackbarOpen(true);
      return;
    }
    setIsEmailLocked(false);
    setOtpSent(false);
    setOtpTimer(0);
    setCanResendOtp(true);
    setRegisterData({ ...registerData, otp: "" });
    setSnackbarMessage("Email unlocked. You can now edit your email address.");
    setSnackbarSeverity("info");
    setSnackbarOpen(true);
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!validateEmail(registerData.email)) {
      setSnackbarMessage("Please enter a valid email address.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      setLoading(false);
      return;
    }

    if (!validatePhoneNumber(registerData.phoneNumber)) {
      setSnackbarMessage("Phone number must be exactly 10 digits.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      setLoading(false);
      return;
    }

    if (!validatePassword(registerData.password)) {
      setSnackbarMessage(
        "Password must be at least 8 characters, and contain an uppercase letter, a lowercase letter, and a number."
      );
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      setLoading(false);
      return;
    }

    if (!otpVerified) {
      setSnackbarMessage("Please verify your email before registering.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("username", registerData.username);
      formData.append("email", registerData.email);
      formData.append("password", registerData.password);
      formData.append("phoneNumber", registerData.phoneNumber);
      formData.append("age", registerData.age);
      formData.append("gender", registerData.gender);
      formData.append("about", registerData.about);
      if (profileImage) formData.append("profileImage", profileImage);

      const response = await axios.post(`${config.apiURL}/api/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.status === 201) {
        setSnackbarMessage("Registration successful!");
        setSnackbarSeverity("success");
        setRegisterData({
          username: "",
          email: "",
          otp: "",
          password: "",
          phoneNumber: "",
          age: "",
          gender: "",
          about: "",
        });
        setProfileImage(null);
        setPreviewImage("");
        setOtpSent(false);
        setOtpVerified(false);
        setOtpTimer(0);
        setIsEmailLocked(false);
        setIsRegistering(false);
      } else {
        setSnackbarMessage(response.data.msg || "Registration failed. Please try again.");
        setSnackbarSeverity("error");
      }
    } catch (error) {
      setSnackbarMessage(error.response?.data?.msg || "An error occurred. Please try again.");
      setSnackbarSeverity("error");
    } finally {
      setLoading(false);
      setSnackbarOpen(true);
    }
  };

  const handleForgotPasswordOpen = () => {
    setForgotPasswordOpen(true);
    setForgotPasswordStep(1);
    setForgotPasswordEmail("");
    setForgotPasswordOtp("");
    setNewPassword("");
    setForgotOtpSent(false);
    setForgotOtpTimer(0);
  };

  const handleForgotPasswordClose = () => {
    setForgotPasswordOpen(false);
  };

  const handleSendForgotPasswordOtp = async () => {
    if (!validateEmail(forgotPasswordEmail)) {
      setSnackbarMessage("Please enter a valid email address.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${config.apiURL}/mailverify/forgot-password`, {
        email: forgotPasswordEmail,
      });
      if (response.status === 200) {
        setForgotOtpSent(true);
        setForgotOtpTimer(120);
        setForgotPasswordStep(2);
        setSnackbarMessage("Password reset OTP sent to your email!");
        setSnackbarSeverity("success");
      }
    } catch (error) {
      setSnackbarMessage(error.response?.data?.msg || "Error sending OTP. Please try again.");
      setSnackbarSeverity("error");
    } finally {
      setLoading(false);
      setSnackbarOpen(true);
    }
  };

  const handleResendForgotPasswordOtp = async () => {
    if (forgotOtpTimer > 0) return;
    await handleSendForgotPasswordOtp();
  };

  const handleResetPassword = async () => {
    if (!validatePassword(newPassword)) {
      setSnackbarMessage("Password must be at least 8 characters with uppercase, lowercase, and number.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    if (!forgotPasswordOtp || forgotPasswordOtp.length !== 6) {
      setSnackbarMessage("Please enter a valid 6-digit OTP.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${config.apiURL}/mailverify/reset-password`, {
        email: forgotPasswordEmail,
        otp: forgotPasswordOtp,
        newPassword: newPassword,
      });
      if (response.status === 200) {
        setSnackbarMessage("Password reset successfully! Please login.");
        setSnackbarSeverity("success");
        handleForgotPasswordClose();
      }
    } catch (error) {
      setSnackbarMessage(error.response?.data?.msg || "Error resetting password. Please try again.");
      setSnackbarSeverity("error");
    } finally {
      setLoading(false);
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleToggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword);
  };

  const buttonStyle = {
    background: 'transparent',
    color: '#251A64',
    border: '1px solid #251A64',
    padding: '4px 8px',
    borderRadius: '6px',
    fontWeight: 500,
    textTransform: 'none',
    fontSize: '12px',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: '#251A64',
      color: 'white',
      transform: 'translateY(-1px)',
    }
  };

  const primaryButtonStyle = {
    background: 'linear-gradient(45deg, #251A64, #3a2a8a)',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '10px',
    fontWeight: 600,
    textTransform: 'none',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    boxShadow: '0 3px 12px rgba(37, 26, 100, 0.3)',
    '&:hover': {
      background: 'linear-gradient(45deg, #1a1245, #2d1f6b)',
      transform: 'translateY(-1px)',
      boxShadow: '0 4px 15px rgba(37, 26, 100, 0.4)',
    },
    '&:disabled': {
      background: '#ccc',
      transform: 'none',
      boxShadow: 'none',
    }
  };

  return (
    <>
      <IconBackgroundGrid />
      
      <div style={{ position: 'relative', zIndex: 100 }}>
        <Navbar />
      </div>

      <div style={{
        position: 'relative',
        minHeight: 'calc(100vh - 140px)',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1rem',
        zIndex: 1,
      }}>
        {showLoginForm && (
          <div style={{ textAlign: 'center', marginBottom: '1.5rem', position: 'relative', zIndex: 10 }}>
            <Typography variant="h4" sx={{ color: '#333', margin: 0, fontWeight: 700 }}>
              <span style={{ color: "#0F004F" }}>MY NEST</span>{" "}
              <span style={{ color: "#FB741F" }}>TO STAY</span>
            </Typography>
            <Typography sx={{ color: '#666', margin: '0.25rem 0 0 0', fontSize: '0.9rem' }}>
              {isRegistering
                ? "Join our community today!"
                : "Your journey to better living starts here."}
            </Typography>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', position: 'relative', zIndex: 10 }}>
          {showLoginForm ? (
            <Box
              component="form"
              onSubmit={isRegistering ? handleRegisterSubmit : handleLoginSubmit}
              sx={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '16px',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                width: '100%',
                maxWidth: '420px',
                position: 'relative',
                zIndex: 10,
                animation: formLoaded ? 'fadeInUp 0.6s ease-out' : 'none',
                '@keyframes fadeInUp': {
                  from: { opacity: 0, transform: 'translateY(20px)' },
                  to: { opacity: 1, transform: 'translateY(0)' }
                }
              }}
              noValidate
            >
              {isRegistering ? (
                <>
                  <Typography variant="h5" sx={{ color: '#333', textAlign: 'center', marginBottom: '1rem', fontWeight: 600 }}>
                    Create Account
                  </Typography>

                  <TextField
                    fullWidth
                    variant="standard"
                    label="Username"
                    name="username"
                    value={registerData.username}
                    onChange={handleRegisterChange}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon sx={{ color: "#251A64" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 1.5 }}
                  />

                  <TextField
                    fullWidth
                    variant="standard"
                    label="Email"
                    name="email"
                    type="email"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    required
                    InputProps={{
                      readOnly: isEmailLocked,
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon sx={{ color: "#251A64" }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          {!otpSent && !otpVerified ? (
                            <Button
                              sx={buttonStyle}
                              onClick={handleSendOtp}
                              disabled={loading || !validateEmail(registerData.email)}
                              size="small"
                            >
                              Get OTP
                            </Button>
                          ) : isEmailLocked && !otpVerified ? (
                            <Tooltip title="Change email address">
                              <IconButton onClick={handleUnlockEmail} size="small" sx={{ color: "#251A64" }}>
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          ) : null}
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      mb: 1.5,
                      "& .MuiInputBase-input": {
                        cursor: isEmailLocked ? "not-allowed" : "text",
                        backgroundColor: isEmailLocked ? "rgba(0, 0, 0, 0.02)" : "transparent",
                      },
                    }}
                  />

                  {!validateEmail(registerData.email) && registerData.email && (
                    <Typography color="error" variant="caption" sx={{ display: "block", mb: 1 }}>
                      Please enter a valid email address
                    </Typography>
                  )}

                  {isEmailLocked && !otpVerified && (
                    <Typography
                      variant="caption"
                      sx={{ display: "block", mb: 1, color: "#666", fontStyle: "italic" }}
                    >
                      Email locked. Click the edit icon to change.
                    </Typography>
                  )}

                  {otpSent && !otpVerified && (
                    <>
                      <TextField
                        fullWidth
                        variant="standard"
                        label="OTP"
                        name="otp"
                        value={registerData.otp}
                        onChange={handleRegisterChange}
                        required
                        inputProps={{ maxLength: 6 }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <Button
                                sx={buttonStyle}
                                onClick={handleVerifyOtp}
                                disabled={loading || registerData.otp.length !== 6}
                                size="small"
                              >
                                Verify
                              </Button>
                            </InputAdornment>
                          ),
                        }}
                        sx={{ mb: 1 }}
                      />
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                        {otpTimer > 0 ? (
                          <Typography variant="caption" sx={{ color: "#666" }}>
                            Resend OTP in {formatTime(otpTimer)}
                          </Typography>
                        ) : (
                          <Typography variant="caption" sx={{ color: "#666" }}>
                            Didn't receive code?
                          </Typography>
                        )}
                        <Button
                          size="small"
                          onClick={handleResendOtp}
                          disabled={!canResendOtp || loading}
                          sx={{
                            fontSize: "12px",
                            color: canResendOtp ? "#251A64" : "#ccc",
                            textTransform: "none",
                          }}
                        >
                          Resend OTP
                        </Button>
                      </Box>
                    </>
                  )}

                  {otpVerified && (
                    <Typography sx={{ background: '#e8f5e8', color: '#2e7d32', padding: '6px 10px', borderRadius: '6px', textAlign: 'center', mb: 1.5, fontSize: '14px' }}>
                      ✓ Email verified successfully!
                    </Typography>
                  )}

                  <TextField
                    fullWidth
                    variant="standard"
                    label="Password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon sx={{ color: "#251A64" }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={handleTogglePasswordVisibility} edge="end" sx={{ color: "#251A64" }}>
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 1.5 }}
                  />

                  {!validatePassword(registerData.password) && registerData.password && (
                    <Typography color="error" variant="caption" sx={{ display: "block", mb: 1 }}>
                      Password must be at least 8 characters with uppercase, lowercase, and number
                    </Typography>
                  )}

                  <TextField
                    fullWidth
                    variant="standard"
                    label="Phone Number"
                    name="phoneNumber"
                    value={registerData.phoneNumber}
                    onChange={handleRegisterChange}
                    required
                    inputProps={{ maxLength: 10 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneIcon sx={{ color: "#251A64" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 1.5 }}
                  />

                  {!validatePhoneNumber(registerData.phoneNumber) && registerData.phoneNumber && (
                    <Typography color="error" variant="caption" sx={{ display: "block", mb: 1 }}>
                      Phone number must be exactly 10 digits
                    </Typography>
                  )}

                  <TextField
                    fullWidth
                    variant="standard"
                    label="Age"
                    name="age"
                    type="number"
                    value={registerData.age}
                    onChange={handleRegisterChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CakeIcon sx={{ color: "#251A64" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 1.5 }}
                  />

                  <FormControl fullWidth sx={{ mb: 1.5 }}>
                    <InputLabel>Select Gender</InputLabel>
                    <Select
                      name="gender"
                      value={registerData.gender}
                      onChange={handleRegisterChange}
                      label="Select Gender"
                    >
                      <MenuItem value="male">Male</MenuItem>
                      <MenuItem value="female">Female</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>

                  <Typography sx={{ color: '#666', marginBottom: '0.25rem', fontSize: '0.75rem' }}>
                    Profile Picture (optional)
                  </Typography>
                  <input
                    type="file"
                    id="profileImage"
                    accept="image/*"
                    onChange={handleProfileImageChange}
                    style={{ display: "none" }}
                  />
                  <Button
                    component="label"
                    htmlFor="profileImage"
                    sx={{ ...primaryButtonStyle, mb: 1.5, width: '100%' }}
                  >
                    Upload Image
                  </Button>
                  {previewImage && (
                    <Avatar
                      src={previewImage}
                      alt="Preview"
                      sx={{ width: 40, height: 40, border: '2px solid #251A64', mr: 1 }}
                    />
                  )}

                  <TextField
                    fullWidth
                    variant="standard"
                    label="About (optional)"
                    name="about"
                    value={registerData.about}
                    onChange={handleRegisterChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon sx={{ color: "#251A64" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 1.5 }}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    disabled={loading}
                    sx={{ ...primaryButtonStyle, mt: 1.5, mb: 1 }}
                  >
                    {loading ? <CircularProgress size={20} sx={{ color: 'white' }} /> : "Create Account"}
                  </Button>

                  <Typography sx={{ textAlign: 'center', color: '#666', marginTop: '1rem', fontSize: '0.875rem' }}>
                    Already have an account?{" "}
                    <span
                      onClick={() => {
                        setIsRegistering(false);
                        setOtpSent(false);
                        setOtpVerified(false);
                        setOtpTimer(0);
                        setIsEmailLocked(false);
                      }}
                      style={{ color: '#251A64', cursor: 'pointer', fontWeight: 600 }}
                    >
                      Sign In
                    </span>
                  </Typography>
                </>
              ) : (
                <>
                  <Typography variant="h6" sx={{ color: '#333', textAlign: 'center', marginBottom: '1rem', fontWeight: 600 }}>
                    Welcome Back
                  </Typography>

                  <TextField
                    fullWidth
                    variant="standard"
                    label="Email"
                    name="email"
                    type="email"
                    value={loginData.email}
                    onChange={handleLoginChange}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon sx={{ color: "#251A64" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 1.5 }}
                  />

                  <TextField
                    fullWidth
                    variant="standard"
                    label="Password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={loginData.password}
                    onChange={handleLoginChange}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon sx={{ color: "#251A64" }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={handleTogglePasswordVisibility} edge="end" sx={{ color: "#251A64" }}>
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 1.5 }}
                  />

                  <Typography sx={{ textAlign: 'right', color: '#666', marginBottom: '1rem', fontSize: '0.875rem' }}>
                    <span
                      onClick={handleForgotPasswordOpen}
                      style={{ color: '#251A64', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem' }}
                    >
                      Forgot Password?
                    </span>
                  </Typography>

                  <Button
                    type="submit"
                    fullWidth
                    disabled={loading}
                    sx={{ ...primaryButtonStyle, mt: 1, mb: 1.5 }}
                  >
                    {loading ? <CircularProgress size={20} sx={{ color: 'white' }} /> : "SIGN IN"}
                  </Button>

                  <Typography sx={{ textAlign: 'center', color: '#666', marginTop: '1rem', fontSize: '0.875rem' }}>
                    Don't have an account?{" "}
                    <span
                      onClick={() => setIsRegistering(true)}
                      style={{ color: '#251A64', cursor: 'pointer', fontWeight: 600 }}
                    >
                      Create Account
                    </span>
                  </Typography>
                </>
              )}
            </Box>
          ) : (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
              <CircularProgress />
            </Box>
          )}
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 100 }}>
        <Footer />
      </div>

      <Dialog 
        open={forgotPasswordOpen} 
        onClose={handleForgotPasswordClose} 
        maxWidth="sm" 
        fullWidth 
        PaperProps={{ sx: { borderRadius: "12px", padding: "10px", zIndex: 1500 } }}
      >
        <DialogTitle sx={{ fontWeight: 600, color: "#0F004F" }}>Reset Password</DialogTitle>
        <DialogContent>
          {forgotPasswordStep === 1 ? (
            <TextField
              fullWidth
              variant="standard"
              label="Email"
              type="email"
              value={forgotPasswordEmail}
              onChange={(e) => setForgotPasswordEmail(e.target.value)}
              sx={{ mt: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon sx={{ color: "#251A64" }} />
                  </InputAdornment>
                ),
              }}
            />
          ) : (
            <>
              <TextField
                fullWidth
                variant="standard"
                label="OTP"
                value={forgotPasswordOtp}
                onChange={(e) => setForgotPasswordOtp(e.target.value)}
                inputProps={{ maxLength: 6 }}
                sx={{ mt: 2, mb: 1 }}
              />
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                {forgotOtpTimer > 0 ? (
                  <Typography variant="caption" sx={{ color: "#666" }}>
                    Resend OTP in {formatTime(forgotOtpTimer)}
                  </Typography>
                ) : (
                  <Typography variant="caption" sx={{ color: "#666" }}>
                    Didn't receive code?
                  </Typography>
                )}
                <Button
                  size="small"
                  onClick={handleResendForgotPasswordOtp}
                  disabled={forgotOtpTimer > 0 || loading}
                  sx={{
                    fontSize: "12px",
                    color: forgotOtpTimer === 0 ? "#251A64" : "#ccc",
                    textTransform: "none",
                  }}
                >
                  Resend OTP
                </Button>
              </Box>
              <TextField
                fullWidth
                variant="standard"
                label="New Password"
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: "#251A64" }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleToggleNewPasswordVisibility} edge="end">
                        {showNewPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              {!validatePassword(newPassword) && newPassword && (
                <Typography color="error" variant="caption" sx={{ display: "block", mt: 1 }}>
                  Password must be at least 8 characters with uppercase, lowercase, and number
                </Typography>
              )}
            </>
          )}
        </DialogContent>
        <DialogActions sx={{ padding: "16px 24px" }}>
          <Button onClick={handleForgotPasswordClose} sx={{ color: "#666" }}>
            Cancel
          </Button>
          {forgotPasswordStep === 1 ? (
            <Button
              onClick={handleSendForgotPasswordOtp}
              disabled={loading || !validateEmail(forgotPasswordEmail)}
              sx={{ ...primaryButtonStyle }}
            >
              {loading ? <CircularProgress size={20} sx={{ color: "#fff" }} /> : "Send OTP"}
            </Button>
          ) : (
            <Button
              onClick={handleResetPassword}
              disabled={loading}
              sx={{ ...primaryButtonStyle }}
            >
              {loading ? <CircularProgress size={20} sx={{ color: "#fff" }} /> : "Reset Password"}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        sx={{ zIndex: 2000 }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity} sx={{ width: "100%" }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default LoginRegister;
