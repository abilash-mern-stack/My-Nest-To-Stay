import React, { useRef, useEffect, useState } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';

// Import your images
import leftimage from '../../../assets/homecartoon/house1.jpg';
import rightimage from '../../../assets/homecartoon/house2.jpg';
import houseIcon from '../../../assets/homecartoon/house3.jpg';
import woodIcon from '../../../assets/homecartoon/house4.jpg';
import landIcon from '../../../assets/homecartoon/house5.jpg';

const CategoryList = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));
  const scrollContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Sample images array
  const scrollImages = [
    leftimage,
    rightimage,
    houseIcon,
    woodIcon,
    landIcon,
    leftimage,
    rightimage,
    houseIcon,
    woodIcon,
  ];

  // Container styles
  const containerStyles = {
    position: 'relative',
    padding: '0',
    margin: '0',
    overflow: 'hidden',
    background: 'transparent',
    minHeight: '250px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: isMobile ? '20px' : '40px', // Added top margin
  };

  const scrollingContainerStyles = {
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
    padding: '0',
    margin: '0',
    cursor: isDragging ? 'grabbing' : 'grab',
    marginBottom: isMobile ? '10px' : '20px', // Reduced bottom space
  };

  const scrollContentStyles = {
    display: 'flex',
    gap: isMobile ? '16px' : '24px',
    width: 'max-content',
    userSelect: 'none',
    transform: 'translateX(0)',
    transition: isDragging ? 'none' : 'transform 0.2s ease-out',
    padding: '0',
    margin: '0',
  };

  const scrollItemStyles = {
    flexShrink: 0,
    width: isMobile ? '250px' : isTablet ? '300px' : '350px',
    height: isMobile ? '140px' : '180px', // Reduced height for less space
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      transform: 'scale(1.05)',
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.25)',
    },
    margin: '0',
  };

  const scrollImageStyles = {
    width: '100%',
    height: '100%',
    objectFit: 'fill',
    pointerEvents: 'none',
    transition: 'transform 0.3s ease',
  };

  // Auto-scroll effect
  useEffect(() => {
    if (isDragging) return;

    const container = scrollContainerRef.current;
    if (!container) return;

    let animationId;
    let scrollPosition = 0;
    
    const scrollSpeed = isMobile ? 1.3 : 
                       isTablet ? 1.9 : 
                       2.0;

    const animateScroll = () => {
      scrollPosition += scrollSpeed;
      
      if (scrollPosition >= container.scrollWidth - container.clientWidth) {
        scrollPosition = 0;
      }
      
      container.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(animateScroll);
    };

    animationId = requestAnimationFrame(animateScroll);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isDragging, isMobile, isTablet]);

  // Mouse event handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch event handlers
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Banner styles with animations
  const bannerStyles = {
    width: '100%',
    maxWidth: '1200px',
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '16px',
    overflow: 'hidden',
    marginBottom: isMobile ? '25px' : '35px',
    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
    position: 'relative',
    minHeight: isMobile ? 'auto' : '260px',
    transform: 'translateY(0)',
    transition: 'all 0.4s ease-out',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
    },
    animation: 'fadeInUp 0.8s ease-out',
    '@keyframes fadeInUp': {
      '0%': {
        opacity: 0,
        transform: 'translateY(30px)'
      },
      '100%': {
        opacity: 1,
        transform: 'translateY(0)'
      },
    },
  };

  const bannerImageStyles = {
    width: isMobile ? '100%' : '30%',
    height: isMobile ? '180px' : '260px',
    objectFit: 'fill',
    transform: 'scale(1)',
    transition: 'transform 0.5s ease',
    '&:hover': {
      transform: 'scale(1.02)',
    },
  };

  const bannerContentStyles = {
    width: isMobile ? '100%' : '70%',
    padding: isMobile ? '25px 20px' : '35px 40px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '14px',
    animation: 'slideInRight 0.8s ease-out 0.2s both',
    '@keyframes slideInRight': {
      '0%': {
        opacity: 0,
        transform: 'translateX(30px)'
      },
      '100%': {
        opacity: 1,
        transform: 'translateX(0)'
      },
    },
  };

  const headingStyles = {
    fontSize: isMobile ? '24px' : isTablet ? '30px' : '36px',
    fontWeight: '700',
    color: '#ffffff',
    lineHeight: '1.2',
    margin: 0,
    textShadow: '1px 1px 3px rgba(0, 0, 0, 0.3)',
    animation: 'textGlow 2s ease-in-out infinite alternate',
    '@keyframes textGlow': {
      '0%': {
        textShadow: '1px 1px 3px rgba(0, 0, 0, 0.3)',
      },
      '100%': {
        textShadow: '1px 1px 6px rgba(255, 255, 255, 0.4), 1px 1px 10px rgba(255, 255, 255, 0.2)',
      },
    },
  };

  const subheadingStyles = {
    fontSize: isMobile ? '16px' : '18px',
    fontWeight: '600',
    color: '#f8f9fa',
    lineHeight: '1.4',
    margin: 0,
    animation: 'fadeIn 0.8s ease-out 0.4s both',
    '@keyframes fadeIn': {
      '0%': { opacity: 0 },
      '100%': { opacity: 1 },
    },
  };

  const descriptionStyles = {
    fontSize: isMobile ? '14px' : '15px',
    color: '#e9ecef',
    lineHeight: '1.6',
    margin: 0,
    opacity: 0.9,
    animation: 'fadeIn 0.8s ease-out 0.6s both',
  };

  return (
    <Box sx={containerStyles}>
      {/* Main Banner */}
      <Box sx={bannerStyles}>
        {!isMobile && (
          <img 
            src={leftimage} 
            alt="My Nest To Stay" 
            style={bannerImageStyles}
          />
        )}
        <Box sx={bannerContentStyles}>
          <h1 style={headingStyles}>
            My Nest To Stay
          </h1>
          <p style={subheadingStyles}>
            Your Dream Home Awaits
          </p>
          <p style={descriptionStyles}>
            Discover the perfect place to call home. Whether you're looking to buy your forever home, 
            sell your property, or find the ideal rental, we make your real estate journey seamless 
            and stress-free. Explore thousands of listings and find your nest today.
          </p>
        </Box>
        {isMobile && (
          <img 
            src={leftimage} 
            alt="My Nest To Stay" 
            style={bannerImageStyles}
          />
        )}
      </Box>

      {/* Auto-scrolling container */}
      <Box 
        sx={scrollingContainerStyles}
        ref={scrollContainerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <Box sx={scrollContentStyles}>
          {scrollImages.map((image, index) => (
            <Box 
              key={index} 
              sx={scrollItemStyles}
              className="scroll-item"
            >
              <img 
                src={image} 
                alt={`Featured ${index + 1}`}
                style={scrollImageStyles}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default CategoryList;