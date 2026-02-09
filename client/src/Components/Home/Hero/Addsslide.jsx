import React from 'react';
import { Box, Grid } from '@mui/material';
import AdsCarousel from './Adds'; 

const Addsslide = () => {
  return (
    <div className="AddsCarosal" style={{ width: '100%', padding: '20px', backgroundColor: "#E0E1E4", borderRadius:"15% 15% 15% 15%", display: "flex"}}>
      {/* Grid container with responsive layout */}
      <Grid 
        container 
        spacing={2} // Adds space between grid items
        justifyContent="space-between"
      >
        {/* First AdsCarousel: Always visible */}
        <Grid item xs={12} sm={6} md={3}>
          <Box sx={{ height: '245px' }}>
            <AdsCarousel />
          </Box>
        </Grid>
        {/* Second AdsCarousel: Only visible on medium and larger screens */}
        <Grid item xs={false} sm={6} md={3}>
          <Box sx={{ height: '220px' }}>
            <AdsCarousel />
          </Box>
        </Grid>

        {/* Third AdsCarousel: Only visible on medium and larger screens */}
        <Grid item xs={false} sm={6} md={3}>
          <Box sx={{ height: '220px' }}>
            <AdsCarousel />
          </Box>
        </Grid>

        {/* Fourth AdsCarousel: Only visible on medium and larger screens */}
        <Grid item xs={false} sm={6} md={3}>
          <Box sx={{ height: '220px' }}>
            <AdsCarousel />
          </Box>
        </Grid>
      </Grid>
    </div>
  );
};

export default Addsslide;
