import React from 'react';
import { Box, Typography, Grid, Link, IconButton, Container, Stack } from '@mui/material';
import { Facebook, Instagram, Email } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box 
      sx={{ 
        bgcolor: '#BAD9EF', // Changed background color
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #FB741F, transparent)',
          animation: 'shimmer 3s ease-in-out infinite',
        }
      }}
    >
      {/* Main Footer */}
      <Container maxWidth="lg" sx={{ py: 1 }}>
        {/* Main Heading */}
        <Typography 
          variant="h4" 
          component="h1" 
          align="center" 
          sx={{ 
            color: '#251A64', // Changed to dark blue for contrast
            mb: 1,
            fontWeight: 'bold',
            fontSize: { xs: '1.1rem', md: '1.3rem' },
            animation: 'pulse 2s ease-in-out infinite',
            '@keyframes pulse': {
              '0%': { transform: 'scale(1)' },
              '50%': { transform: 'scale(1.02)' },
              '100%': { transform: 'scale(1)' },
            }
          }}
        >
          MY NEST <span style={{color:"#FB741F"}}>TO STAY</span> 
        </Typography>

        <Grid container spacing={2} justifyContent="space-between">
          {/* Houses Section */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#251A64', // Changed to dark blue
                mb: 0.5,
                fontSize: { xs: '0.85rem', md: '0.95rem' },
                animation: 'fadeInUp 0.6s ease-out',
              }}
            >
              Houses
            </Typography>
            <Stack spacing={0.3}>
              <Link 
                href="/houseall" 
                color="#251A64" // Changed to dark blue
                sx={{ 
                  textDecoration: 'none',
                  fontSize: '0.75rem',
                  '&:hover': { color: '#FB741F' },
                  transition: 'all 0.3s ease'
                }}
              >
                Houses For Rent
              </Link>
              <Link 
                href="/houseall" 
                color="#251A64" // Changed to dark blue
                sx={{ 
                  textDecoration: 'none',
                  fontSize: '0.75rem',
                  '&:hover': { color: '#FB741F' },
                  transition: 'all 0.3s ease'
                }}
              >
                Houses For Sale
              </Link>
            </Stack>
          </Grid>

          {/* Post Properties Section */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#251A64', // Changed to dark blue
                mb: 0.5,
                fontSize: { xs: '0.85rem', md: '0.95rem' },
                animation: 'fadeInUp 0.8s ease-out',
              }}
            >
              Post Properties
            </Typography>
            <Stack spacing={0.3}>
              <Link 
                href="/posthouse" 
                color="#251A64" // Changed to dark blue
                sx={{ 
                  textDecoration: 'none',
                  fontSize: '0.75rem',
                  '&:hover': { color: '#FB741F' },
                  transition: 'all 0.3s ease'
                }}
              >
                Post Rental Houses
              </Link>
              <Link 
                href="/posthouse" 
                color="#251A64" // Changed to dark blue
                sx={{ 
                  textDecoration: 'none',
                  fontSize: '0.75rem',
                  '&:hover': { color: '#FB741F' },
                  transition: 'all 0.3s ease'
                }}
              >
                Post Houses For Sale
              </Link>
            </Stack>
          </Grid>

          {/* Contact Section */}
          <Grid item xs={12} md={5}>
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#251A64', // Changed to dark blue
                mb: 0.5,
                fontSize: { xs: '0.85rem', md: '0.95rem' },
                animation: 'fadeInUp 1s ease-out',
              }}
            >
              Contact Us
            </Typography>
            
            {/* Address */}
            <Box sx={{ mb: 0.5, animation: 'fadeInUp 1.2s ease-out' }}>
              {[
                '13A, Railway Mens Colony, Jayanthi Nagar,',
                'Koundampalayam, Coimbatore,',
                'Tamil Nadu - 641030',
                '+91 90428 40201'
              ].map((text, index) => (
                <Typography 
                  key={index}
                  variant="body2" 
                  sx={{ 
                    color: '#251A64', // Changed to dark blue
                    fontSize: '0.75rem', 
                    lineHeight: 1.1
                    // '&:hover': { color: '#FB741F' }
                  }}
                >
                  {text}
                </Typography>
              ))}
            </Box>

            {/* Social Icons */}
            <Stack 
              direction="row" 
              spacing={0.3}
              sx={{ animation: 'fadeInUp 1.4s ease-out' }}
            >
              <IconButton 
                href="https://www.facebook.com/share/1GGrrriVQE/" 
                size="small"
                sx={{ 
                  color: '#251A64', // Changed to dark blue
                  '&:hover': { color: '#FB741F', transform: 'scale(1.1)' },
                  padding: '4px',
                  transition: 'all 0.3s ease'
                }}
              >
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton 
                href="https://www.instagram.com/mynesttostaycbe?utm_source=qr&igsh=MWl3YWJ6YzJxa3EzMg==" 
                size="small"
                sx={{ 
                  color: '#251A64', // Changed to dark blue
                  '&:hover': { color: '#FB741F', transform: 'scale(1.1)' },
                  padding: '4px',
                  transition: 'all 0.3s ease'
                }}
              >
                <Instagram fontSize="small" />
              </IconButton>
              <IconButton 
                href="mailto:info@mynesttostay.com" 
                size="small"
                sx={{ 
                  color: '#251A64', // Changed to dark blue
                  '&:hover': { color: '#FB741F', transform: 'scale(1.1)' },
                  padding: '4px',
                  transition: 'all 0.3s ease'
                }}
              >
                <Email fontSize="small" />
              </IconButton>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* Additional Links Section */}
      <Box 
        sx={{ 
          bgcolor: '#BAD9EF', // Changed to dark blue for contrast
          py: 0.5, 
          mt: 1,
          position: 'relative',
          borderTop: '1px solid rgba(37, 26, 100, 0.1)',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(251, 116, 31, 0.1), transparent)',
            animation: 'shimmer 2.5s ease-in-out infinite',
          }
        }}
      >
        <Container maxWidth="lg">
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={{ xs: 0.3, sm: 0.5, md: 1 }}
            justifyContent="center"
            alignItems="center"
            sx={{ flexWrap: 'wrap' }}
          >
            {[
              { label: 'Terms & Conditions', path: '/terms&condition' },
              { label: 'Contact Us', path: '/contactus' },
              { label: 'Feedback', path: '/feedback' },
              { label: 'About Us', path: '/about' }
            ].map((item, index) => (
              <Link 
                key={item.label}
                href={item.path} 
                color="#251A64" // Kept white for dark background
                sx={{ 
                  textDecoration: 'none', 
                  fontSize: '0.75rem', 
                  '&:hover': { color: '#FB741F', textDecoration: 'underline' },
                  animation: `fadeInUp ${1 + index * 0.1}s ease-out`,
                  transition: 'all 0.3s ease'
                }}
              >
                {item.label}
              </Link>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* Copyright Section */}
      <Box 
        sx={{ 
          bgcolor: '#251A64', // Changed to dark blue
          color: '#ffffff', 
          py: 0.5,
          position: 'relative',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <Container maxWidth="lg">
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item xs={12} md={6}>
              <Typography variant="body2" sx={{ fontSize: '0.65rem', color: '#ffffff' }}>
                Copyright © {new Date().getFullYear()} My Nest To Stay. All rights reserved.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'left', md: 'right' }, mt: { xs: 0.3, md: 0 } }}>
              <Typography variant="body2" sx={{ fontSize: '0.65rem', color: '#ffffff' }}>
                Designed and Developed by AS Global Softtech
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </Box>
  );
};

export default Footer;