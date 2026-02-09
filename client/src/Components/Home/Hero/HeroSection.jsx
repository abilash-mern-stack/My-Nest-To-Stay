import React, { useState, useContext, useRef, useEffect } from "react";
import {
  Box,
  Typography,
  Stack,
  Button,
  Grid,
  InputAdornment,
  TextField,
  useMediaQuery,
  Container,
  Paper,
  Chip,
  Fade,
  Zoom,
  MenuItem,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SecurityIcon from "@mui/icons-material/Security";
import StarIcon from "@mui/icons-material/Star";
import VerifiedIcon from "@mui/icons-material/Verified";
import DiamondIcon from "@mui/icons-material/Diamond";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import { useNavigate } from "react-router-dom";
import Addsslide from "./Addsslide";
import Searchresult from "./Searchresult/searchresult";
import { SearchContext } from "./context/searchcontext";
import config from '../../../config'; // ADD THIS IMPORT
import axios from 'axios'; // ADD THIS IMPORT

// Import your background images from assets folder
import backgroundPattern1 from "../../../assets/housebanner1.jpg";
import backgroundPattern2 from "../../../assets/housebanner2.jpg";
import backgroundPattern3 from "../../../assets/housebanner3.jpg";
import backgroundPattern4 from "../../../assets/housebanner4.jpg";
import backgroundPattern5 from "../../../assets/housebanner5.jpg";

// Sophisticated gradient backgrounds - REMOVED LAVENDER COLOR
const gradientBackgrounds = [
  "linear-gradient(135deg, #2c3e50 0%, #3498db 100%)",
  "linear-gradient(135deg, #434343 0%, #000000 100%)", // CHANGED: Replaced lavender with dark gray
  "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
  "linear-gradient(135deg, #2c3e50 0%, #4ca1af 100%)",
  "linear-gradient(135deg, #1a2a3a 0%, #2d5f7a 100%)", // ADDED: New blue gradient
];

// Premium Feature Cards Component
const FeatureCard = React.memo(({ icon, title, description, delay }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <Fade in={isVisible} timeout={800}>
      <Paper
        sx={{
          p: { xs: 2, sm: 3 },
          textAlign: "center",
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          borderRadius: 3,
          boxShadow: "0 8px 25px rgba(0, 0, 0, 0.12)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          transition: "all 0.3s ease",
          minHeight: { xs: 120, sm: 140 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: "linear-gradient(90deg, #2c3e50, #3498db)",
          },
          "&:hover": {
            transform: { xs: "translateY(-5px)", sm: "translateY(-12px) scale(1.02)" },
            boxShadow: "0 15px 40px rgba(0, 0, 0, 0.2)",
          },
        }}
      >
        <Box
          sx={{
            color: "#2c3e50",
            mb: { xs: 1.5, sm: 2 },
            display: "flex",
            justifyContent: "center",
            "& svg": {
              fontSize: { xs: 28, sm: 32 },
              filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
            },
          }}
        >
          {icon}
        </Box>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            color: "#2c3e50",
            fontSize: { xs: "0.85rem", sm: "0.9rem" },
            mb: 1,
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#5d6d7e",
            lineHeight: 1.4,
            fontSize: { xs: "0.75rem", sm: "0.8rem" },
          }}
        >
          {description}
        </Typography>
      </Paper>
    </Fade>
  );
});

// Elegant Background with Enhanced Parallax
const ElegantBackground = React.memo(({ currentBgIndex, images }) => {
  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: gradientBackgrounds[currentBgIndex],
          opacity: 0.92,
          zIndex: 1,
        }}
      />
      
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "130%",
          backgroundImage: `url(${images[currentBgIndex]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          transform: "translateY(-15%) scale(1.1)",
          opacity: 0.3,
          transition: "all 2s ease-in-out",
          filter: "brightness(0.8) contrast(1.1)",
        }}
      />
      
      <Box
        sx={{
          position: "absolute",
          top: "15%",
          left: "8%",
          width: { xs: 80, sm: 120 },
          height: { xs: 80, sm: 120 },
          borderRadius: "50%",
          background: "linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
          animation: "float 8s ease-in-out infinite",
          filter: "blur(1px)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "25%",
          right: "12%",
          width: { xs: 120, sm: 180 },
          height: { xs: 120, sm: 180 },
          borderRadius: "50%",
          background: "linear-gradient(45deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
          animation: "float 10s ease-in-out infinite 3s",
          filter: "blur(2px)",
        }}
      />
      
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          right: "10%",
          width: { xs: 40, sm: 60 },
          height: { xs: 40, sm: 60 },
          border: "2px solid rgba(255,255,255,0.1)",
          transform: "rotate(45deg)",
          animation: "rotate 20s linear infinite",
        }}
      />
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(180deg); }
        }
        @keyframes rotate {
          0% { transform: rotate(45deg); }
          100% { transform: rotate(405deg); }
        }
      `}</style>
    </Box>
  );
});

