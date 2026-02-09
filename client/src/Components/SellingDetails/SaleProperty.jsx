import React, { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Typography,
  List,
  ListItem,
   ListItemText,
  Divider,
  Collapse,
  Box,
  Button,
  CircularProgress,
} from "@mui/material";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { useNavigate } from "react-router-dom";
import config from "../../config";

import PostHouse from "./House/PostHouse";
import LandForm from "./land/land";
import PGHostel from "./PGHostel/PgHostel";
import CivilEngineer from "./CivilEnginee/CivilEngineer";
import HotelPostForm from "./Hotels/HotelPost";

const categories = [
  {
    name: "House",
    subcategories: ["For Rent/Lease/Sale: Houses"],
  },
  // add other categories here when needed
];

const SaleHouse = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [openCategories, setOpenCategories] = useState({});
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);

  const [loading, setLoading] = useState(true);
  const [activePayment, setActivePayment] = useState(null); // stores payment object if any
  const navigate = useNavigate();

  // Helper: check whether a plan is paid and not expired
  const isPaidPlanValid = (payment) => {
    if (!payment || !payment.plan || !payment.payment_time) return false;

    // Only treat Prime / Prime Plus / Elite as paid plans
    const paidPlans = ["Prime", "Prime Plus", "Elite"];
    if (!paidPlans.includes(payment.plan)) return false;

    const purchaseDate = new Date(payment.payment_time);
    let durationDays = 30;
    if (payment.plan === "Prime") durationDays = 30;
    if (payment.plan === "Prime Plus") durationDays = 60;
    if (payment.plan === "Elite") durationDays = 90;

    const expiryDate = new Date(purchaseDate);
    expiryDate.setDate(expiryDate.getDate() + durationDays);

    const now = new Date();
    return now <= expiryDate;
  };

  useEffect(() => {
    let mounted = true;

    const fetchActivePayment = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          // no token => not logged in, no plan
          if (mounted) setActivePayment(null);
          return;
        }

        const profileRes = await fetch(`${config.apiURL}/api/getprofile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!profileRes.ok) {
          console.error("Failed to fetch profile:", profileRes.statusText);
          if (mounted) setActivePayment(null);
          return;
        }

        const userData = await profileRes.json();
        if (!userData || !userData._id) {
          if (mounted) setActivePayment(null);
          return;
        }

        const paymentsRes = await fetch(
          `${config.apiURL}/razorpay/getpayment/${userData._id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (!paymentsRes.ok) {
          console.error("Failed to fetch payments:", paymentsRes.statusText);
          if (mounted) setActivePayment(null);
          return;
        }

        const paymentsData = await paymentsRes.json();
        if (paymentsData && paymentsData.success && paymentsData.payments?.length > 0) {
          // payments array - choose first (most recent) or filter for valid ones:
          // prefer the most recent payment that is valid (not expired)
          const payments = paymentsData.payments.slice().sort((a, b) => {
            // sort by payment_time desc (most recent first)
            return new Date(b.payment_time) - new Date(a.payment_time);
          });

          // find the first paid+valid payment
          const validPayment = payments.find((p) => isPaidPlanValid(p));

          if (mounted) setActivePayment(validPayment || null);
        } else {
          if (mounted) setActivePayment(null);
        }
      } catch (err) {
        console.error("Error fetching payment/profile:", err);
        if (mounted) setActivePayment(null);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchActivePayment();

    return () => {
      mounted = false;
    };
  }, []);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setOpenCategories((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  const handleSubcategoryClick = (subcategory) => {
    setSelectedSubcategory(subcategory);
  };

  // Loading placeholder
  if (loading) {
    return (
      <>
        <Navbar />
        <Container sx={{ mt: 10, mb: 10, textAlign: "center" }}>
          <CircularProgress />
          <Typography variant="body1" sx={{ mt: 2 }}>
            Checking subscription...
          </Typography>
        </Container>
        <Footer />
      </>
    );
  }

  // If no valid paid plan -> show restricted message and link to pricing
  const allowed = Boolean(activePayment && isPaidPlanValid(activePayment));

// If no valid paid plan -> show a polite message
if (!allowed) {
  return (
    <>
      <Navbar />
      <Container sx={{ mt: 10, mb: 10 }}>
        <Grid container justifyContent="center">
          <Grid item xs={12} md={8}>
            <Box
              sx={{
                textAlign: "center",
                p: 6,
                borderRadius: 2,
                boxShadow: 3,
                backgroundColor: "#fff",
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: "#2c3e50" }}
              >
                😊 Welcome!  
              </Typography>

              <Typography
                variant="body1"
                sx={{ mt: 2, color: "#555" }}
              >
                Posting properties is available for our subscribed members.  
                To continue, please upgrade to one of our <b>Prime, Prime Plus, or Elite plans</b>.  
              </Typography>

              <Typography
                variant="body2"
                sx={{ mt: 2, color: "#7f8c8d" }}
              >
                Don’t worry — it’s quick and easy, and you’ll unlock all features immediately.  
              </Typography>

              <Box
                sx={{
                  mt: 4,
                  display: "flex",
                  gap: 2,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <Button
                  variant="contained"
                  onClick={() => navigate("/pricetable")}
                  sx={{ textTransform: "none", fontWeight: 600 }}
                >
                  🌟 View Plans
                </Button>

                <Button
                  variant="outlined"
                  onClick={() => navigate("/")}
                  sx={{ textTransform: "none", fontWeight: 600 }}
                >
                  Back to Home
                </Button>
              </Box>

              <Box sx={{ mt: 4, textAlign: "left" }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 600, mb: 1, color: "#34495e" }}
                >
                  Why do I see this message?
                </Typography>
                <Typography variant="body2" sx={{ color: "#616161" }}>
                  Our posting features are reserved for subscribed members to
                  ensure quality listings and trusted services.  
                  If you’ve just purchased a plan, please refresh the page after a minute.  
                  We truly appreciate your support! 💙
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
      <Footer />
    </>
  );
}

  // Allowed: show full UI with sidebar and posting components
  return (
    <>
      <Navbar />
      <Container style={{ marginTop: "80px", marginBottom: "120px" }}>
        <Grid container spacing={2}>
          {/* Sidebar */}
          <Grid item xs={12} md={3}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", marginBottom: "10px", color: "#34495e" }}
            >
              Categories
            </Typography>
            <List
              sx={{
                backgroundColor: "#ed155d",
                padding: "8px",
                borderRadius: "8px",
                boxShadow: 3,
              }}
            >
              {categories.map((category, index) => (
                <React.Fragment key={index}>
                  <ListItem
                    button
                    onClick={() => handleCategoryClick(category.name)}
                    sx={{
                      backgroundColor: selectedCategory === category.name ? "#d81b60" : "transparent",
                      "&:hover": {
                        backgroundColor: "#c2185b",
                        color: "white",
                      },
                      borderRadius: "8px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px",
                      color: selectedCategory === category.name ? "#fff" : "#fff",
                      transition: "background-color 0.3s, color 0.3s",
                    }}
                  >
                    <ListItemText
                      primary={category.name}
                      primaryTypographyProps={{
                        fontWeight: selectedCategory === category.name ? "bold" : "normal",
                        color: "#fff",
                      }}
                    />
                    {openCategories[category.name] ? <ExpandLessIcon sx={{ color: "#fff" }} /> : <ExpandMoreIcon sx={{ color: "#fff" }} />}
                  </ListItem>

                  <Collapse in={openCategories[category.name]} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding sx={{ backgroundColor: "#fff", borderRadius: "6px", mt: 1 }}>
                      {category.subcategories.map((subcategory, subIndex) => (
                        <ListItem
                          button
                          key={subIndex}
                          onClick={() => handleSubcategoryClick(subcategory)}
                          sx={{
                            padding: "8px 20px",
                            "&:hover": {
                              backgroundColor: "#f1f1f1",
                            },
                          }}
                        >
                          <ListItemText primary={subcategory} />
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>

                  {index < categories.length - 1 && <Divider sx={{ my: 1 }} />}
                </React.Fragment>
              ))}
            </List>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={9}>
            <Box
              sx={{
                backgroundColor: "#ecf0f1",
                padding: "10px",
                borderRadius: "8px",
                boxShadow: 3,
                minHeight: "500px",
              }}
            >
              <Typography
                variant="h5"
                gutterBottom
                sx={{
                  fontWeight: "bold",
                  color: "#34495e",
                  textAlign: "center",
                }}
              >
                {selectedCategory ? `${selectedCategory} Subcategories` : "Select a Category"}
              </Typography>

              {/* Render component depending on subcategory selection */}
              {selectedSubcategory ? (
                <Box sx={{ maxHeight: "calc(100vh - 160px)", overflowY: "auto", mt: 1 }}>
                  {selectedSubcategory === "For Rent/Lease/Sale: Houses" && <PostHouse />}
                  {selectedSubcategory === "For Rent/Lease/Sale: Lands" && <LandForm />}
                  {selectedSubcategory === "PG Hostels / Guest Houses" && <PGHostel />}
                  {selectedSubcategory === "Hotels for Rent" && <HotelPostForm />}
                  {selectedSubcategory === "Civil / Architectural Engineer" && <CivilEngineer />}
                </Box>
              ) : selectedCategory ? (
                <Box>
                  <List>
                    {categories
                      .find((cat) => cat.name === selectedCategory)
                      ?.subcategories.map((sub, idx) => (
                        <ListItem key={idx} button onClick={() => handleSubcategoryClick(sub)}>
                          <ListItemText primary={sub} />
                        </ListItem>
                      ))}
                  </List>
                </Box>
              ) : (
                <Typography variant="body1" sx={{ textAlign: "center", color: "#7f8c8d" }}>
                  Please select a category from the sidebar.
                </Typography>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
      <Footer />
    </>
  );
};

export default SaleHouse;