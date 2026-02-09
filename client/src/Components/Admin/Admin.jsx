import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  Fade,
  Zoom,
  InputAdornment,
  IconButton
} from '@mui/material';
import {
  Lock as LockIcon,
  Person as PersonIcon,
  Visibility,
  VisibilityOff
} from '@mui/icons-material';
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'

const Admin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Hardcoded credentials
  const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
  };

  // Check if already logged in
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    
    // Only navigate if properly authenticated
    if (token && isAuthenticated === 'true') {
      navigate('/AdminReport');
    }
    setCheckingAuth(false);
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    setLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Check credentials
    if (formData.username === ADMIN_CREDENTIALS.username && 
        formData.password === ADMIN_CREDENTIALS.password) {
      
      // Store auth with consistent token
      localStorage.setItem('adminToken', 'admin-token-123');
      localStorage.setItem('isAuthenticated', 'true');
      
      // Navigate with animation delay
      setTimeout(() => {
        navigate('/AdminReport');
      }, 300);
    } else {
      setError('Invalid username or password');
    }
    setLoading(false);
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  // Show loading while checking auth
  if (checkingAuth) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        }}
      >
        <CircularProgress size={60} sx={{ color: 'white' }} />
      </Box>
    );
  }

  return (
    <>
    <Navbar/>
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 4,
        px: 2
      }}
    >
      <Zoom in={true} style={{ transitionDelay: '100ms' }}>
        <Container maxWidth="xs">
          <Paper
            elevation={24}
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: 3,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              width: '100%'
            }}
          >
            <Fade in={true}>
              <Box sx={{ textAlign: 'center', mb: 4 }}>
                <LockIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
                  Admin Login
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Enter credentials to access admin panel
                </Typography>
              </Box>
            </Fade>

            <form onSubmit={handleSubmit}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Fade in={true} style={{ transitionDelay: '200ms' }}>
                  <TextField
                    fullWidth
                    label="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        height: 56
                      }
                    }}
                  />
                </Fade>

                <Fade in={true} style={{ transitionDelay: '300ms' }}>
                  <TextField
                    fullWidth
                    label="Password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={handleClickShowPassword}
                            edge="end"
                            size="small"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        height: 56
                      }
                    }}
                  />
                </Fade>

                {error && (
                  <Fade in={true}>
                    <Alert severity="error" sx={{ borderRadius: 2 }}>
                      {error}
                    </Alert>
                  </Fade>
                )}

                <Fade in={true} style={{ transitionDelay: '400ms' }}>
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={loading}
                    sx={{
                      py: 1.5,
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                      boxShadow: '0 3px 5px 2px rgba(33, 203, 243, .3)',
                      borderRadius: 2,
                      height: 56,
                      '&:hover': {
                        background: 'linear-gradient(45deg, #1976D2 30%, #1E88E5 90%)',
                      }
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      'Sign In'
                    )}
                  </Button>
                </Fade>

                <Fade in={true} style={{ transitionDelay: '500ms' }}>
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 2,
                      mt: 2,
                      backgroundColor: 'rgba(33, 150, 243, 0.05)',
                      borderColor: 'primary.light',
                      borderRadius: 2
                    }}
                  >
                    <Typography variant="caption" color="text.secondary" display="block">
                      Demo Credentials
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">
                      Username: <strong>admin</strong>
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">
                      Password: <strong>admin123</strong>
                    </Typography>
                  </Paper>
                </Fade>
              </Box>
            </form>
          </Paper>
        </Container>
      </Zoom>
    </Box>
    <Footer/>
    </>
  );
};

export default Admin;