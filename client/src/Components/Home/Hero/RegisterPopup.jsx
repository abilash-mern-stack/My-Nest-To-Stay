import React, { useState } from 'react';
import axios from 'axios';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import config from '../../../config';
import { IconButton, Alert, Snackbar, useMediaQuery, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from 'react-router-dom';
import { useRegistration } from './RegistrationContext';


const RegisterPopup = ({ open, onClose }) => {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({ name: '', phone: '' });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'error' });
  const navigate = useNavigate();
  const { handleRegistrationSuccess, isRegistered, markAsRegistered } = useRegistration();
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  // New state to track if user clicked "Already Registered?"
  const [alreadyRegisteredMode, setAlreadyRegisteredMode] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };


  const validateForm = () => {
    const newErrors = { name: '', phone: '' };
    let isValid = true;

    // Only validate name if not in already registered mode
    if (!alreadyRegisteredMode) {
      if (!formData.name) {
        newErrors.name = 'Name is required';
        isValid = false;
      } else if (formData.name.length < 2) {
        newErrors.name = 'Name must be at least 2 characters long';
        isValid = false;
      }
    }

    const phoneRegex = /^[0-9]{10,15}$/;
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
      isValid = false;
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number (10-15 digits)';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleCheckRegistered = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
  
    try {
      const response = await axios.get(`${config.apiURL}/registerpage/check-phone/${formData.phone}`);
      
      if (response.data.exists) {
        markAsRegistered(); // Mark FIRST
        
        setSnackbar({ 
          open: true, 
          message: 'Welcome back! Redirecting...', 
          severity: 'success' 
        });
        
        // Close and redirect after brief delay
        setTimeout(() => {
          onClose(); // Now will work because isRegistered = true
          navigate('/');
        }, 800);
      } else {
        setSnackbar({ 
          open: true, 
          message: 'Phone not registered. Please register.', 
          severity: 'info' 
        });
        setAlreadyRegisteredMode(false);
      }
    } catch (error) {
      setSnackbar({ 
        open: true, 
        message: 'Unable to verify. Please try registering.', 
        severity: 'warning' 
      });
      setAlreadyRegisteredMode(false);
    } finally {
      setLoading(false);
    }
  };
  


  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${config.apiURL}/registerpage/register`, formData);

      if (response.status === 201) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setFormData({ name: '', phone: '' });
          setAlreadyRegisteredMode(false);
          handleRegistrationSuccess();
          onClose();
        }, 2000);
      }
    } catch (error) {
      console.error('Registration failed:', error);
      const errorMessage = error.response?.data?.msg || 'An error occurred during registration.';
      
      // Check if error is due to duplicate/already registered phone number
      if (errorMessage.toLowerCase().includes('already registered') || 
          errorMessage.toLowerCase().includes('duplicate') ||
          errorMessage.toLowerCase().includes('already exists') ||
          error.response?.status === 409 ||
          error.response?.status === 400) {
        
        // Phone is already registered - mark user as registered
        markAsRegistered();
        
        onClose();
        navigate('/');
        
        setSnackbar({ 
          open: true, 
          message: 'Welcome back! You are already registered.', 
          severity: 'success' 
        });
      } else {
        setSnackbar({ open: true, message: errorMessage, severity: 'error' });
      }
    } finally {
      setLoading(false);
    }
  };


  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };


  const handleClose = (event, reason) => {
    if (!isRegistered && (reason === 'backdropClick' || reason === 'escapeKeyDown')) {
      return;
    }
    onClose(event, reason);
  };

  // Function to handle "Already Registered?" click
  const handleAlreadyRegisteredClick = () => {
    setAlreadyRegisteredMode(true);
    setFormData({ name: '', phone: '' }); // Clear form
    setErrors({ name: '', phone: '' }); // Clear errors
  };

  // Function to go back to normal registration mode
  const handleBackToRegistration = () => {
    setAlreadyRegisteredMode(false);
    setFormData({ name: '', phone: '' }); // Clear form
    setErrors({ name: '', phone: '' }); // Clear errors
  };


  if (!open) return null;


  return (
    <>
      <Dialog 
        open={open} 
        onClose={handleClose}
        fullWidth 
        maxWidth="xs"
        disableEscapeKeyDown={!isRegistered}
        BackdropProps={{
          style: {
            backgroundColor: !isRegistered ? 'rgba(0, 0, 0, 0.9)' : 'rgba(0, 0, 0, 0.5)',
          }
        }}
        sx={{
          '& .MuiDialog-paper': {
            overflow: 'visible',
            borderRadius: '12px',
            maxWidth: isMobile ? '350px' : '400px',
            margin: '20px',
            animation: 'slideIn 0.3s ease-out',
            '@keyframes slideIn': {
              from: {
                opacity: 0,
                transform: 'translateY(-30px) scale(0.95)',
              },
              to: {
                opacity: 1,
                transform: 'translateY(0) scale(1)',
              },
            },
          }
        }}
      >
        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          height: isMobile ? 'auto' : '320px',
          minHeight: isMobile ? '420px' : 'auto',
          background: 'white',
          borderRadius: '12px',
          overflow: 'hidden',
        }}>
          {/* Image Section */}
          <div style={{
            flex: isMobile ? '0 0 auto' : 1,
            height: isMobile ? '140px' : 'auto',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: isMobile ? '10px' : '15px',
          }}>
            <img
              src="https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-house-with-no-background-png-image_9197435.png"
              alt="Register Illustration"
              style={{
                width: isMobile ? '50%' : '70%',
                height: 'auto',
                borderRadius: '8px',
                filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))',
              }}
            />
          </div>

          {/* Form Section */}
          <div style={{
            flex: isMobile ? '1 1 auto' : 1,
            padding: isMobile ? '20px 15px 15px' : '15px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: isMobile ? 'flex-start' : 'center',
            position: 'relative',
            height: isMobile ? 'auto' : '320px',
            background: 'white',
          }}>
            <div style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
            }}>
              {isRegistered && (
                <IconButton 
                  onClick={onClose} 
                  sx={{
                    color: '#666',
                    padding: '4px',
                    '&:hover': {
                      color: '#333',
                      backgroundColor: 'rgba(0, 0, 0, 0.1)',
                    },
                    '& .MuiSvgIcon-root': {
                      fontSize: '18px',
                    },
                  }}
                >
                  <CloseIcon />
                </IconButton>
              )}
            </div>
            
            <DialogContent sx={{ 
              padding: '0 !important', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: isMobile ? 'flex-start' : 'center',
              background: 'white',
              marginTop: isMobile ? '0' : 'auto',
            }}>
              <Typography variant="h6" sx={{
                textAlign: 'center',
                fontWeight: '700',
                marginBottom: '4px',
                background: alreadyRegisteredMode ? 'linear-gradient(45deg, #27ae60, #2ecc71)' : 'linear-gradient(45deg, #2c3e50, #3498db)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontSize: isMobile ? '1rem' : '1.1rem',
              }}>
                {alreadyRegisteredMode ? 'Already Registered?' : 'Register Now!'}
              </Typography>
              
              <Typography variant="body2" sx={{
                textAlign: 'center',
                marginBottom: isMobile ? '16px' : '12px',
                color: '#666',
                fontSize: isMobile ? '0.75rem' : '0.8rem',
              }}>
                {alreadyRegisteredMode ? "Enter your phone number to verify" : (!isRegistered ? "Please register to continue" : "Please enter your details")}
              </Typography>
              
              {!success ? (
                <>
                  {/* Name field - hidden when in already registered mode */}
                  {!alreadyRegisteredMode && (
                    <div style={{ position: 'relative', marginBottom: isMobile ? '20px' : '4px' }}>
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          margin: '2px 0',
                          border: errors.name ? '1.5px solid #d32f2f' : '1.5px solid #e0e0e0',
                          borderRadius: '6px',
                          boxSizing: 'border-box',
                          fontSize: isMobile ? '16px' : '14px',
                          transition: 'all 0.3s ease',
                          fontFamily: 'Inter, sans-serif',
                          background: 'white',
                          height: isMobile ? '44px' : '36px',
                          outline: 'none',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = errors.name ? '#d32f2f' : '#3498db';
                          e.target.style.boxShadow = errors.name ? '0 0 0 2px rgba(211, 47, 47, 0.1)' : '0 0 0 2px rgba(52, 152, 219, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = errors.name ? '#d32f2f' : '#e0e0e0';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                      {errors.name && (
                        <Typography variant="caption" sx={{
                          color: '#d32f2f',
                          fontSize: '0.7rem',
                          position: 'absolute',
                          bottom: '-16px',
                          left: '0',
                        }}>
                          {errors.name}
                        </Typography>
                      )}
                    </div>
                  )}
                  
                  {/* Phone field - always shown */}
                  <div style={{ position: 'relative', marginBottom: isMobile ? '24px' : '8px' }}>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        margin: '2px 0',
                        border: errors.phone ? '1.5px solid #d32f2f' : '1.5px solid #e0e0e0',
                        borderRadius: '6px',
                        boxSizing: 'border-box',
                        fontSize: isMobile ? '16px' : '14px',
                        transition: 'all 0.3s ease',
                        fontFamily: 'Inter, sans-serif',
                        background: 'white',
                        height: isMobile ? '44px' : '36px',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = errors.phone ? '#d32f2f' : alreadyRegisteredMode ? '#27ae60' : '#3498db';
                        e.target.style.boxShadow = errors.phone ? '0 0 0 2px rgba(211, 47, 47, 0.1)' : alreadyRegisteredMode ? '0 0 0 2px rgba(39, 174, 96, 0.1)' : '0 0 0 2px rgba(52, 152, 219, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = errors.phone ? '#d32f2f' : '#e0e0e0';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                    {errors.phone && (
                      <Typography variant="caption" sx={{
                        color: '#d32f2f',
                        fontSize: '0.7rem',
                        position: 'absolute',
                        bottom: '-16px',
                        left: '0',
                      }}>
                        {errors.phone}
                      </Typography>
                    )}
                  </div>

                  <DialogActions sx={{ 
                    marginTop: isMobile ? '8px' : '16px', 
                    display: 'flex', 
                    justifyContent: 'center',
                    padding: '0',
                  }}>
                    <Button
                      variant="contained"
                      onClick={alreadyRegisteredMode ? handleCheckRegistered : handleSubmit}
                      disabled={loading}
                      sx={{
                        background: alreadyRegisteredMode ? 'linear-gradient(45deg, #27ae60, #2ecc71)' : 'linear-gradient(45deg, #2c3e50, #3498db)',
                        color: 'white',
                        fontWeight: '600',
                        padding: isMobile ? '10px 24px' : '6px 20px',
                        borderRadius: '6px',
                        fontSize: isMobile ? '15px' : '14px',
                        minWidth: isMobile ? '120px' : '100px',
                        height: isMobile ? '40px' : '32px',
                        textTransform: 'none',
                        '&:hover': {
                          transform: 'translateY(-1px)',
                          boxShadow: alreadyRegisteredMode ? '0 2px 8px rgba(39, 174, 96, 0.3)' : '0 2px 8px rgba(52, 152, 219, 0.3)',
                          background: alreadyRegisteredMode ? 'linear-gradient(45deg, #27ae60, #2ecc71)' : 'linear-gradient(45deg, #2c3e50, #3498db)',
                        },
                        '&:disabled': {
                          background: '#ccc',
                        },
                      }}
                    >
                      {loading ? <CircularProgress size={20} color="inherit" /> : (alreadyRegisteredMode ? 'Check' : 'Register')}
                    </Button>
                  </DialogActions>
                  
                  {/* Show different options based on mode */}
                  {!isRegistered && (
                    <>
                      <Typography variant="body2" sx={{
                        textAlign: 'center',
                        margin: isMobile ? '12px 0' : '8px 0',
                        fontSize: isMobile ? '13px' : '12px',
                        color: '#888',
                        position: 'relative',
                        '&::before, &::after': {
                          content: '""',
                          position: 'absolute',
                          top: '50%',
                          width: isMobile ? '20%' : '25%',
                          height: '1px',
                          background: '#e0e0e0',
                        },
                        '&::before': {
                          left: '0',
                        },
                        '&::after': {
                          right: '0',
                        },
                      }}>
                        or
                      </Typography>
                      
                      {alreadyRegisteredMode ? (
                        <Typography
                          variant="body2"
                          onClick={handleBackToRegistration}
                          sx={{
                            textAlign: 'center',
                            cursor: 'pointer',
                            fontSize: isMobile ? '13px' : '12px',
                            color: '#3498db',
                            textDecoration: 'none',
                            fontWeight: '500',
                            marginTop: isMobile ? '8px' : '6px',
                            '&:hover': {
                              color: '#2980b9',
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          New Registration
                        </Typography>
                      ) : (
                        <Typography
                          variant="body2"
                          onClick={handleAlreadyRegisteredClick}
                          sx={{
                            textAlign: 'center',
                            cursor: 'pointer',
                            fontSize: isMobile ? '13px' : '12px',
                            color: '#3498db',
                            textDecoration: 'none',
                            fontWeight: '500',
                            marginTop: isMobile ? '8px' : '6px',
                            '&:hover': {
                              color: '#2980b9',
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          Already Registered?
                        </Typography>
                      )}
                    </>
                  )}
                </>
              ) : (
                <div style={{
                  textAlign: 'center',
                  marginTop: isMobile ? '20px' : '10px',
                  padding: isMobile ? '20px' : '15px',
                  background: 'white',
                }}>
                  <CheckCircleIcon color="success" style={{ fontSize: isMobile ? 48 : 40 }} />
                  <Typography variant="h6" sx={{ 
                    marginTop: isMobile ? '12px' : '8px', 
                    fontSize: isMobile ? '1.1rem' : '1rem',
                    fontWeight: '600',
                  }}>
                    Success!
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    marginTop: isMobile ? '6px' : '4px', 
                    color: '#666', 
                    fontSize: isMobile ? '0.85rem' : '0.8rem',
                  }}>
                    Redirecting...
                  </Typography>
                </div>
              )}
            </DialogContent>
          </div>
        </div>
      </Dialog>

      {/* Snackbar for messages */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default RegisterPopup;