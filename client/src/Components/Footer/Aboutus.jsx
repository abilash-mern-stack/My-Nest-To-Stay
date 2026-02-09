import React from "react";
import {
  Container,
  Grid,
  Typography,
  Paper,
  Box,
  Card,
  CardContent,
} from "@mui/material";
import Footer from "./Footer";
import Navbar from "../Navbar/Navbar";

const AboutUs = () => {
  return (
    <>
      <Navbar />
      <Container maxWidth="lg" style={{ marginTop: "80px", marginBottom: "80px" }}>
        {/* Header Section */}
        <Box textAlign="center" mb={4}>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', color: '#F72366' }}>
            About My Nest To Stay
          </Typography>
          <Typography variant="h6" sx={{ color: '#666', maxWidth: '800px', margin: '0 auto' }}>
            Your trusted platform for finding the perfect home - whether you're looking to rent, buy, or sell properties
          </Typography>
        </Box>

        <Paper elevation={3} sx={{ padding: "30px", backgroundColor: "#f8f9fa", borderRadius: '12px' }}>
          {/* Main About Content */}
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#F72366', mb: 3 }}>
            Who We Are
          </Typography>
          <Typography paragraph sx={{ color: '#555', fontSize: '1.1rem', lineHeight: '1.6' }}>
            My Nest To Stay is a comprehensive real estate platform dedicated to making your property journey 
            seamless and successful. We specialize in connecting property seekers with their dream homes and 
            helping sellers reach the right audience. Our platform offers a wide range of properties including 
            apartments, houses, villas, and commercial spaces for both rental and purchase.
          </Typography>

          <Typography paragraph sx={{ color: '#555', fontSize: '1.1rem', lineHeight: '1.6' }}>
            With years of experience in the real estate industry, we understand that finding the perfect nest 
            is more than just a transaction - it's about finding a place where memories are made and lives are built.
          </Typography>

          {/* Services Section */}
          <Grid container spacing={3} sx={{ mt: 2, mb: 4 }}>
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%', backgroundColor: '#fff5f8', border: '1px solid #ffebf0' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#F72366', mb: 2 }}>
                    For Property Seekers
                  </Typography>
                  <Typography sx={{ color: '#555' }}>
                    • Find rental properties with detailed filters<br />
                    • Browse properties for sale with transparent pricing<br />
                    • Virtual tours and high-quality images<br />
                    • Neighborhood insights and area guides<br />
                    • Direct communication with property owners
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%', backgroundColor: '#fff5f8', border: '1px solid #ffebf0' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#F72366', mb: 2 }}>
                    For Property Owners
                  </Typography>
                  <Typography sx={{ color: '#555' }}>
                    • List properties for rent or sale<br />
                    • Reach genuine, verified buyers and tenants<br />
                    • Professional photography services<br />
                    • Market insights and pricing guidance<br />
                    • Manage multiple properties easily
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Mission Section */}
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#F72366', marginTop: '40px' }}>
            Our Mission
          </Typography>
          <Typography paragraph sx={{ color: '#555', fontSize: '1.1rem' }}>
            To simplify the property search and transaction process by providing a transparent, user-friendly platform 
            that connects people with their ideal living spaces while ensuring trust, reliability, and exceptional 
            service throughout their real estate journey.
          </Typography>

          {/* Vision Section */}
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#F72366', marginTop: '30px' }}>
            Our Vision
          </Typography>
          <Typography paragraph sx={{ color: '#555', fontSize: '1.1rem' }}>
            To become the most trusted and comprehensive real estate platform, revolutionizing how people find, 
            rent, and buy properties while building lasting relationships with our customers through innovation 
            and unwavering commitment to quality service.
          </Typography>

          {/* Why Choose Us Section */}
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#F72366', marginTop: '30px' }}>
            Why Choose My Nest To Stay?
          </Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h6" sx={{ color: '#F72366', fontWeight: 'bold' }}>Verified Listings</Typography>
                <Typography sx={{ color: '#555' }}>Every property is verified for authenticity</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h6" sx={{ color: '#F72366', fontWeight: 'bold' }}>Wide Selection</Typography>
                <Typography sx={{ color: '#555' }}>Thousands of properties across various budgets</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h6" sx={{ color: '#F72366', fontWeight: 'bold' }}>Expert Support</Typography>
                <Typography sx={{ color: '#555' }}>Dedicated team to assist you 24/7</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h6" sx={{ color: '#F72366', fontWeight: 'bold' }}>Secure Transactions</Typography>
                <Typography sx={{ color: '#555' }}>Safe and secure payment processing</Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
      <Footer />
    </>
  );
};

export default AboutUs;