// Premium Input Field Component
const PremiumInputField = React.memo(({ label, value, onChange, placeholder, isDownSm, icon }) => (
  <TextField
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    variant="outlined"
    fullWidth
    size={isDownSm ? "small" : "medium"}
    sx={{
      backgroundColor: "rgba(255, 255, 255, 0.98)",
      borderRadius: 2,
      backdropFilter: "blur(20px)",
      '& .MuiOutlinedInput-root': {
        borderRadius: 2,
        minHeight: { xs: "48px", sm: "48px" },
        '& fieldset': {
          border: '1px solid rgba(0, 0, 0, 0.23) !important',
        },
        '&:hover fieldset': {
          border: '1px solid #3498db !important',
        },
        '&.Mui-focused fieldset': {
          border: '1px solid #2c3e50 !important',
        },
        '& input': {
          padding: { xs: '14.5px 14px', sm: '12.5px 14px' },
          height: { xs: "20px", sm: "20px" },
          fontSize: { xs: "15px", sm: "0.95rem" },
        }
      },
    }}
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <Box sx={{ color: "#2c3e50", opacity: 0.8 }}>
            {icon}
          </Box>
        </InputAdornment>
      ),
    }}
  />
));

// Premium Select Field Component
const PremiumSelectField = React.memo(({ value, onChange, options, isDownSm, icon }) => (
  <TextField
    select
    value={value}
    onChange={onChange}
    variant="outlined"
    fullWidth
    size={isDownSm ? "small" : "medium"}
    sx={{
      backgroundColor: "rgba(255, 255, 255, 0.98)",
      borderRadius: 2,
      backdropFilter: "blur(20px)",
      '& .MuiOutlinedInput-root': {
        borderRadius: 2,
        minHeight: { xs: "48px", sm: "48px" },
        '& fieldset': {
          border: '1px solid rgba(0, 0, 0, 0.23) !important',
        },
        '&:hover fieldset': {
          border: '1px solid #3498db !important',
        },
        '&.Mui-focused fieldset': {
          border: '1px solid #2c3e50 !important',
        },
      },
      '& .MuiSelect-select': {
        padding: { xs: '14.5px 14px', sm: '12.5px 14px' },
        display: 'flex',
        alignItems: 'center',
        fontSize: { xs: "15px", sm: "0.95rem" },
      }
    }}
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <Box sx={{ color: "#2c3e50", opacity: 0.8 }}>
            {icon}
          </Box>
        </InputAdornment>
      ),
    }}
    SelectProps={{
      MenuProps: {
        PaperProps: {
          sx: {
            backgroundColor: "rgba(255, 255, 255, 0.98)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
            borderRadius: 2,
            mt: 1,
            maxHeight: 300,
            '& .MuiMenuItem-root': {
              fontSize: { xs: "0.9rem", sm: "0.95rem" },
              py: 1.5,
              '&:hover': {
                backgroundColor: "rgba(52, 152, 219, 0.1)",
              },
              '&.Mui-selected': {
                backgroundColor: "rgba(52, 152, 219, 0.15)",
                '&:hover': {
                  backgroundColor: "rgba(52, 152, 219, 0.2)",
                },
              },
            },
          },
        },
      },
    }}
  >
    {options.map((option) => (
      <MenuItem key={option.value} value={option.value}>
        {option.label}
      </MenuItem>
    ))}
  </TextField>
));

