import React, { useState, useEffect } from 'react';
import { 
  Snackbar, 
  Button, 
  SnackbarContent, 
  Box, 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Chip, 
  Slide, 
  Fade, 
  Zoom,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  IconButton
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StarIcon from '@mui/icons-material/Star';
import PeopleIcon from '@mui/icons-material/People';
import CloseIcon from '@mui/icons-material/Close';
import ReceiptIcon from '@mui/icons-material/Receipt';
import VisibilityIcon from '@mui/icons-material/Visibility';
import TimerIcon from '@mui/icons-material/Timer';
import config from '../../config';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

const PricingTable = () => {
  // Updated plan prices with base amounts
  const planPrices = {
    'Free': 0,
    'Prime': 700,
    'Prime Plus': 1000,
    'Elite': 1350,
  };

  // ✅ UPDATED Plan configurations with new specifications
  const planConfigs = {
    'Free': {
      duration: 'No Duration',
      durationDays: 0,
      leads: '5 Leads',
      leadsLimit: 5,
      visibility: 'No Visibility',
      visibilityRank: null,
      gst: 0,
      total: 0
    },
    'Prime': {
      duration: '1 Month',
      durationDays: 30,
      leads: '200 Leads',
      leadsLimit: 200,
      visibility: 'Top 30',
      visibilityRank: 30,
      gst: Math.round(700 * 0.18),
      total: 700 + Math.round(700 * 0.18)
    },
    'Prime Plus': {
      duration: '2 Months',
      durationDays: 60,
      leads: '500 Leads',
      leadsLimit: 500,
      visibility: 'Top 20',
      visibilityRank: 20,
      gst: Math.round(1000 * 0.18),
      total: 1000 + Math.round(1000 * 0.18)
    },
    'Elite': {
      duration: '3 Months',
      durationDays: 90,
      leads: 'Unlimited',
      leadsLimit: 'unlimited',
      visibility: 'Top 10',
      visibilityRank: 10,
      gst: Math.round(1350 * 0.18),
      total: 1350 + Math.round(1350 * 0.18)
    }
  };

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarType, setSnackbarType] = useState('success');
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activePlan, setActivePlan] = useState(null);
  const [remainingTime, setRemainingTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [hoveredPlan, setHoveredPlan] = useState(null);
  
  // Dialog states
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  
  const navigate = useNavigate();

  const showSnackbar = (message, type = 'success') => {
    setSnackbarMessage(message);
    setSnackbarType(type);
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handlePaymentSuccess = (plan, paymentId) => {
    const planConfig = planConfigs[plan];
    showSnackbar(`Payment of ₹${planConfig.total} confirmed for ${plan}! Payment ID: ${paymentId}`, 'success');
  };

  const generateInvoiceId = (userId, orderId) => {
    const timestamp = new Date().getTime();
    return `INV-${userId}-${orderId}-${timestamp}`;
  };

  useEffect(() => {
    async function fetchProfile() {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          console.error("No token found");
          showSnackbar('User not logged in. Redirecting to login page...', 'error');
          navigate('/login');
          return;
        }

        const response = await fetch(`${config.apiURL}/api/getprofile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUserData(data);
          const paymentsResponse = await fetch(`${config.apiURL}/razorpay/getpayment/${data._id}`);
          const paymentsData = await paymentsResponse.json();
          if (paymentsData.success && paymentsData.payments.length > 0) {
            const activePayment = paymentsData.payments[0];
            setActivePlan(activePayment);
          }
        } else {
          console.error("Failed to fetch profile", response.statusText);
          showSnackbar('Failed to fetch user profile. Please try again later.', 'error');
        }
      } catch (error) {
        console.error("Error:", error);
        showSnackbar('An error occurred while fetching user data.', 'error');
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [navigate]);

  const calculateRemainingAmount = (newPlan) => {
    if (!activePlan) return planConfigs[newPlan].total;

    let remainingAmount = planConfigs[newPlan].total;

    // Calculate upgrade pricing based on current plan
    if (activePlan.plan === 'Free' && newPlan === 'Prime') {
      remainingAmount = planConfigs['Prime'].total;
    } else if (activePlan.plan === 'Free' && newPlan === 'Prime Plus') {
      remainingAmount = planConfigs['Prime Plus'].total;
    } else if (activePlan.plan === 'Free' && newPlan === 'Elite') {
      remainingAmount = planConfigs['Elite'].total;
    } else if (activePlan.plan === 'Prime' && newPlan === 'Prime Plus') {
      remainingAmount = planConfigs['Prime Plus'].total - planConfigs['Prime'].total;
    } else if (activePlan.plan === 'Prime' && newPlan === 'Elite') {
      remainingAmount = planConfigs['Elite'].total - planConfigs['Prime'].total;
    } else if (activePlan.plan === 'Prime Plus' && newPlan === 'Elite') {
      remainingAmount = planConfigs['Elite'].total - planConfigs['Prime Plus'].total;
    }

    return remainingAmount > 0 ? remainingAmount : planConfigs[newPlan].total;
  };

  // Get upgrade calculation details for dialog
  const getUpgradeCalculation = (newPlan) => {
    if (!activePlan || activePlan.plan === 'Free') {
      return null;
    }

    const newPlanTotal = planConfigs[newPlan].total;
    const currentPlanTotal = planConfigs[activePlan.plan].total;
    
    if (newPlanTotal > currentPlanTotal) {
      return {
        isUpgrade: true,
        currentPlanName: activePlan.plan,
        currentPlanAmount: currentPlanTotal,
        newPlanAmount: newPlanTotal,
        upgradeAmount: newPlanTotal - currentPlanTotal
      };
    }
    
    return null;
  };

  // ✅ UPDATED: Calculate remaining time with new durations
  const calculateRemainingTime = () => {
    if (activePlan) {
      const expiryTime = new Date(activePlan.payment_time);
      let expiryDuration = planConfigs[activePlan.plan]?.durationDays || 0;
      
      if (expiryDuration === 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }
      
      expiryTime.setDate(expiryTime.getDate() + expiryDuration);

      const today = new Date();
      const remainingTime = expiryTime - today;
      if (remainingTime <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }
      const remainingDays = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
      const remainingHours = Math.floor((remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const remainingMinutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
      const remainingSeconds = Math.floor((remainingTime % (1000 * 60)) / 1000);

      return { days: remainingDays, hours: remainingHours, minutes: remainingMinutes, seconds: remainingSeconds };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  useEffect(() => {
    if (activePlan) {
      const intervalId = setInterval(() => {
        setRemainingTime(calculateRemainingTime());
      }, 1000);
      return () => clearInterval(intervalId);
    }
  }, [activePlan]);

  // ✅ UPDATED: Calculate expiry date
  const calculateExpiryDate = () => {
    if (activePlan) {
      const expiryDate = new Date(activePlan.payment_time);
      let expiryDuration = planConfigs[activePlan.plan]?.durationDays || 0;
      
      if (expiryDuration === 0) {
        return 'No Expiry';
      }
      
      expiryDate.setDate(expiryDate.getDate() + expiryDuration);
      return expiryDate.toLocaleDateString();
    }
    return '';
  };

  const getUserData = () => {
    if (userData) {
      return {
        name: userData.username,
        email: userData.email,
        contact: userData.phoneNumber,
      };
    }
    return { name: '', email: '', contact: '' };
  };

  const handleBuyClick = (plan) => {
    setSelectedPlan(plan);
    setConfirmDialogOpen(true);
  };

  const handleDialogClose = () => {
    setConfirmDialogOpen(false);
    setSelectedPlan(null);
  };

  const handleConfirmPayment = () => {
    setConfirmDialogOpen(false);
    if (selectedPlan) {
      initiatePayment(selectedPlan);
    }
  };

  const initiatePayment = async (plan) => {
    if (loading) {
      showSnackbar('Loading user data, please wait.', 'error');
      return;
    }

    if (!userData) {
      showSnackbar('User not logged in or data unavailable.', 'error');
      return;
    }

    try {
      if (!window.Razorpay) {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        document.body.appendChild(script);
        await new Promise((resolve) => {
          script.onload = resolve;
        });
      }
      
      const remainingAmount = calculateRemainingAmount(plan);
      const response = await fetch(`${config.apiURL}/razorpay/create-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount: remainingAmount }),
      });

      const data = await response.json();
      if (!data.success) {
        throw new Error(`Failed to create order: ${data.error || 'Unknown error'}`);
      }

      const { order } = data;
      const { name, email, contact } = getUserData();
      const invoiceId = generateInvoiceId(userData._id, order.id);

      const options = {
        key: 'rzp_live_tS5NkpgzEI1w9s',
        amount: order.amount,
        currency: order.currency,
        order_id: order.id,
        name: plan,
        description: `Payment for ${plan} plan - ${planConfigs[plan].leads}`,
        image: 'https://yourlogo.com/logo.png',
        handler: function (response) {
          verifyPayment(response, order.id, plan);
        },
        prefill: {
          name: name || 'Your Name',
          email: email || 'your-email@example.com',
          contact: contact || '9876543210',
        },
        theme: {
          color: '#F37254',
        },
        notes: {
          invoice_id: invoiceId,
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Error initiating payment:', error.message || error);
      showSnackbar('Error initiating payment', 'error');
    }
  };

  // ✅ UPDATED: Verify payment with new fields
  const verifyPayment = async (response, orderId, plan) => {
    try {
      const { name, email, contact } = getUserData();
      const userId = userData._id;
      const planConfig = planConfigs[plan];

      const res = await fetch(`${config.apiURL}/razorpay/verify-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          order_id: orderId,
          payment_id: response.razorpay_payment_id,
          signature: response.razorpay_signature,
          user_id: userId,
          plan: plan,
          amount: planConfig.total,
          base_amount: planPrices[plan],
          gst_amount: planConfig.gst,
          payment_time: new Date().toISOString(),
          user_name: name,
          user_email: email,
          user_contact: contact,
          leads_limit: planConfig.leadsLimit,
          visibility_rank: planConfig.visibilityRank,
          duration_days: planConfig.durationDays,
        }),
      });

      const data = await res.json();
      if (data.success) {
        handlePaymentSuccess(plan, response.razorpay_payment_id);
      } else {
        showSnackbar('Payment verification failed', 'error');
      }
    } catch (error) {
      console.error('Error verifying payment:', error);
      showSnackbar('Error verifying payment', 'error');
    }
  };

  // ✅ UPDATED: Plans with new specifications
  const plans = [
    {
      name: 'Free',
      price: planPrices['Free'],
      period: planConfigs['Free'].duration,
      leads: planConfigs['Free'].leads,
      visibility: planConfigs['Free'].visibility,
      gst: planConfigs['Free'].gst,
      total: planConfigs['Free'].total,
      color: '#64748b',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      isActive: !activePlan,
    },
    {
      name: 'Prime',
      price: planPrices['Prime'],
      period: planConfigs['Prime'].duration,
      leads: planConfigs['Prime'].leads,
      visibility: planConfigs['Prime'].visibility,
      gst: planConfigs['Prime'].gst,
      total: planConfigs['Prime'].total,
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      icon: <TrendingUpIcon />,
    },
    {
      name: 'Prime Plus',
      price: planPrices['Prime Plus'],
      period: planConfigs['Prime Plus'].duration,
      leads: planConfigs['Prime Plus'].leads,
      visibility: planConfigs['Prime Plus'].visibility,
      gst: planConfigs['Prime Plus'].gst,
      total: planConfigs['Prime Plus'].total,
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      badge: 'Best Seller',
      badgeColor: '#ef4444',
      icon: <StarIcon />,
      featured: true,
    },
    {
      name: 'Elite',
      price: planPrices['Elite'],
      period: planConfigs['Elite'].duration,
      leads: planConfigs['Elite'].leads,
      visibility: planConfigs['Elite'].visibility,
      gst: planConfigs['Elite'].gst,
      total: planConfigs['Elite'].total,
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      badge: 'Recommended',
      badgeColor: '#10b981',
      icon: <StarIcon />,
    },
  ];

  return (
    <>
      <Navbar />
      <Box sx={{ 
        background: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)',
        minHeight: '100vh',
        py: { xs: 4, md: 8 },
      }}>
        <Container maxWidth="lg">
          {/* Header */}
          <Fade in timeout={800}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 800,
                  mb: 2,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: { xs: '2rem', md: '3rem' }
                }}
              >
                Choose Your Perfect Plan
              </Typography>
              <Typography variant="h6" sx={{ color: '#64748b', fontWeight: 400 }}>
                Flexible durations with powerful visibility features
              </Typography>
            </Box>
          </Fade>

          {/* Active Plan Card */}
          {activePlan && (
            <Slide direction="down" in timeout={600}>
              <Card 
                sx={{ 
                  mb: 6,
                  background: remainingTime.days < 5 
                    ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  borderRadius: 4,
                  overflow: 'hidden',
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, gap: 3 }}>
                    <Box>
                      <Chip 
                        label="ACTIVE PLAN" 
                        sx={{ 
                          bgcolor: 'rgba(255,255,255,0.3)', 
                          color: 'white',
                          fontWeight: 700,
                          mb: 2
                        }} 
                      />
                      <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                        {activePlan.plan}
                      </Typography>
                      <Typography variant="h6" sx={{ opacity: 0.9 }}>
                        {planConfigs[activePlan.plan]?.duration || 'N/A'}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
                        Leads: {planConfigs[activePlan.plan]?.leads || 'N/A'}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <VisibilityIcon sx={{ fontSize: 18 }} />
                        Visibility: {planConfigs[activePlan.plan]?.visibility || 'N/A'}
                      </Typography>
                    </Box>
                    {planConfigs[activePlan.plan]?.durationDays > 0 && (
                      <Box sx={{ 
                        textAlign: { xs: 'left', md: 'right' },
                        bgcolor: 'rgba(255,255,255,0.2)',
                        p: 3,
                        borderRadius: 3,
                        backdropFilter: 'blur(10px)',
                      }}>
                        <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                          Expires on: <strong>{calculateExpiryDate()}</strong>
                        </Typography>
                        <Box sx={{ 
                          display: 'flex', 
                          gap: 2,
                          flexWrap: 'wrap',
                          justifyContent: { xs: 'flex-start', md: 'flex-end' }
                        }}>
                          <Box sx={{ textAlign: 'center', minWidth: 60 }}>
                            <Typography variant="h5" sx={{ fontWeight: 800 }}>{remainingTime.days}</Typography>
                            <Typography variant="caption">Days</Typography>
                          </Box>
                          <Box sx={{ textAlign: 'center', minWidth: 60 }}>
                            <Typography variant="h5" sx={{ fontWeight: 800 }}>{remainingTime.hours}</Typography>
                            <Typography variant="caption">Hours</Typography>
                          </Box>
                          <Box sx={{ textAlign: 'center', minWidth: 60 }}>
                            <Typography variant="h5" sx={{ fontWeight: 800 }}>{remainingTime.minutes}</Typography>
                            <Typography variant="caption">Min</Typography>
                          </Box>
                          <Box sx={{ textAlign: 'center', minWidth: 60 }}>
                            <Typography variant="h5" sx={{ fontWeight: 800 }}>{remainingTime.seconds}</Typography>
                            <Typography variant="caption">Sec</Typography>
                          </Box>
                        </Box>
                      </Box>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Slide>
          )}

          {!activePlan && (
            <Zoom in timeout={600}>
              <Card 
                sx={{ 
                  mb: 6,
                  background: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)',
                  boxShadow: '0 10px 40px rgba(253, 203, 110, 0.3)',
                  borderRadius: 4,
                }}
              >
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#2d3436', mb: 1 }}>
                    No Active Plan
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#636e72' }}>
                    Choose a plan below to unlock premium features
                  </Typography>
                </CardContent>
              </Card>
            </Zoom>
          )}

          {/* Pricing Cards */}
          <Box sx={{ 
            display: 'grid',
            gridTemplateColumns: { 
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(4, 1fr)'
            },
            gap: 3,
          }}>
            {plans.map((plan, index) => {
              const isCurrentPlan = activePlan?.plan === plan.name;
              const canUpgrade = activePlan && !isCurrentPlan && plan.name !== 'Free';
              
              return (
                <Zoom in timeout={800 + index * 100} key={plan.name}>
                  <Card
                    onMouseEnter={() => setHoveredPlan(plan.name)}
                    onMouseLeave={() => setHoveredPlan(null)}
                    sx={{
                      position: 'relative',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: 4,
                      overflow: 'visible',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      transform: hoveredPlan === plan.name ? 'translateY(-12px) scale(1.02)' : 'translateY(0)',
                      boxShadow: plan.featured 
                        ? '0 20px 60px rgba(245, 87, 108, 0.3)'
                        : hoveredPlan === plan.name 
                          ? '0 20px 60px rgba(0,0,0,0.2)'
                          : '0 5px 20px rgba(0,0,0,0.08)',
                      border: plan.featured ? '3px solid #f5576c' : 'none',
                      ...(isCurrentPlan && {
                        border: '3px solid #10b981',
                        boxShadow: '0 20px 60px rgba(16, 185, 129, 0.3)',
                      }),
                    }}
                  >
                    {/* Badge */}
                    {plan.badge && (
                      <Chip 
                        label={plan.badge}
                        sx={{
                          position: 'absolute',
                          top: -12,
                          right: 20,
                          bgcolor: plan.badgeColor,
                          color: 'white',
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          height: 28,
                          zIndex: 1,
                          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        }}
                      />
                    )}

                    {isCurrentPlan && (
                      <Chip 
                        label="CURRENT PLAN"
                        sx={{
                          position: 'absolute',
                          top: -12,
                          left: 20,
                          bgcolor: '#10b981',
                          color: 'white',
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          height: 28,
                          zIndex: 1,
                          boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
                        }}
                      />
                    )}

                    <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                      {/* Header */}
                      <Box sx={{ 
                        background: plan.gradient,
                        borderRadius: 3,
                        p: 3,
                        mb: 3,
                        textAlign: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                      }}>
                        <Box sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: 'rgba(255,255,255,0.1)',
                          transform: hoveredPlan === plan.name ? 'scale(1.5)' : 'scale(1)',
                          transition: 'transform 0.6s ease',
                        }} />
                        <Typography 
                          variant="h5" 
                          sx={{ 
                            fontWeight: 800,
                            color: 'white',
                            mb: 2,
                            position: 'relative',
                            zIndex: 1,
                          }}
                        >
                          {plan.name}
                        </Typography>
                        <Typography 
                          variant="h3" 
                          sx={{ 
                            fontWeight: 900,
                            color: 'white',
                            position: 'relative',
                            zIndex: 1,
                          }}
                        >
                          ₹{plan.price}
                        </Typography>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: 'rgba(255,255,255,0.9)',
                            fontWeight: 600,
                            position: 'relative',
                            zIndex: 1,
                          }}
                        >
                          {plan.period}
                        </Typography>
                      </Box>

                      {/* Features */}
                      <Box sx={{ flexGrow: 1, mb: 3 }}>
                        {/* Leads */}
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <PeopleIcon sx={{ color: '#10b981', mr: 1.5, fontSize: 20 }} />
                          <Box>
                            <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                              Leads
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 700 }}>
                              {plan.leads}
                            </Typography>
                          </Box>
                        </Box>

                        {/* Duration */}
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <TimerIcon sx={{ color: '#3b82f6', mr: 1.5, fontSize: 20 }} />
                          <Box>
                            <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                              Duration
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 700 }}>
                              {plan.period}
                            </Typography>
                          </Box>
                        </Box>

                        {/* Visibility */}
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <VisibilityIcon sx={{ color: '#f59e0b', mr: 1.5, fontSize: 20 }} />
                          <Box>
                            <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                              Visibility
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 700 }}>
                              {plan.visibility}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      {/* Button */}
                      {plan.name === 'Free' ? (
                        <Button
                          fullWidth
                          disabled
                          variant="contained"
                          sx={{
                            py: 1.5,
                            borderRadius: 2,
                            fontWeight: 700,
                            textTransform: 'none',
                            fontSize: '1rem',
                          }}
                        >
                          {plan.isActive ? 'Currently Active' : 'Free Plan'}
                        </Button>
                      ) : isCurrentPlan ? (
                        <Button
                          fullWidth
                          disabled
                          variant="contained"
                          sx={{
                            py: 1.5,
                            borderRadius: 2,
                            fontWeight: 700,
                            textTransform: 'none',
                            fontSize: '1rem',
                            bgcolor: '#10b981',
                            color: 'white',
                          }}
                        >
                          Current Plan
                        </Button>
                      ) : (
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={() => handleBuyClick(plan.name)}
                          sx={{
                            py: 1.5,
                            borderRadius: 2,
                            fontWeight: 700,
                            textTransform: 'none',
                            fontSize: '1rem',
                            background: plan.gradient,
                            color: 'white',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'scale(1.05)',
                              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                            },
                          }}
                        >
                          {canUpgrade ? 'Upgrade Plan' : 'Buy Now'}
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </Zoom>
              );
            })}
          </Box>
        </Container>

        {/* Confirmation Dialog */}
        <Dialog
          open={confirmDialogOpen}
          onClose={handleDialogClose}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            }
          }}
        >
          <DialogTitle sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            pb: 1,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ReceiptIcon />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Payment Confirmation
              </Typography>
            </Box>
            <IconButton 
              onClick={handleDialogClose}
              sx={{ color: 'white' }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          
          <DialogContent sx={{ mt: 3 }}>
            {selectedPlan && (
              <Box>
                <Card sx={{ 
                  bgcolor: '#f8fafc', 
                  mb: 3,
                  boxShadow: 'none',
                  border: '2px solid #e2e8f0',
                }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#1e293b' }}>
                      {selectedPlan} Plan
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TimerIcon sx={{ fontSize: 16 }} />
                      Duration: {planConfigs[selectedPlan].duration}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PeopleIcon sx={{ fontSize: 16 }} />
                      Leads: {planConfigs[selectedPlan].leads}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: 1 }}>
                      <VisibilityIcon sx={{ fontSize: 16 }} />
                      Visibility: {planConfigs[selectedPlan].visibility}
                    </Typography>
                  </CardContent>
                </Card>

                <Box sx={{ bgcolor: '#fefce8', p: 3, borderRadius: 2, border: '1px solid #fde047' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#854d0e' }}>
                    Price Breakdown
                  </Typography>
                  
                  {/* Show upgrade calculation if applicable */}
                  {getUpgradeCalculation(selectedPlan) ? (
                    <>
                      <Box sx={{ mb: 3, p: 2, bgcolor: '#dcfce7', borderRadius: 2 }}>
                        <Typography variant="body2" sx={{ color: '#166534', fontWeight: 700, mb: 2 }}>
                          Upgrade Calculation
                        </Typography>
                        
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                          <Typography variant="body2" sx={{ color: '#166534' }}>
                            {selectedPlan} Plan Total:
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#166534' }}>
                            ₹{planConfigs[selectedPlan].total}
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                          <Typography variant="body2" sx={{ color: '#166534' }}>
                             {getUpgradeCalculation(selectedPlan).currentPlanName} Plan:
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#166534' }}>
                            - ₹{getUpgradeCalculation(selectedPlan).currentPlanAmount}
                          </Typography>
                        </Box>

                        <Divider sx={{ my: 1, borderColor: '#86efac' }} />

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body1" sx={{ fontWeight: 700, color: '#166534' }}>
                            Upgrade Amount:
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 800, color: '#166534' }}>
                            ₹{getUpgradeCalculation(selectedPlan).upgradeAmount}
                          </Typography>
                        </Box>
                      </Box>

                      <Divider sx={{ my: 2 }} />
                    </>
                  ) : null}

                  {/* Regular pricing breakdown */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography variant="body1" sx={{ color: '#64748b' }}>
                      Base Amount:
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      ₹{planPrices[selectedPlan]}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography variant="body1" sx={{ color: '#64748b' }}>
                      GST (18%):
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      + ₹{planConfigs[selectedPlan].gst}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 2, borderColor: '#fde047' }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#854d0e' }}>
                      Plan Total (with GST):
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#854d0e' }}>
                      ₹{planConfigs[selectedPlan].total}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 2, borderColor: '#fde047', borderWidth: 2 }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 2, bgcolor: '#fef3c7', borderRadius: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#92400e' }}>
                      Amount to Pay:
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 900, color: '#92400e' }}>
                      ₹{calculateRemainingAmount(selectedPlan)}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )}
          </DialogContent>

          <DialogActions sx={{ p: 3, pt: 0 }}>
            <Button
              onClick={handleDialogClose}
              variant="outlined"
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.5,
                fontWeight: 700,
                textTransform: 'none',
                borderColor: '#e2e8f0',
                color: '#64748b',
                '&:hover': {
                  borderColor: '#cbd5e1',
                  bgcolor: '#f8fafc',
                }
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmPayment}
              variant="contained"
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.5,
                fontWeight: 700,
                textTransform: 'none',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
                '&:hover': {
                  boxShadow: '0 6px 16px rgba(102, 126, 234, 0.5)',
                }
              }}
            >
              Proceed to Payment
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={6000}
          onClose={handleSnackbarClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <SnackbarContent
            message={snackbarMessage}
            sx={{
              bgcolor: snackbarType === 'success' ? '#10b981' : '#ef4444',
              color: 'white',
              fontWeight: 600,
              borderRadius: 2,
              boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            }}
            action={
              <Button 
                sx={{ color: 'white', fontWeight: 700 }} 
                onClick={handleSnackbarClose}
              >
                Close
              </Button>
            }
          />
        </Snackbar>
      </Box>
      <Footer />
    </>
  );
};

export default PricingTable;
