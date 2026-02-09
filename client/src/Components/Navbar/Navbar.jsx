import React, { useState, useEffect, forwardRef } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Button,
  Avatar,
  Menu,
  MenuItem,
  Snackbar,
  Alert as MuiAlert,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import config from "../../config";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const Alert = forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profileImage, setProfileImage] = useState("");
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  const navigate = useNavigate();
  const theme = useTheme();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // One-time animation on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasAnimated(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  // Token check on mount
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const storedExpiryTime = localStorage.getItem("expiryTime");
    const now = new Date().getTime();

    if (token && storedExpiryTime) {
      if (now > Number(storedExpiryTime)) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("userId");
        localStorage.removeItem("expiryTime");
        setIsLoggedIn(false);
      } else {
        setIsLoggedIn(true);
        fetchUserProfile(token);
      }
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const fetchUserProfile = async (token) => {
    try {
      const response = await fetch(`${config.apiURL}/api/getprofile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setProfileImage(
          data?.profileImage ? `${config.apiURL}/${data.profileImage}` : ""
        );
      }
    } catch (e) {
      // silent fail
    }
  };

  // Navigation handlers
  const handleHouse = () => navigate("/houseall");

  const requireLoginThen = (path) => {
    if (isLoggedIn) {
      navigate(path);
    } else {
      setSnackbarMessage("Please log in to access this feature.");
      setSnackbarOpen(true);
      setTimeout(() => navigate("/login"), 1200);
    }
  };

  const handlePost = () => requireLoginThen("/posthouse");
  const handlePrice = () => requireLoginThen("/pricetable");

  // Profile menu handlers
  const handleProfileClick = (e) => setProfileAnchorEl(e.currentTarget);
  const handleProfileClose = () => setProfileAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userId");
    localStorage.removeItem("expiryTime");
    setIsLoggedIn(false);
    handleProfileClose();
    navigate("/login");
  };

  // Snackbar close handler
  const handleSnackbarClose = (_, reason) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={scrolled ? 4 : 2}
        sx={{
          background: "linear-gradient(90deg, #ffffff 0%, #00a7f527 50%, #00a7f527 100%)",
          backdropFilter: scrolled ? "blur(20px)" : "blur(10px)",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "blur(10px)",
          height: { xs: 60, md: 70 },
          justifyContent: "center",
          boxShadow: scrolled 
            ? "0 8px 32px rgba(0,0,0,0.12)" 
            : "0 4px 20px rgba(0,0,0,0.1)",
          zIndex: (theme) => theme.zIndex.drawer + 1,
          transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          transform: scrolled ? "translateY(0)" : "translateY(0)",
          "&::before": {
            content: '""',
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: "linear-gradient(90deg, transparent, #FB741F, #ed155d, #FB741F, transparent)",
            backgroundSize: "200% 100%",
            animation: hasAnimated ? "none" : "shimmer 2s ease-in-out",
          }
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: 60, md: 70 },
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: { xs: 2, sm: 3, md: 4 },
          }}
        >
          {/* Left: Logo/Brand */}
{/* Left: Logo/Brand */}
<Box
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    cursor: "pointer",
    gap: { xs: 1, sm: 1.5 },
    flexShrink: 0,
    animation: hasAnimated ? "none" : "fadeInLeft 0.8s ease-out",
    "@keyframes fadeInLeft": {
      "0%": { opacity: 0, transform: "translateX(-30px)" },
      "100%": { opacity: 1, transform: "translateX(0)" },
    },
  }}
  onClick={() => navigate("/")}
>
  {/* Logo Image */}
  <Box
    component="img"
    src="/media/logonest.png"
    alt="Logo"
    sx={{
      height: { xs: 35, sm: 45, md: 55 },
      width: "auto",
      maxWidth: { xs: 40, sm: 50, md: 60 },
      backgroundColor: "transparent",
      transition: "all 0.3s ease",
      "&:hover": { transform: "scale(1.05)" },
    }}
  />

  {/* Brand Text - Stacked Version */}
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      lineHeight: 1.1,
    }}
  >
    <Typography
    //   variant="h6"
    //   sx={{
    //     fontFamily: "'Times New Roman', 'serif','Lobster Two'",
    //     fontWeight: "bold",
    //     fontSize: { xs: "0.9rem", sm: "1.2rem", md: "1.5rem" },
    //     color: "#251A64",
    //     whiteSpace: "nowrap",
    //     userSelect: "none",
    //     transition: "transform 0.3s ease",
    //     // marginBottom: "-6px",
    //   }}
    >

<Box
  component="img"
  src="/media/brand_name.png"
  alt="Logo"
  sx={{
    height: { xs: 35, sm: 50, md: 70 },
    width: "auto",
    maxWidth: { xs: 40, sm: 95, md: 120 },
    backgroundColor: "transparent",
    transition: "all 0.3s ease",
    "&:hover": { transform: "scale(1.05)" },
    // Add padding to ensure top is visible
    paddingTop: "5px",
    // Or use object-fit if it's an image cropping issue
    objectFit: "contain",
  }}
/>
   
    </Typography>
    <Typography
    //   variant="h6"
    //   sx={{
    //     fontFamily: "'Times New Roman', serif, 'Georgia Italic'",
    //     fontWeight: "bold",
    //     fontSize: { xs: "0.9rem", sm: "1.2rem", md: "1.5rem" },
    //     color: "#F7A26A",
    //     whiteSpace: "nowrap",
    //     userSelect: "none",
    //     transition: "transform 0.3s ease",
    //     // marginTop: "-6px",
    //   }}
    >
    
    </Typography>
  </Box>
</Box>

          {/* Right: User Actions */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, sm: 2 },
              animation: hasAnimated ? "none" : "fadeInRight 0.8s ease-out",
              "@keyframes fadeInRight": {
                "0%": { opacity: 0, transform: "translateX(30px)" },
                "100%": { opacity: 1, transform: "translateX(0)" },
              }
            }}
          >
            {/* Premium + Post Properties Buttons - REDUCED SIZE */}
            <Button
              variant="contained"
              color="inherit"
              onClick={handlePrice}
              sx={{
                color: "black",
                bgcolor: "white",
                textTransform: "none",
                px: { xs: 1.5, sm: 2 },
                py: { xs: 0.6, sm: 0.8 },
                borderRadius: 2,
                fontWeight: "600",
                fontSize: { xs: "0.5rem", sm: "0.55rem", md: "0.65rem" },
                minWidth: { xs: "auto", sm: "100px" },
                "&:hover": {
                  bgcolor: "black",
                  color: "white",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                },
                transition: "all 0.3s ease",
                whiteSpace: "nowrap",
              }}
            >
              Premium
            </Button>

            <Button
              variant="contained"
              color="inherit"
              onClick={handlePost}
              sx={{
                color: "black",
                bgcolor: "white",
                textTransform: "none",
                px: { xs: 1.5, sm: 2 },
                py: { xs: 0.6, sm: 0.8 },
                borderRadius: 2,
                fontWeight: "600",
                fontSize: { xs: "0.5rem", sm: "0.55rem", md: "0.65rem" },
                minWidth: { xs: "auto", sm: "120px" },
                "&:hover": {
                  bgcolor: "black",
                  color: "white",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                },
                transition: "all 0.3s ease",
                whiteSpace: "nowrap",
              }}
            >
              Post Properties
            </Button>

            {isLoggedIn ? (
              <>
                {/* User Profile with Avatar */}
                <IconButton
                  onClick={handleProfileClick}
                  sx={{
                    p: 0,
                    width: { xs: 44, sm: 48 },
                    height: { xs: 44, sm: 48 },
                    minWidth: 0,
                    borderRadius: "50%",
                    border: "2px solid white",
                    bgcolor: "white",
                    "&:hover": {
                      bgcolor: "black",
                      borderColor: "black",
                      transform: "scale(1.05)",
                    },
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    transition: "all 0.3s ease",
                  }}
                >
                  <Avatar
                    src={profileImage || "/media/profile.webp"}
                    alt="Profile"
                    sx={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                    }}
                  />
                </IconButton>
                <Menu
                  anchorEl={profileAnchorEl}
                  open={Boolean(profileAnchorEl)}
                  onClose={handleProfileClose}
                  transformOrigin={{ horizontal: "right", vertical: "top" }}
                  anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                  PaperProps={{
                    sx: {
                      mt: 1.5,
                      borderRadius: 2,
                      boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                      "& .MuiMenuItem-root": {
                        px: 2,
                        py: 1.5,
                        fontSize: "0.95rem",
                        "&:hover": {
                          bgcolor: "rgba(255, 39, 104, 0.1)",
                        },
                      },
                    },
                  }}
                >
                  <MenuItem
                    component={RouterLink}
                    to="/profile"
                    onClick={handleProfileClose}
                  >
                    View Profile
                  </MenuItem>
                  <MenuItem
                    onClick={handleLogout}
                  >
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              /* Login Button */
              <Button
                component={RouterLink}
                to="/login"
                variant="outlined"
                sx={{
                  borderColor: "transparent",
                  color: "white",
                  textTransform: "none",
                  bgcolor: "rgba(255, 255, 255, 0.1)",
                  width: { xs: 48, sm: 56 },
                  height: { xs: 48, sm: 56 },
                  minWidth: 0,
                  borderRadius: "50%",
                  fontWeight: "medium",
                  fontSize: { xs: "1rem", sm: "1.1rem" },
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                  backdropFilter: "blur(8px)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <AccountCircleIcon
                  sx={{
                    fontSize: { xs: "1.5rem", sm: "1.8rem" },
                    filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))"
                  }}
                />
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Top Snackbar with Alert */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{
          mt: { xs: 8, md: 9 },
        }}
      >
        <Alert onClose={handleSnackbarClose} severity="error" sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* Spacer to offset fixed AppBar */}
      <Box sx={{ height: { xs: 60, md: 70 } }} />

      {/* Add global keyframes */}
      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </>
  );
};

export default Navbar;