function HeroSection() {
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Sale"); // CHANGED TO "Sale"
  const [propertyType, setPropertyType] = useState("");
  const [propertyTypes, setPropertyTypes] = useState([]); // DYNAMIC PROPERTY TYPES
  const [searchResults, setSearchResults] = useState({});
  const [showSearchResult, setShowSearchResult] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  const { updateSearchValues } = useContext(SearchContext);
  const searchResultRef = useRef(null);

  const navigate = useNavigate();
  const theme = useTheme();
  const isDownSm = useMediaQuery(theme.breakpoints.down("sm"));
  const isDownMd = useMediaQuery(theme.breakpoints.down("md"));

  // Array of background images
  const backgroundImages = React.useMemo(() => [
    backgroundPattern1,
    backgroundPattern2,
    backgroundPattern3,
    backgroundPattern4,
    backgroundPattern5
  ], []);

  // FETCH PROPERTY TYPES FROM DATABASE
  useEffect(() => {
    const fetchPropertyTypes = async () => {
      try {
        const response = await axios.get(`${config.apiURL}/houseRoute/houses`);
        const properties = response.data;
        
        // Extract unique types from database
        const uniqueTypes = [...new Set(properties.map(item => item.type).filter(Boolean))];
        
        // Format for dropdown with "All Properties" option
        const formattedTypes = [
          { value: "", label: "All Properties" },
          ...uniqueTypes.map(type => ({ value: type, label: type }))
        ];
        
        setPropertyTypes(formattedTypes);
      } catch (error) {
        console.error('Error fetching property types:', error);
        // Fallback to default option if fetch fails
        setPropertyTypes([{ value: "", label: "All Properties" }]);
      }
    };
    
    fetchPropertyTypes();
  }, []);

  // Background rotation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 7000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  const handleSearch = () => {
    const trimmedSearchLocation = searchLocation.trim();

    if (trimmedSearchLocation || selectedCategory || propertyType) {
      const results = {
        searchLocation: trimmedSearchLocation,
        selectedCategory,
        propertyType,
      };
      setSearchResults(results);
      setShowSearchResult(true);
      updateSearchValues(results);
      if (searchResultRef.current) {
        searchResultRef.current.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      alert("Please enter at least one search criteria");
    }
  };

  return (
    <>
      <Box
        component="section"
        sx={{
          width: "100%",
          minHeight: { xs: "auto", md: "90vh" },
          pt: { xs: 1, md: 4 },
          pb: { xs: 3, md: 8 },
          px: { xs: 0.5, sm: 1, md: 2 },
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #2c3e50 0%, #3498db 100%)",
        }}
      >
        <ElegantBackground currentBgIndex={currentBgIndex} images={backgroundImages} />

        <Container 
          maxWidth="lg" 
          sx={{ 
            px: { xs: 1.5, sm: 2 },
            mt: { xs: 0, md: 0 },
            position: "relative",
            zIndex: 1,
          }}
        >
          <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} alignItems="center">
            {/* Left Column - Premium Text Content */}
            <Grid item xs={12} md={6}>
              <Zoom in={true} timeout={1200}>
                <Stack spacing={{ xs: 2, sm: 3 }}>
                  <Typography
                    variant="h1"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: "2.25rem", sm: "3rem", md: "4.25rem" },
                      color: "white",
                      lineHeight: 1.1,
                      letterSpacing: "-0.02em",
                      textShadow: "2px 2px 15px rgba(0,0,0,0.4)",
                      mb: { xs: 0.5, sm: 1 },
                    }}
                  >
                    Discover
                    <Box 
                      component="span" 
                      sx={{ 
                        color: "#ecf0f1",
                        display: "block",
                        background: "linear-gradient(45deg, #ecf0f1, #bdc3c7)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        textShadow: "none",
                        fontSize: { xs: "2rem", sm: "3.5rem", md: "4rem" },
                      }}
                    >
                      Exceptional Living
                    </Box>
                    <Box 
                      component="span"
                      sx={{
                        background: "linear-gradient(45deg, #3498db, #2ecc71)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        display: "block",
                        fontSize: { xs: "2.25rem", sm: "3rem", md: "4.25rem" },
                      }}
                    >
                      Spaces
                    </Box>
                  </Typography>

                  <Typography
                    variant="h6"
                    sx={{
                      color: "rgba(255, 255, 255, 0.95)",
                      fontWeight: 400,
                      fontSize: { xs: "1rem", sm: "1.1rem", md: "1.3rem" },
                      maxWidth: 520,
                      lineHeight: 1.5,
                      textShadow: "1px 1px 10px rgba(0,0,0,0.3)",
                      mb: { xs: 1, sm: 2 },
                    }}
                  >
                    Curated selection of premium properties designed for those who appreciate exceptional quality and sophisticated living experiences.
                  </Typography>

                  <Box sx={{ display: "flex", gap: { xs: 2, sm: 4 }, mb: { xs: 2, sm: 3 }, flexWrap: 'wrap' }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                      <VerifiedIcon sx={{ color: "#2ecc71", fontSize: { xs: 20, sm: 28 } }} />
                      <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.9)", fontWeight: 600, fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>
                        Verified
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                      <DiamondIcon sx={{ color: "#3498db", fontSize: { xs: 20, sm: 28 } }} />
                      <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.9)", fontWeight: 600, fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>
                        Premium
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                      <SecurityIcon sx={{ color: "#f39c12", fontSize: { xs: 20, sm: 28 } }} />
                      <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.9)", fontWeight: 600, fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>
                        Secure
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Zoom>
            </Grid>

            {/* Right Column - Premium Search Card */}
            <Grid item xs={12} md={6}>
              <Fade in={true} timeout={1800}>
                <Paper
                  elevation={16}
                  sx={{
                    p: { xs: 2.5, sm: 4, md: 5 },
                    borderRadius: 3,
                    backgroundColor: "rgba(255, 255, 255, 0.98)",
                    backdropFilter: "blur(30px)",
                    border: "1px solid rgba(255, 255, 255, 0.4)",
                    boxShadow: "0 15px 50px rgba(0, 0, 0, 0.25)",
                    position: "relative",
                    overflow: "hidden",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 4,
                      background: "linear-gradient(90deg, #2c3e50, #3498db, #2ecc71)",
                    },
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: "#2c3e50",
                      textAlign: "center",
                      mb: 1,
                      fontSize: { xs: "1.35rem", sm: "1.5rem", md: "1.75rem" },
                    }}
                  >
                    Find Your Perfect Space
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#5d6d7e",
                      textAlign: "center",
                      mb: { xs: 3, sm: 4 },
                      fontSize: { xs: "0.85rem", sm: "0.9rem", md: "1rem" },
                    }}
                  >
                    Begin your journey to exceptional living
                  </Typography>

                  {/* Category Tabs - FIXED */}
                  <Box sx={{ mb: { xs: 3, sm: 4 } }}>
                    <Box sx={{ 
                      display: "flex", 
                      backgroundColor: "rgba(44, 62, 80, 0.08)",
                      borderRadius: 2,
                      p: 0.5,
                      position: "relative"
                    }}>
                      <Button
                        fullWidth
                        variant={selectedCategory === "Sale" ? "contained" : "text"}
                        onClick={() => setSelectedCategory("Sale")}
                        sx={{
                          borderRadius: 1.5,
                          fontWeight: 700,
                          textTransform: "none",
                          fontSize: { xs: "0.85rem", sm: "0.95rem" },
                          backgroundColor: selectedCategory === "Sale" ? "#2c3e50" : "transparent",
                          color: selectedCategory === "Sale" ? "#fff" : "#2c3e50",
                          boxShadow: selectedCategory === "Sale" ? "0 4px 12px rgba(44, 62, 80, 0.3)" : "none",
                          "&:hover": {
                            backgroundColor: selectedCategory === "Sale" ? "#1a252f" : "rgba(44, 62, 80, 0.1)",
                          },
                          py: { xs: 1.75, sm: 1.5 },
                          minHeight: { xs: "48px", sm: "auto" },
                          transition: "all 0.3s ease",
                        }}
                      >
                        Purchase Property
                      </Button>
                      <Button
                        fullWidth
                        variant={selectedCategory === "Rent/Lease" ? "contained" : "text"}
                        onClick={() => setSelectedCategory("Rent/Lease")}
                        sx={{
                          borderRadius: 1.5,
                          fontWeight: 700,
                          textTransform: "none",
                          fontSize: { xs: "0.85rem", sm: "0.95rem" },
                          backgroundColor: selectedCategory === "Rent/Lease" ? "#2c3e50" : "transparent",
                          color: selectedCategory === "Rent/Lease" ? "#fff" : "#2c3e50",
                          boxShadow: selectedCategory === "Rent/Lease" ? "0 4px 12px rgba(44, 62, 80, 0.3)" : "none",
                          "&:hover": {
                            backgroundColor: selectedCategory === "Rent/Lease" ? "#1a252f" : "rgba(44, 62, 80, 0.1)",
                          },
                          py: { xs: 1.75, sm: 1.5 },
                          minHeight: { xs: "48px", sm: "auto" },
                          transition: "all 0.3s ease",
                        }}
                      >
                        Rent/Lease Property
                      </Button>
                    </Box>
                  </Box>

                  {/* Search Form */}
                  <Stack spacing={{ xs: 2.5, sm: 3 }}>
                    {/* Property Type Select - DYNAMIC */}
                    <PremiumSelectField
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      options={propertyTypes}
                      isDownSm={isDownSm}
                      icon={<HomeWorkIcon />}
                    />

                    {/* Location Input */}
                    <PremiumInputField
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      placeholder="Enter desired location, neighborhood, or area..."
                      isDownSm={isDownSm}
                      icon={<LocationOnIcon />}
                    />

                    {/* Search Button */}
                    <Button
                      variant="contained"
                      onClick={handleSearch}
                      startIcon={<SearchIcon />}
                      sx={{
                        background: "linear-gradient(45deg, #2c3e50, #3498db)",
                        color: "white",
                        borderRadius: 2,
                        py: { xs: 2.5, sm: 2 },
                        fontWeight: 700,
                        fontSize: { xs: "1rem", sm: "1.1rem" },
                        textTransform: "none",
                        boxShadow: "0 8px 20px rgba(44, 62, 80, 0.4)",
                        transition: "all 0.3s ease",
                        minHeight: { xs: "56px", sm: "48px" },
                        "&:hover": {
                          transform: { xs: "translateY(-2px)", sm: "translateY(-3px)" },
                          boxShadow: "0 12px 25px rgba(44, 62, 80, 0.5)",
                          background: "linear-gradient(45deg, #1a252f, #2980b9)",
                        },
                        '& .MuiButton-startIcon': {
                          marginRight: { xs: 1, sm: 0.5 },
                          '& svg': {
                            fontSize: { xs: 20, sm: 24 }
                          }
                        }
                      }}
                    >
                      Discover Properties
                    </Button>
                  </Stack>

                  <Box sx={{ mt: { xs: 3, sm: 4 }, pt: { xs: 2, sm: 3 }, borderTop: "1px solid rgba(0,0,0,0.1)" }}>
                    <Typography variant="caption" sx={{ color: "#7f8c8d", textAlign: "center", display: "block", fontWeight: 600, fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>
                      ✨ Curated selection of premium properties
                    </Typography>
                  </Box>
                </Paper>
              </Fade>
            </Grid>
          </Grid>

          {/* Premium Feature Cards */}
          <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }} sx={{ mt: { xs: 4, sm: 6 } }}>
            <Grid item xs={6} md={3}>
              <FeatureCard
                icon={<VerifiedIcon />}
                title="Authentic Listings"
                description="Every property undergoes rigorous verification ensuring complete authenticity and quality"
                delay={400}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <FeatureCard
                icon={<TrendingUpIcon />}
                title="Market Excellence"
                description="Access the most competitive market offerings with comprehensive value assessment"
                delay={700}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <FeatureCard
                icon={<LocationOnIcon />}
                title="Prime Destinations"
                description="Properties situated in the most desirable and well-connected neighborhoods"
                delay={1000}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <FeatureCard
                icon={<DiamondIcon />}
                title="Premium Experience"
                description="Dedicated professional guidance throughout your property acquisition journey"
                delay={1300}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Search Result Section */}
      {showSearchResult && (
        <Box
          ref={searchResultRef}
          sx={{
            width: "100%",
            px: { xs: 1, md: 2 },
            mb: { xs: 2, md: 3 },
            mt: { xs: 2, md: 3 },
            position: "relative",
            zIndex: 1,
          }}
        >
          <Container maxWidth="lg">
            <Searchresult results={searchResults} />
          </Container>
        </Box>
      )}
    </>
  );
}

export default HeroSection;