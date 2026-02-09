// // import React from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import Dialog from '@mui/material/Dialog';
// // import DialogActions from '@mui/material/DialogActions';
// // import DialogContent from '@mui/material/DialogContent';
// // import Button from '@mui/material/Button';
// // import Typography from '@mui/material/Typography';
// // import './Popup.css'; // Import the CSS file for styling

// // const RegisterPopup = ({ open, onClose }) => {
// //   const navigate = useNavigate();

// //   const handleRegisterClick = () => {
// //     navigate('/pages/LoginRegister/login', { replace: true }); // Navigate to the Register page
// //     onClose(); // Close the popup
// //   };

// //   return (
// //     <Dialog
// //       open={open}
// //       onClose={() => {}}
// //       fullWidth
// //       maxWidth="sm"
// //       classes={{ paper: 'popup-content zoom-out' }} // Apply custom classes
// //     >
// //       <DialogContent>
// //         <Typography variant="h6" className="popup-title">
// //           Register Now! 
// //         </Typography>
// //         <Typography variant="body1" className="popup-text">
// //           If you want to Sell Your Product please click on the <b>REGISTER!!!</b> button
// //         </Typography>
// //       </DialogContent>
// //       <DialogActions>
// //         <Button onClick={handleRegisterClick} className="register-button">
// //           <h3>REGISTER</h3> <i className="fas fa-arrow-left"></i>
// //         </Button>
// //       </DialogActions>
// //     </Dialog>
// //   );
// // };

// // export default RegisterPopup;



import React, { useState } from 'react';
import axios from 'axios';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import './Popup.css'; // Import CSS
import config from '../../../config';
import { IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from 'react-router-dom';
// import logo from "../../../assets/icons/logo2.jpg";

const RegisterPopup = ({ open, onClose }) => {
  const [formData, setFormData] = useState({ email: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.email || !formData.phone) {
      alert('Please fill all fields.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${config.apiURL}/registerpage/register`, formData);

      if (response.status === 201) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setFormData({ email: '', phone: '' });
          onClose();
          // onRegisterSuccess(); // Close the popup
        }, 2000);
      }
    } catch (error) {
      console.error('Registration failed:', error);
      alert(error.response?.data?.msg || 'An error occurred during registration.');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null; // Don't render the popup if it's not open
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" classes={{ paper: 'popup-content zoom-out' }}>
      <div className="dialog-container">
        {/* Image Section */}
        <div className="dialog-image-section">
          <img
            src="https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-house-with-no-background-png-image_9197435.png"
            // src={logo}
            alt="Register Illustration"
            className="dialog-image"
          />
        </div>

        {/* Form Section */}
        <div className="dialog-form-section">
          <div className="dialog-header">
            <IconButton onClick={onClose} className="close-icon">
              <CloseIcon />
            </IconButton>
          </div>
          <DialogContent>
            <Typography variant="h6" className="popup-title">
              Register Now!
            </Typography>
            <Typography variant="body1" className="popup-text">
              Please enter your details.
            </Typography>
            {!success ? (
              <>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    margin: '10px 0',
                    border: '1px solid #ccc',
                    borderRadius: '5px',
                    boxSizing: 'border-box',
                    fontSize: '16px',
                  }}
                />
                <input
                  type="number"
                  name="phone"
                  placeholder="Enter your phone"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    margin: '10px 0',
                    border: '1px solid #ccc',
                    borderRadius: '5px',
                    boxSizing: 'border-box',
                    fontSize: '16px',
                  }}
                />

                <DialogActions className="dialog-actions">
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSubmit}
                    disabled={loading}
                  >
                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Submit'}
                  </Button>
                </DialogActions>
                <Typography variant="body2" className="or-text">
                  or
                </Typography>
                <Typography
                  variant="body2"
                  className="login-link"
                  onClick={() => navigate('/login')}
                >
                  Go to Login
                </Typography>
              </>
            ) : (
              <div className="success-message">
                <CheckCircleIcon color="success" style={{ fontSize: 50 }} />
                <Typography variant="h6">Registration Successful!</Typography>
              </div>
            )}
          </DialogContent>
        </div>
      </div>
    </Dialog>
  );
};

export default RegisterPopup;