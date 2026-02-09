// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import config from "../../../config";
// import { 
//   TextField, 
//   MenuItem, 
//   Grid, 
//   Snackbar, 
//   Alert,
//   Button,
//   Container,
//   CircularProgress,
//   Typography,
//   Box,
//   useMediaQuery,
//   useTheme
// } from "@mui/material";
// import Navbar from "../../Navbar/Navbar";
// import Footer from "../../Footer/Footer";
// import { useNavigate } from "react-router-dom";

// function PostHouse() {
//   const userId = localStorage.getItem("userId");
//   const navigate = useNavigate();
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const isTablet = useMediaQuery(theme.breakpoints.down('md'));

//   // ============ ALL STATE DECLARATIONS ============
//   const [loading, setLoading] = useState(true);
//   const [activePayment, setActivePayment] = useState(null);
//   const [allowed, setAllowed] = useState(false);
//   const [hoveredOption, setHoveredOption] = useState(null);

//   const [formData, setFormData] = useState({
//     userId,
//     type: "",
//     bedrooms: "1",
//     bathrooms: "1",
//     furnishing: "",
//     constructionStatus: "",
//     listedBy: "",
//     superBuiltupArea: "",
//     carpetArea: "",
//     maintenance: "",
//     totalFloors: "",
//     floorNo: "",
//     carParking: "0",
//     facing: "",
//     projectName: "",
//     adTitle: "",
//     description: "",
//     price: "",
//     location: "",
//     name: "",
//     phoneNumber: "",
//     purpose: "",
//   });

//   const [photos, setPhotos] = useState([]);
//   const [photoPreviews, setPhotoPreviews] = useState([]);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [snackbarOpen, setSnackbarOpen] = useState(false);
//   const [snackbarMessage, setSnackbarMessage] = useState("");
//   const [snackbarSeverity, setSnackbarSeverity] = useState("success");
//   const [selectedState, setSelectedState] = useState("");
//   const [selectedDistrict, setSelectedDistrict] = useState("");
//   const [selectedCity, setSelectedCity] = useState("");
//   const [states, setStates] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [cities, setCities] = useState([]);

//   // ============ INLINE STYLES ============
//   const styles = {
//     container: {
//       width: '100%',
//       maxWidth: '1100px',
//       padding: isMobile ? '1.5rem 1rem' : isTablet ? '2rem 1.5rem' : '3rem 3rem',
//       margin: isMobile ? '1rem 0.5rem' : isTablet ? '1.5rem 1rem' : '3rem auto',
//       background: 'linear-gradient(135deg, #ffffff 0%, #f3f4f7 100%)',
//       boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08), 0 6px 20px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
//       borderRadius: isMobile ? '12px' : isTablet ? '16px' : '20px',
//       border: '1px solid rgba(255, 255, 255, 0.9)',
//       marginTop: isMobile ? '70px' : isTablet ? '80px' : '100px',
//       marginBottom: isMobile ? '30px' : '50px',
//       position: 'relative',
//       overflow: 'hidden',
//     },
//     containerBorder: {
//       content: '',
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       height: '4px',
//       background: 'linear-gradient(90deg, #251A64, #3c2a9f, #251A64)',
//       backgroundSize: '200% 100%',
//     },
//     heading: {
//       textAlign: 'center',
//       color: '#2c3e50',
//       marginBottom: '0.5rem',
//       fontSize: isMobile ? '1.8rem' : isTablet ? '2.2rem' : '3rem',
//       fontWeight: 700,
//       background: 'linear-gradient(135deg, #251A64, #3c2a9f)',
//       backgroundClip: 'text',
//       WebkitBackgroundClip: 'text',
//       WebkitTextFillColor: 'transparent',
//       padding: '0 1rem',
//     },
//     subHeading: {
//       textAlign: 'center',
//       color: '#34495e',
//       marginBottom: isMobile ? '1.5rem' : isTablet ? '2rem' : '2.5rem',
//       fontSize: isMobile ? '1.2rem' : isTablet ? '1.4rem' : '1.8rem',
//       fontWeight: 600,
//       paddingBottom: '1rem',
//       borderBottom: '3px solid transparent',
//       borderImage: 'linear-gradient(90deg, transparent, #251A64, transparent) 1',
//     },
//     formGroup: {
//       marginBottom: isMobile ? '1.5rem' : isTablet ? '1.8rem' : '2.2rem',
//     },
//     label: {
//       display: 'block',
//       marginBottom: isMobile ? '0.5rem' : '0.75rem',
//       fontWeight: 600,
//       color: '#2c3e50',
//       fontSize: isMobile ? '0.9rem' : '1rem',
//     },
//     input: {
//       width: '100%',
//       padding: isMobile ? '0.8rem 0.9rem' : isTablet ? '0.9rem 1rem' : '1.1rem 1.3rem',
//       border: '2px solid #e9ecef',
//       borderRadius: isMobile ? '8px' : isTablet ? '10px' : '12px',
//       fontSize: isMobile ? '0.95rem' : '1.05rem',
//       background: '#ffffff',
//       transition: 'all 0.3s',
//       boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05), inset 0 1px 2px rgba(255, 255, 255, 0.8)',
//       boxSizing: 'border-box',
//     },
//     inputFocus: {
//       borderColor: '#251A64',
//       outline: 'none',
//       background: '#fff',
//       boxShadow: '0 4px 20px rgba(37, 26, 100, 0.15), 0 0 0 4px rgba(37, 26, 100, 0.15)',
//     },
//     textarea: {
//       width: '100%',
//       padding: isMobile ? '0.8rem 0.9rem' : isTablet ? '0.9rem 1rem' : '1.1rem 1.3rem',
//       border: '2px solid #e9ecef',
//       borderRadius: isMobile ? '8px' : isTablet ? '10px' : '12px',
//       fontSize: isMobile ? '0.95rem' : '1.05rem',
//       background: '#ffffff',
//       transition: 'all 0.3s',
//       boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05), inset 0 1px 2px rgba(255, 255, 255, 0.8)',
//       boxSizing: 'border-box',
//       minHeight: isMobile ? '100px' : '120px',
//       resize: 'vertical',
//       fontFamily: 'inherit',
//     },
//     optionsGrid: {
//       display: 'grid',
//       gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
//       gap: isMobile ? '0.7rem' : isTablet ? '0.8rem' : '1.2rem',
//     },
//     option: (isSelected, isHovered) => ({
//       padding: isMobile ? '0.9rem 1rem' : isTablet ? '0.85rem 1rem' : '1rem 1.5rem',
//       border: isSelected ? '2px solid #251A64' : '2px solid #e9ecef',
//       cursor: 'pointer',
//       borderRadius: isMobile ? '8px' : isTablet ? '10px' : '12px',
//       background: isSelected ? 'linear-gradient(135deg, #251A64, #3c2a9f)' : isHovered ? 'linear-gradient(135deg, #251A64, #3c2a9f)' : '#fff',
//       textAlign: 'center',
//       transition: 'all 0.3s ease',
//       fontWeight: 500,
//       color: isSelected ? 'white' : isHovered ? 'white' : '#495057',
//       fontSize: isMobile ? '0.9rem' : '0.95rem',
//       wordBreak: 'break-word',
//       boxShadow: isSelected ? '0 4px 15px rgba(37, 26, 100, 0.3)' : 'none',
//       transform: isHovered ? 'translateY(-2px)' : 'none',
//     }),
//     fileInput: {
//       width: '100%',
//       padding: isMobile ? '0.8rem' : '1rem',
//       border: '2px dashed #251A64',
//       borderRadius: isMobile ? '8px' : isTablet ? '10px' : '12px',
//       background: '#f8f9fa',
//       cursor: 'pointer',
//       transition: 'all 0.3s',
//       fontSize: isMobile ? '0.85rem' : '1rem',
//     },
//     photoGrid: {
//       display: 'grid',
//       gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
//       gap: isMobile ? '0.8rem' : isTablet ? '1rem' : '1.2rem',
//       marginTop: '1.5rem',
//     },
//     photoPreview: {
//       position: 'relative',
//       borderRadius: isMobile ? '12px' : '16px',
//       overflow: 'hidden',
//       boxShadow: '0 6px 20px rgba(0, 0, 0, 0.1), 0 3px 10px rgba(0, 0, 0, 0.08)',
//       aspectRatio: '1',
//     },
//     photoImage: {
//       width: '100%',
//       height: '100%',
//       objectFit: 'cover',
//       display: 'block',
//     },
//     removeButton: {
//       position: 'absolute',
//       bottom: 0,
//       left: 0,
//       right: 0,
//       background: 'linear-gradient(135deg, #d9534f, #c9302c)',
//       color: 'white',
//       border: 'none',
//       padding: isMobile ? '0.5rem' : '0.6rem',
//       fontSize: isMobile ? '0.75rem' : '0.85rem',
//       fontWeight: 600,
//       cursor: 'pointer',
//       transition: 'all 0.3s',
//       textTransform: 'uppercase',
//     },
//     submitContainer: {
//       textAlign: 'center',
//       marginTop: isMobile ? '2rem' : '2.5rem',
//     },
//     submitButton: {
//       background: 'linear-gradient(135deg, #251A64, #3c2a9f)',
//       color: 'white',
//       padding: isMobile ? '1rem 1.5rem' : isTablet ? '1.1rem 2rem' : '1.25rem 3rem',
//       border: 'none',
//       borderRadius: isMobile ? '10px' : isTablet ? '12px' : '16px',
//       fontSize: isMobile ? '0.95rem' : isTablet ? '1rem' : '1.1rem',
//       fontWeight: 600,
//       width: isMobile ? '100%' : isTablet ? '70%' : '40%',
//       maxWidth: isMobile ? 'none' : '350px',
//       minWidth: isMobile ? 'auto' : '200px',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       boxShadow: '0 4px 15px rgba(37, 26, 100, 0.3)',
//     },
//     submitButtonDisabled: {
//       opacity: 0.6,
//       cursor: 'not-allowed',
//     },
//   };

//   // ============ ALL USEEFFECT HOOKS ============
//   useEffect(() => {
//     let mounted = true;

//     const fetchActivePayment = async () => {
//       setLoading(true);
//       try {
//         const token = localStorage.getItem("authToken");
//         if (!token) {
//           if (mounted) {
//             setActivePayment(null);
//             setAllowed(false);
//           }
//           return;
//         }

//         const profileRes = await fetch(`${config.apiURL}/api/getprofile`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         if (!profileRes.ok) {
//           console.error("Failed to fetch profile:", profileRes.statusText);
//           if (mounted) {
//             setActivePayment(null);
//             setAllowed(false);
//           }
//           return;
//         }

//         const userData = await profileRes.json();
//         if (!userData || !userData._id) {
//           if (mounted) {
//             setActivePayment(null);
//             setAllowed(false);
//           }
//           return;
//         }

//         const paymentsRes = await fetch(
//           `${config.apiURL}/razorpay/getpayment/${userData._id}`,
//           { headers: { Authorization: `Bearer ${token}` } }
//         );

//         if (!paymentsRes.ok) {
//           console.error("Failed to fetch payments:", paymentsRes.statusText);
//           if (mounted) {
//             setActivePayment(null);
//             setAllowed(false);
//           }
//           return;
//         }

//         const paymentsData = await paymentsRes.json();
//         if (paymentsData && paymentsData.success && paymentsData.payments?.length > 0) {
//           const payments = paymentsData.payments.slice().sort((a, b) => {
//             return new Date(b.payment_time) - new Date(a.payment_time);
//           });

//           const validPayment = payments.find((p) => isPaidPlanValid(p));
          
//           if (mounted) {
//             setActivePayment(validPayment || null);
//             setAllowed(Boolean(validPayment && isPaidPlanValid(validPayment)));
//           }
//         } else {
//           if (mounted) {
//             setActivePayment(null);
//             setAllowed(false);
//           }
//         }
//       } catch (err) {
//         console.error("Error fetching payment/profile:", err);
//         if (mounted) {
//           setActivePayment(null);
//           setAllowed(false);
//         }
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     };

//     fetchActivePayment();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   useEffect(() => {
//     const storedUsername = localStorage.getItem('username');
//     if (storedUsername) {
//       setFormData(prevFormData => ({
//         ...prevFormData,
//         name: storedUsername,
//       }));
//     }
//   }, []);

//   useEffect(() => {
//     const fetchStates = async () => {
//       try {
//         const response = await fetch(`${config.apiURL}/api/states`);
//         const data = await response.json();
//         if (Array.isArray(data)) {
//           setStates(
//             data.map((state) => ({
//               id: state.geonameId,
//               name: state.name,
//               lat: state.lat,
//               lon: state.lng,
//             }))
//           );
//         } else {
//           setStates([]);
//         }
//       } catch (error) {
//         console.error("Failed to fetch states:", error);
//         setStates([]);
//       }
//     };
//     fetchStates();
//   }, []);

//   useEffect(() => {
//     if (selectedState) {
//       const fetchDistricts = async () => {
//         try {
//           const response = await fetch(
//             `${config.apiURL}/api/districts?stateGeonameId=${selectedState}`
//           );
//           const data = await response.json();
//           if (Array.isArray(data)) {
//             setDistricts(
//               data.map((district) => ({
//                 id: district.geonameId,
//                 name: district.name,
//                 lat: district.lat,
//                 lon: district.lng,
//               }))
//             );
//           } else {
//             setDistricts([]);
//           }
//           setCities([]);
//           setSelectedDistrict("");
//           setSelectedCity("");
//         } catch (error) {
//           console.error("Failed to fetch districts:", error);
//           setDistricts([]);
//         }
//       };
//       fetchDistricts();
//     }
//   }, [selectedState]);

//   useEffect(() => {
//     if (selectedDistrict) {
//       const fetchCities = async () => {
//         try {
//           const response = await fetch(
//             `${config.apiURL}/api/cities?districtGeonameId=${selectedDistrict}`
//           );
//           const data = await response.json();
//           if (Array.isArray(data)) {
//             setCities(
//               data.map((city) => ({
//                 id: city.geonameId,
//                 name: city.name,
//                 lat: city.lat,
//                 lon: city.lng,
//               }))
//             );
//           } else {
//             setCities([]);
//           }
//           setSelectedCity("");
//         } catch (error) {
//           console.error("Failed to fetch cities:", error);
//           setCities([]);
//         }
//       };
//       fetchCities();
//     }
//   }, [selectedDistrict]);

//   // ============ HELPER FUNCTIONS ============
//   const isPaidPlanValid = (payment) => {
//     if (!payment || !payment.plan || !payment.payment_time) return false;

//     const paidPlans = ["Prime", "Prime Plus", "Elite"];
//     if (!paidPlans.includes(payment.plan)) return false;

//     const purchaseDate = new Date(payment.payment_time);
//     let durationDays = 30;
//     if (payment.plan === "Prime") durationDays = 30;
//     if (payment.plan === "Prime Plus") durationDays = 60;
//     if (payment.plan === "Elite") durationDays = 90;

//     const expiryDate = new Date(purchaseDate);
//     expiryDate.setDate(expiryDate.getDate() + durationDays);

//     const now = new Date();
//     return now <= expiryDate;
//   };

//   const handleSnackbarClose = () => {
//     setSnackbarOpen(false);
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
    
//     if (['totalFloors', 'floorNo', 'maintenance', 'superBuiltupArea', 'carpetArea', 'price'].includes(name)) {
//       setFormData({ 
//         ...formData, 
//         [name]: value 
//       });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleOptionChange = (name, value) => {
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleFileChange = (e) => {
//     const files = Array.from(e.target.files);
//     if (files.length + photos.length > 20) {
//       setSnackbarMessage("You can only upload up to 20 photos.");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//       return;
//     }
//     setPhotos([...photos, ...files]);

//     const previews = files.map((file) => URL.createObjectURL(file));
//     setPhotoPreviews([...photoPreviews, ...previews]);
//   };

//   const handleRemoveImage = (index) => {
//     const newPhotos = [...photos];
//     const newPreviews = [...photoPreviews];
//     newPhotos.splice(index, 1);
//     newPreviews.splice(index, 1);
//     setPhotos(newPhotos);
//     setPhotoPreviews(newPreviews);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
  
//     const selectedStateName = states.find(state => state.id === selectedState)?.name;
//     const selectedDistrictName = districts.find(district => district.id === selectedDistrict)?.name;
//     const selectedCityName = cities.find(city => city.id === selectedCity)?.name;
  
//     const data = new FormData();
    
//     Object.keys(formData).forEach(key => {
//       if (key !== 'photos') {
//         data.append(key, formData[key]);
//       }
//     });
  
//     data.append('stateName', selectedStateName || '');
//     data.append('districtName', selectedDistrictName || '');
//     data.append('cityName', selectedCityName || '');
  
//     photos.forEach(photo => {
//       data.append('photos', photo);
//     });
  
//     try {
//       const response = await axios.post(`${config.apiURL}/houseRoute/houses`, data, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });
  
//       setSnackbarMessage("House posted successfully!");
//       setSnackbarSeverity("success");
//       setSnackbarOpen(true);
      
//       setFormData({
//         userId,
//         type: "",
//         bedrooms: "1",
//         bathrooms: "1",
//         furnishing: "",
//         constructionStatus: "",
//         listedBy: "",
//         superBuiltupArea: "",
//         carpetArea: "",
//         maintenance: "",
//         totalFloors: "",
//         floorNo: "",
//         carParking: "0",
//         facing: "",
//         projectName: "",
//         adTitle: "",
//         description: "",
//         price: "",
//         location: "",
//         name: "",
//         phoneNumber: "",
//         purpose: "",
//       });
//       setPhotos([]);
//       setPhotoPreviews([]);
//       setSelectedState("");
//       setSelectedDistrict("");
//       setSelectedCity("");
      
//       navigate("/");
//     } catch (error) {
//       console.error("Posting error:", error.response?.data || error.message);
//       setSnackbarMessage(error.response?.data?.message || "Failed to post the ad. Please try again.");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // ============ CONDITIONAL RENDERS ============
//   if (loading) {
//     return (
//       <>
//         <Navbar />
//         <Container sx={{ mt: 10, mb: 10, textAlign: "center" }}>
//           <CircularProgress />
//           <Typography variant="body1" sx={{ mt: 2 }}>
//             Checking subscription...
//           </Typography>
//         </Container>
//         <Footer />
//       </>
//     );
//   }

//   if (!allowed) {
//     return (
//       <>
//         <Navbar />
//         <Container sx={{ mt: 10, mb: 10 }}>
//           <Grid container justifyContent="center">
//             <Grid item xs={12} md={8}>
//               <Box
//                 sx={{
//                   textAlign: "center",
//                   p: 6,
//                   borderRadius: 2,
//                   boxShadow: 3,
//                   backgroundColor: "#fff",
//                 }}
//               >
//                 <Typography
//                   variant="h5"
//                   sx={{ fontWeight: 700, color: "#2c3e50" }}
//                 >
//                   😊 Welcome!  
//                 </Typography>

//                 <Typography
//                   variant="body1"
//                   sx={{ mt: 2, color: "#555" }}
//                 >
//                   Posting properties is available for our subscribed members.  
//                   To continue, please upgrade to one of our <b>Prime, Prime Plus, or Elite plans</b>.  
//                 </Typography>

//                 <Typography
//                   variant="body2"
//                   sx={{ mt: 2, color: "#7f8c8d" }}
//                 >
//                   Don't worry — it's quick and easy, and you'll unlock all features immediately.  
//                 </Typography>

//                 <Box
//                   sx={{
//                     mt: 4,
//                     display: "flex",
//                     gap: 2,
//                     justifyContent: "center",
//                     flexWrap: "wrap",
//                   }}
//                 >
//                   <Button
//                     variant="contained"
//                     onClick={() => navigate("/pricetable")}
//                     sx={{ textTransform: "none", fontWeight: 600 }}
//                   >
//                     🌟 View Plans
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     onClick={() => navigate("/")}
//                     sx={{ textTransform: "none", fontWeight: 600 }}
//                   >
//                     Back to Home
//                   </Button>
//                 </Box>

//                 <Box sx={{ mt: 4, textAlign: "left" }}>
//                   <Typography
//                     variant="subtitle2"
//                     sx={{ fontWeight: 600, mb: 1, color: "#34495e" }}
//                   >
//                     Why do I see this message?
//                   </Typography>
//                   <Typography variant="body2" sx={{ color: "#616161" }}>
//                     Our posting features are reserved for subscribed members to
//                     ensure quality listings and trusted services.  
//                     If you've just purchased a plan, please refresh the page after a minute.  
//                     We truly appreciate your support! 💙
//                   </Typography>
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         </Container>
//         <Footer />
//       </>
//     );
//   }

//   // ============ MAIN FORM RENDER ============
//   return (
//     <>
//       <Navbar />
//       <div style={styles.container}>
//         <div style={styles.containerBorder}></div>
        
//         <h2 style={styles.heading}>Post House Details</h2>
//         <h3 style={styles.subHeading}>Include some details</h3>

//         <form onSubmit={handleSubmit}>
//           {/* Purpose */}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>You are here to *</label>
//             <div style={styles.optionsGrid}>
//               {["Rent/Lease", "Sale"].map((option) => (
//                 <div
//                   key={option}
//                   style={styles.option(
//                     formData.purpose === option,
//                     hoveredOption === `purpose-${option}`
//                   )}
//                   onClick={() => handleOptionChange("purpose", option)}
//                   onMouseEnter={() => setHoveredOption(`purpose-${option}`)}
//                   onMouseLeave={() => setHoveredOption(null)}
//                 >
//                   {option}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Type */}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Type *</label>
//             <div style={styles.optionsGrid}>
//               {["Apartments", "Builder Floors", "Farm Houses", "Houses & Villas"].map((option) => (
//                 <div
//                   key={option}
//                   style={styles.option(
//                     formData.type === option,
//                     hoveredOption === `type-${option}`
//                   )}
//                   onClick={() => handleOptionChange("type", option)}
//                   onMouseEnter={() => setHoveredOption(`type-${option}`)}
//                   onMouseLeave={() => setHoveredOption(null)}
//                 >
//                   {option}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Bedrooms */}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Bedrooms *</label>
//             <div style={styles.optionsGrid}>
//               {["1", "2", "3", "4", "4+"].map((option) => (
//                 <div
//                   key={option}
//                   style={styles.option(
//                     formData.bedrooms === option,
//                     hoveredOption === `bedrooms-${option}`
//                   )}
//                   onClick={() => handleOptionChange("bedrooms", option)}
//                   onMouseEnter={() => setHoveredOption(`bedrooms-${option}`)}
//                   onMouseLeave={() => setHoveredOption(null)}
//                 >
//                   {option}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Bathrooms */}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Bathrooms *</label>
//             <div style={styles.optionsGrid}>
//               {["1", "2", "3", "4", "4+"].map((option) => (
//                 <div
//                   key={option}
//                   style={styles.option(
//                     formData.bathrooms === option,
//                     hoveredOption === `bathrooms-${option}`
//                   )}
//                   onClick={() => handleOptionChange("bathrooms", option)}
//                   onMouseEnter={() => setHoveredOption(`bathrooms-${option}`)}
//                   onMouseLeave={() => setHoveredOption(null)}
//                 >
//                   {option}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Furnishing */}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Furnishing *</label>
//             <div style={styles.optionsGrid}>
//               {["Furnished", "Semi-Furnished", "Unfurnished"].map((option) => (
//                 <div
//                   key={option}
//                   style={styles.option(
//                     formData.furnishing === option,
//                     hoveredOption === `furnishing-${option}`
//                   )}
//                   onClick={() => handleOptionChange("furnishing", option)}
//                   onMouseEnter={() => setHoveredOption(`furnishing-${option}`)}
//                   onMouseLeave={() => setHoveredOption(null)}
//                 >
//                   {option}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Construction Status */}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Construction Status *</label>
//             <div style={styles.optionsGrid}>
//               {["New Launch", "Ready to Move", "Under Construction"].map((option) => (
//                 <div
//                   key={option}
//                   style={styles.option(
//                     formData.constructionStatus === option,
//                     hoveredOption === `constructionStatus-${option}`
//                   )}
//                   onClick={() => handleOptionChange("constructionStatus", option)}
//                   onMouseEnter={() => setHoveredOption(`constructionStatus-${option}`)}
//                   onMouseLeave={() => setHoveredOption(null)}
//                 >
//                   {option}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Listed by */}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Listed by *</label>
//             <div style={styles.optionsGrid}>
//               {["Builder", "Dealer", "Owner"].map((option) => (
//                 <div
//                   key={option}
//                   style={styles.option(
//                     formData.listedBy === option,
//                     hoveredOption === `listedBy-${option}`
//                   )}
//                   onClick={() => handleOptionChange("listedBy", option)}
//                   onMouseEnter={() => setHoveredOption(`listedBy-${option}`)}
//                   onMouseLeave={() => setHoveredOption(null)}
//                 >
//                   {option}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Super Builtup area */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="superBuiltupArea">Super Builtup area (sq ft)</label>
//             <input
//               type="number"
//               id="superBuiltupArea"
//               name="superBuiltupArea"
//               value={formData.superBuiltupArea}
//               onChange={handleInputChange}
//               min="0"
//               placeholder="Optional"
//               style={styles.input}
//             />
//           </div>

//           {/* Carpet Area */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="carpetArea">Carpet Area (sq ft)</label>
//             <input
//               type="number"
//               id="carpetArea"
//               name="carpetArea"
//               value={formData.carpetArea}
//               onChange={handleInputChange}
//               min="0"
//               placeholder="Optional"
//               style={styles.input}
//             />
//           </div>

//           {/* Maintenance */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="maintenance">Maintenance (Monthly)</label>
//             <input
//               type="number"
//               id="maintenance"
//               name="maintenance"
//               value={formData.maintenance}
//               onChange={handleInputChange}
//               min="0"
//               placeholder="Optional"
//               style={styles.input}
//             />
//           </div>

//           {/* Total Floors */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="totalFloors">Total Floors</label>
//             <input
//               type="number"
//               id="totalFloors"
//               name="totalFloors"
//               value={formData.totalFloors}
//               onChange={handleInputChange}
//               min="0"
//               placeholder="Optional"
//               style={styles.input}
//             />
//           </div>

//           {/* Floor No */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="floorNo">Floor No</label>
//             <input
//               type="number"
//               id="floorNo"
//               name="floorNo"
//               value={formData.floorNo}
//               onChange={handleInputChange}
//               min="0"
//               placeholder="0 for ground floor (optional)"
//               style={styles.input}
//             />
//           </div>

//           {/* Car Parking */}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Car Parking *</label>
//             <div style={styles.optionsGrid}>
//               {["0", "1", "2", "3", "3+"].map((option) => (
//                 <div
//                   key={option}
//                   style={styles.option(
//                     formData.carParking === option,
//                     hoveredOption === `carParking-${option}`
//                   )}
//                   onClick={() => handleOptionChange("carParking", option)}
//                   onMouseEnter={() => setHoveredOption(`carParking-${option}`)}
//                   onMouseLeave={() => setHoveredOption(null)}
//                 >
//                   {option}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Facing */}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Facing *</label>
//             <div style={styles.optionsGrid}>
//               {["East", "West", "North", "South"].map((option) => (
//                 <div
//                   key={option}
//                   style={styles.option(
//                     formData.facing === option,
//                     hoveredOption === `facing-${option}`
//                   )}
//                   onClick={() => handleOptionChange("facing", option)}
//                   onMouseEnter={() => setHoveredOption(`facing-${option}`)}
//                   onMouseLeave={() => setHoveredOption(null)}
//                 >
//                   {option}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Project Name */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="projectName">Project Name *</label>
//             <input
//               type="text"
//               id="projectName"
//               name="projectName"
//               value={formData.projectName}
//               onChange={handleInputChange}
//               required
//               style={styles.input}
//             />
//           </div>

//           {/* Ad Title */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="adTitle">Ad Title *</label>
//             <input
//               type="text"
//               id="adTitle"
//               name="adTitle"
//               value={formData.adTitle}
//               onChange={handleInputChange}
//               required
//               style={styles.input}
//             />
//           </div>

//           {/* Description */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="description">Description *</label>
//             <textarea
//               id="description"
//               name="description"
//               value={formData.description}
//               onChange={handleInputChange}
//               required
//               style={styles.textarea}
//             ></textarea>
//           </div>

//           {/* Price */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="price">Price (₹) *</label>
//             <input
//               type="number"
//               id="price"
//               name="price"
//               value={formData.price}
//               onChange={handleInputChange}
//               required
//               min="0"
//               style={styles.input}
//             />
//           </div>

//           {/* State, District, City */}
//           <Grid container spacing={2} style={styles.formGroup}>
//             <Grid item xs={12} sm={4} md={4}>
//               <TextField
//                 fullWidth
//                 select
//                 label="State *"
//                 variant="outlined"
//                 value={selectedState}
//                 onChange={(e) => {
//                   setSelectedState(e.target.value);
//                   setSelectedDistrict("");
//                   setSelectedCity("");
//                 }}
//                 required
//               >
//                 {states.map((state) => (
//                   <MenuItem key={state.id} value={state.id}>
//                     {state.name}
//                   </MenuItem>
//                 ))}
//               </TextField>
//             </Grid>
//             <Grid item xs={12} sm={4} md={4}>
//               <TextField
//                 fullWidth
//                 select
//                 label="District"
//                 variant="outlined"
//                 value={selectedDistrict}
//                 onChange={(e) => {
//                   setSelectedDistrict(e.target.value);
//                   setSelectedCity("");
//                 }}
//                 disabled={!selectedState}
//               >
//                 {districts.map((district) => (
//                   <MenuItem key={district.id} value={district.id}>
//                     {district.name}
//                   </MenuItem>
//                 ))}
//               </TextField>
//             </Grid>
//             <Grid item xs={12} sm={4} md={4}>
//               <TextField
//                 fullWidth
//                 select
//                 label="City"
//                 variant="outlined"
//                 value={selectedCity}
//                 onChange={(e) => setSelectedCity(e.target.value)}
//                 disabled={!selectedDistrict}
//               >
//                 {cities.map((city) => (
//                   <MenuItem key={city.id} value={city.id}>
//                     {city.name}
//                   </MenuItem>
//                 ))}
//               </TextField>
//             </Grid>
//           </Grid>

//           {/* Location */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="location">Location *</label>
//             <input
//               type="text"
//               id="location"
//               name="location"
//               value={formData.location}
//               onChange={handleInputChange}
//               required
//               style={styles.input}
//             />
//           </div>

//           {/* Phone Number */}
//           <div style={styles.formGroup}>
//             <label style={styles.label} htmlFor="phoneNumber">Phone Number *</label>
//             <input
//               type="tel"
//               id="phoneNumber"
//               name="phoneNumber"
//               value={formData.phoneNumber}
//               onChange={handleInputChange}
//               required
//               pattern="[0-9]{10}"
//               maxLength="10"
//               onInput={(e) => {
//                 e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
//               }}
//               style={styles.input}
//             />
//           </div>

//           {/* Photos */}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Photos *</label>
//             <input
//               type="file"
//               multiple
//               onChange={handleFileChange}
//               accept="image/*"
//               required={photos.length === 0}
//               style={styles.fileInput}
//             />
//             <div style={styles.photoGrid}>
//               {photoPreviews.map((preview, index) => (
//                 <div key={index} style={styles.photoPreview}>
//                   <img src={preview} alt={`Preview ${index}`} style={styles.photoImage} />
//                   <button
//                     type="button"
//                     onClick={() => handleRemoveImage(index)}
//                     style={styles.removeButton}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Submit Button */}
//           <div style={styles.submitContainer}>
//             <button 
//               type="submit" 
//               disabled={isSubmitting}
//               style={{
//                 ...styles.submitButton,
//                 ...(isSubmitting && styles.submitButtonDisabled)
//               }}
//             >
//               {isSubmitting ? "Submitting..." : "Submit"}
//             </button>
//           </div>
//         </form>

//         {/* Snackbar */}
//         <Snackbar
//           open={snackbarOpen}
//           autoHideDuration={6000}
//           onClose={handleSnackbarClose}
//         >
//           <Alert
//             onClose={handleSnackbarClose}
//             severity={snackbarSeverity}
//             sx={{ width: "100%" }}
//           >
//             {snackbarMessage}
//           </Alert>
//         </Snackbar>
//       </div>
//       <Footer />
//     </>
//   );
// }

// export default PostHouse;

import React, { useState, useEffect } from "react";
import axios from "axios";
import config from "../../../config";
import { 
  TextField, 
  MenuItem, 
  Grid, 
  Snackbar, 
  Alert,
  Button,
  Container,
  CircularProgress,
  Typography,
  Box,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/Footer";
import { useNavigate } from "react-router-dom";

function PostHouse() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  // ============ ALL STATE DECLARATIONS ============
  // removed: loading, activePayment, allowed
  const [hoveredOption, setHoveredOption] = useState(null);

  const [formData, setFormData] = useState({
    userId,
    type: "",
    bedrooms: "1",
    bathrooms: "1",
    furnishing: "",
    constructionStatus: "",
    listedBy: "",
    superBuiltupArea: "",
    carpetArea: "",
    maintenance: "",
    totalFloors: "",
    floorNo: "",
    carParking: "0",
    facing: "",
    projectName: "",
    adTitle: "",
    description: "",
    price: "",
    location: "",
    name: "",
    phoneNumber: "",
    purpose: "",
  });

  const [photos, setPhotos] = useState([]);
  const [photoPreviews, setPhotoPreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [cities, setCities] = useState([]);

  // ============ INLINE STYLES ============
  const styles = {
    container: {
      width: '100%',
      maxWidth: '1100px',
      padding: isMobile ? '1.5rem 1rem' : isTablet ? '2rem 1.5rem' : '3rem 3rem',
      margin: isMobile ? '1rem 0.5rem' : isTablet ? '1.5rem 1rem' : '3rem auto',
      background: 'linear-gradient(135deg, #ffffff 0%, #f3f4f7 100%)',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08), 0 6px 20px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
      borderRadius: isMobile ? '12px' : isTablet ? '16px' : '20px',
      border: '1px solid rgba(255, 255, 255, 0.9)',
      marginTop: isMobile ? '70px' : isTablet ? '80px' : '100px',
      marginBottom: isMobile ? '30px' : '50px',
      position: 'relative',
      overflow: 'hidden',
    },
    containerBorder: {
      content: '',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '4px',
      background: 'linear-gradient(90deg, #251A64, #3c2a9f, #251A64)',
      backgroundSize: '200% 100%',
    },
    heading: {
      textAlign: 'center',
      color: '#2c3e50',
      marginBottom: '0.5rem',
      fontSize: isMobile ? '1.8rem' : isTablet ? '2.2rem' : '3rem',
      fontWeight: 700,
      background: 'linear-gradient(135deg, #251A64, #3c2a9f)',
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      padding: '0 1rem',
    },
    subHeading: {
      textAlign: 'center',
      color: '#34495e',
      marginBottom: isMobile ? '1.5rem' : isTablet ? '2rem' : '2.5rem',
      fontSize: isMobile ? '1.2rem' : isTablet ? '1.4rem' : '1.8rem',
      fontWeight: 600,
      paddingBottom: '1rem',
      borderBottom: '3px solid transparent',
      borderImage: 'linear-gradient(90deg, transparent, #251A64, transparent) 1',
    },
    formGroup: {
      marginBottom: isMobile ? '1.5rem' : isTablet ? '1.8rem' : '2.2rem',
    },
    label: {
      display: 'block',
      marginBottom: isMobile ? '0.5rem' : '0.75rem',
      fontWeight: 600,
      color: '#2c3e50',
      fontSize: isMobile ? '0.9rem' : '1rem',
    },
    input: {
      width: '100%',
      padding: isMobile ? '0.8rem 0.9rem' : isTablet ? '0.9rem 1rem' : '1.1rem 1.3rem',
      border: '2px solid #e9ecef',
      borderRadius: isMobile ? '8px' : isTablet ? '10px' : '12px',
      fontSize: isMobile ? '0.95rem' : '1.05rem',
      background: '#ffffff',
      transition: 'all 0.3s',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05), inset 0 1px 2px rgba(255, 255, 255, 0.8)',
      boxSizing: 'border-box',
    },
    textarea: {
      width: '100%',
      padding: isMobile ? '0.8rem 0.9rem' : isTablet ? '0.9rem 1rem' : '1.1rem 1.3rem',
      border: '2px solid #e9ecef',
      borderRadius: isMobile ? '8px' : isTablet ? '10px' : '12px',
      fontSize: isMobile ? '0.95rem' : '1.05rem',
      background: '#ffffff',
      transition: 'all 0.3s',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05), inset 0 1px 2px rgba(255, 255, 255, 0.8)',
      boxSizing: 'border-box',
      minHeight: isMobile ? '100px' : '120px',
      resize: 'vertical',
      fontFamily: 'inherit',
    },
    optionsGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
      gap: isMobile ? '0.7rem' : isTablet ? '0.8rem' : '1.2rem',
    },
    option: (isSelected, isHovered) => ({
      padding: isMobile ? '0.9rem 1rem' : isTablet ? '0.85rem 1rem' : '1rem 1.5rem',
      border: isSelected ? '2px solid #251A64' : '2px solid #e9ecef',
      cursor: 'pointer',
      borderRadius: isMobile ? '8px' : isTablet ? '10px' : '12px',
      background: isSelected
        ? 'linear-gradient(135deg, #251A64, #3c2a9f)'
        : isHovered
        ? 'linear-gradient(135deg, #251A64, #3c2a9f)'
        : '#fff',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      fontWeight: 500,
      color: isSelected ? 'white' : isHovered ? 'white' : '#495057',
      fontSize: isMobile ? '0.9rem' : '0.95rem',
      wordBreak: 'break-word',
      boxShadow: isSelected ? '0 4px 15px rgba(37, 26, 100, 0.3)' : 'none',
      transform: isHovered ? 'translateY(-2px)' : 'none',
    }),
    fileInput: {
      width: '100%',
      padding: isMobile ? '0.8rem' : '1rem',
      border: '2px dashed #251A64',
      borderRadius: isMobile ? '8px' : isTablet ? '10px' : '12px',
      background: '#f8f9fa',
      cursor: 'pointer',
      transition: 'all 0.3s',
      fontSize: isMobile ? '0.85rem' : '1rem',
    },
    photoGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
      gap: isMobile ? '0.8rem' : isTablet ? '1rem' : '1.2rem',
      marginTop: '1.5rem',
    },
    photoPreview: {
      position: 'relative',
      borderRadius: isMobile ? '12px' : '16px',
      overflow: 'hidden',
      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.1), 0 3px 10px rgba(0, 0, 0, 0.08)',
      aspectRatio: '1',
    },
    photoImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
    },
    removeButton: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'linear-gradient(135deg, #d9534f, #c9302c)',
      color: 'white',
      border: 'none',
      padding: isMobile ? '0.5rem' : '0.6rem',
      fontSize: isMobile ? '0.75rem' : '0.85rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s',
      textTransform: 'uppercase',
    },
    submitContainer: {
      textAlign: 'center',
      marginTop: isMobile ? '2rem' : '2.5rem',
    },
    submitButton: {
      background: 'linear-gradient(135deg, #251A64, #3c2a9f)',
      color: 'white',
      padding: isMobile ? '1rem 1.5rem' : isTablet ? '1.1rem 2rem' : '1.25rem 3rem',
      border: 'none',
      borderRadius: isMobile ? '10px' : isTablet ? '12px' : '16px',
      fontSize: isMobile ? '0.95rem' : isTablet ? '1rem' : '1.1rem',
      fontWeight: 600,
      width: isMobile ? '100%' : isTablet ? '70%' : '40%',
      maxWidth: isMobile ? 'none' : '350px',
      minWidth: isMobile ? 'auto' : '200px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(37, 26, 100, 0.3)',
    },
    submitButtonDisabled: {
      opacity: 0.6,
      cursor: 'not-allowed',
    },
  };

  // ============ USEEFFECT HOOKS WITHOUT PLAN CHECK ============
  // pre-fill username
  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
      setFormData(prevFormData => ({
        ...prevFormData,
        name: storedUsername,
      }));
    }
  }, []);

  // fetch states
  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await fetch(`${config.apiURL}/api/states`);
        const data = await response.json();
        if (Array.isArray(data)) {
          setStates(
            data.map((state) => ({
              id: state.geonameId,
              name: state.name,
              lat: state.lat,
              lon: state.lng,
            }))
          );
        } else {
          setStates([]);
        }
      } catch (error) {
        console.error("Failed to fetch states:", error);
        setStates([]);
      }
    };
    fetchStates();
  }, []);

  // fetch districts
  useEffect(() => {
    if (selectedState) {
      const fetchDistricts = async () => {
        try {
          const response = await fetch(
            `${config.apiURL}/api/districts?stateGeonameId=${selectedState}`
          );
          const data = await response.json();
          if (Array.isArray(data)) {
            setDistricts(
              data.map((district) => ({
                id: district.geonameId,
                name: district.name,
                lat: district.lat,
                lon: district.lng,
              }))
            );
          } else {
            setDistricts([]);
          }
          setCities([]);
          setSelectedDistrict("");
          setSelectedCity("");
        } catch (error) {
          console.error("Failed to fetch districts:", error);
          setDistricts([]);
        }
      };
      fetchDistricts();
    }
  }, [selectedState]);

  // fetch cities
  useEffect(() => {
    if (selectedDistrict) {
      const fetchCities = async () => {
        try {
          const response = await fetch(
            `${config.apiURL}/api/cities?districtGeonameId=${selectedDistrict}`
          );
          const data = await response.json();
          if (Array.isArray(data)) {
            setCities(
              data.map((city) => ({
                id: city.geonameId,
                name: city.name,
                lat: city.lat,
                lon: city.lng,
              }))
            );
          } else {
            setCities([]);
          }
          setSelectedCity("");
        } catch (error) {
          console.error("Failed to fetch cities:", error);
          setCities([]);
        }
      };
      fetchCities();
    }
  }, [selectedDistrict]);

  // ============ HELPER FUNCTIONS ============
  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (['totalFloors', 'floorNo', 'maintenance', 'superBuiltupArea', 'carpetArea', 'price'].includes(name)) {
      setFormData({ 
        ...formData, 
        [name]: value 
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleOptionChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + photos.length > 20) {
      setSnackbarMessage("You can only upload up to 20 photos.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
    setPhotos([...photos, ...files]);

    const previews = files.map((file) => URL.createObjectURL(file));
    setPhotoPreviews([...photoPreviews, ...previews]);
  };

  const handleRemoveImage = (index) => {
    const newPhotos = [...photos];
    const newPreviews = [...photoPreviews];
    newPhotos.splice(index, 1);
    newPreviews.splice(index, 1);
    setPhotos(newPhotos);
    setPhotoPreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const selectedStateName = states.find(state => state.id === selectedState)?.name;
    const selectedDistrictName = districts.find(district => district.id === selectedDistrict)?.name;
    const selectedCityName = cities.find(city => city.id === selectedCity)?.name;

    const data = new FormData();

    Object.keys(formData).forEach(key => {
      if (key !== 'photos') {
        data.append(key, formData[key]);
      }
    });

    data.append('stateName', selectedStateName || '');
    data.append('districtName', selectedDistrictName || '');
    data.append('cityName', selectedCityName || '');

    photos.forEach(photo => {
      data.append('photos', photo);
    });

    try {
      const response = await axios.post(`${config.apiURL}/houseRoute/houses`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setSnackbarMessage("House posted successfully!");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);

      setFormData({
        userId,
        type: "",
        bedrooms: "1",
        bathrooms: "1",
        furnishing: "",
        constructionStatus: "",
        listedBy: "",
        superBuiltupArea: "",
        carpetArea: "",
        maintenance: "",
        totalFloors: "",
        floorNo: "",
        carParking: "0",
        facing: "",
        projectName: "",
        adTitle: "",
        description: "",
        price: "",
        location: "",
        name: "",
        phoneNumber: "",
        purpose: "",
      });
      setPhotos([]);
      setPhotoPreviews([]);
      setSelectedState("");
      setSelectedDistrict("");
      setSelectedCity("");

      navigate("/");
    } catch (error) {
      console.error("Posting error:", error.response?.data || error.message);
      setSnackbarMessage(error.response?.data?.message || "Failed to post the ad. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============ MAIN FORM RENDER (ALWAYS) ============
  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.containerBorder}></div>

        <h2 style={styles.heading}>Post House Details</h2>
        <h3 style={styles.subHeading}>Include some details</h3>

        <form onSubmit={handleSubmit}>
          {/* Purpose */}
          <div style={styles.formGroup}>
            <label style={styles.label}>You are here to *</label>
            <div style={styles.optionsGrid}>
              {["Rent/Lease", "Sale"].map((option) => (
                <div
                  key={option}
                  style={styles.option(
                    formData.purpose === option,
                    hoveredOption === `purpose-${option}`
                  )}
                  onClick={() => handleOptionChange("purpose", option)}
                  onMouseEnter={() => setHoveredOption(`purpose-${option}`)}
                  onMouseLeave={() => setHoveredOption(null)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          {/* Type */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Type *</label>
            <div style={styles.optionsGrid}>
              {["Apartments", "Builder Floors", "Farm Houses", "Houses & Villas"].map((option) => (
                <div
                  key={option}
                  style={styles.option(
                    formData.type === option,
                    hoveredOption === `type-${option}`
                  )}
                  onClick={() => handleOptionChange("type", option)}
                  onMouseEnter={() => setHoveredOption(`type-${option}`)}
                  onMouseLeave={() => setHoveredOption(null)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          {/* Bedrooms */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Bedrooms *</label>
            <div style={styles.optionsGrid}>
              {["1", "2", "3", "4", "4+"].map((option) => (
                <div
                  key={option}
                  style={styles.option(
                    formData.bedrooms === option,
                    hoveredOption === `bedrooms-${option}`
                  )}
                  onClick={() => handleOptionChange("bedrooms", option)}
                  onMouseEnter={() => setHoveredOption(`bedrooms-${option}`)}
                  onMouseLeave={() => setHoveredOption(null)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          {/* Bathrooms */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Bathrooms *</label>
            <div style={styles.optionsGrid}>
              {["1", "2", "3", "4", "4+"].map((option) => (
                <div
                  key={option}
                  style={styles.option(
                    formData.bathrooms === option,
                    hoveredOption === `bathrooms-${option}`
                  )}
                  onClick={() => handleOptionChange("bathrooms", option)}
                  onMouseEnter={() => setHoveredOption(`bathrooms-${option}`)}
                  onMouseLeave={() => setHoveredOption(null)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          {/* Furnishing */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Furnishing *</label>
            <div style={styles.optionsGrid}>
              {["Furnished", "Semi-Furnished", "Unfurnished"].map((option) => (
                <div
                  key={option}
                  style={styles.option(
                    formData.furnishing === option,
                    hoveredOption === `furnishing-${option}`
                  )}
                  onClick={() => handleOptionChange("furnishing", option)}
                  onMouseEnter={() => setHoveredOption(`furnishing-${option}`)}
                  onMouseLeave={() => setHoveredOption(null)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          {/* Construction Status */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Construction Status *</label>
            <div style={styles.optionsGrid}>
              {["New Launch", "Ready to Move", "Under Construction"].map((option) => (
                <div
                  key={option}
                  style={styles.option(
                    formData.constructionStatus === option,
                    hoveredOption === `constructionStatus-${option}`
                  )}
                  onClick={() => handleOptionChange("constructionStatus", option)}
                  onMouseEnter={() => setHoveredOption(`constructionStatus-${option}`)}
                  onMouseLeave={() => setHoveredOption(null)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          {/* Listed by */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Listed by *</label>
            <div style={styles.optionsGrid}>
              {["Builder", "Dealer", "Owner"].map((option) => (
                <div
                  key={option}
                  style={styles.option(
                    formData.listedBy === option,
                    hoveredOption === `listedBy-${option}`
                  )}
                  onClick={() => handleOptionChange("listedBy", option)}
                  onMouseEnter={() => setHoveredOption(`listedBy-${option}`)}
                  onMouseLeave={() => setHoveredOption(null)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          {/* Super Builtup area */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="superBuiltupArea">Super Builtup area (sq ft)</label>
            <input
              type="number"
              id="superBuiltupArea"
              name="superBuiltupArea"
              value={formData.superBuiltupArea}
              onChange={handleInputChange}
              min="0"
              placeholder="Optional"
              style={styles.input}
            />
          </div>

          {/* Carpet Area */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="carpetArea">Carpet Area (sq ft)</label>
            <input
              type="number"
              id="carpetArea"
              name="carpetArea"
              value={formData.carpetArea}
              onChange={handleInputChange}
              min="0"
              placeholder="Optional"
              style={styles.input}
            />
          </div>

          {/* Maintenance */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="maintenance">Maintenance (Monthly)</label>
            <input
              type="number"
              id="maintenance"
              name="maintenance"
              value={formData.maintenance}
              onChange={handleInputChange}
              min="0"
              placeholder="Optional"
              style={styles.input}
            />
          </div>

          {/* Total Floors */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="totalFloors">Total Floors</label>
            <input
              type="number"
              id="totalFloors"
              name="totalFloors"
              value={formData.totalFloors}
              onChange={handleInputChange}
              min="0"
              placeholder="Optional"
              style={styles.input}
            />
          </div>

          {/* Floor No */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="floorNo">Floor No</label>
            <input
              type="number"
              id="floorNo"
              name="floorNo"
              value={formData.floorNo}
              onChange={handleInputChange}
              min="0"
              placeholder="0 for ground floor (optional)"
              style={styles.input}
            />
          </div>

          {/* Car Parking */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Car Parking *</label>
            <div style={styles.optionsGrid}>
              {["0", "1", "2", "3", "3+"].map((option) => (
                <div
                  key={option}
                  style={styles.option(
                    formData.carParking === option,
                    hoveredOption === `carParking-${option}`
                  )}
                  onClick={() => handleOptionChange("carParking", option)}
                  onMouseEnter={() => setHoveredOption(`carParking-${option}`)}
                  onMouseLeave={() => setHoveredOption(null)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          {/* Facing */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Facing *</label>
            <div style={styles.optionsGrid}>
              {["East", "West", "North", "South"].map((option) => (
                <div
                  key={option}
                  style={styles.option(
                    formData.facing === option,
                    hoveredOption === `facing-${option}`
                  )}
                  onClick={() => handleOptionChange("facing", option)}
                  onMouseEnter={() => setHoveredOption(`facing-${option}`)}
                  onMouseLeave={() => setHoveredOption(null)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          {/* Project Name */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="projectName">Project Name *</label>
            <input
              type="text"
              id="projectName"
              name="projectName"
              value={formData.projectName}
              onChange={handleInputChange}
              required
              style={styles.input}
            />
          </div>

          {/* Ad Title */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="adTitle">Ad Title *</label>
            <input
              type="text"
              id="adTitle"
              name="adTitle"
              value={formData.adTitle}
              onChange={handleInputChange}
              required
              style={styles.input}
            />
          </div>

          {/* Description */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              style={styles.textarea}
            ></textarea>
          </div>

          {/* Price */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="price">Price (₹) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              required
              min="0"
              style={styles.input}
            />
          </div>

          {/* State, District, City */}
          <Grid container spacing={2} style={styles.formGroup}>
            <Grid item xs={12} sm={4} md={4}>
              <TextField
                fullWidth
                select
                label="State *"
                variant="outlined"
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  setSelectedDistrict("");
                  setSelectedCity("");
                }}
                required
              >
                {states.map((state) => (
                  <MenuItem key={state.id} value={state.id}>
                    {state.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={4} md={4}>
              <TextField
                fullWidth
                select
                label="District"
                variant="outlined"
                value={selectedDistrict}
                onChange={(e) => {
                  setSelectedDistrict(e.target.value);
                  setSelectedCity("");
                }}
                disabled={!selectedState}
              >
                {districts.map((district) => (
                  <MenuItem key={district.id} value={district.id}>
                    {district.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={4} md={4}>
              <TextField
                fullWidth
                select
                label="City"
                variant="outlined"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                disabled={!selectedDistrict}
              >
                {cities.map((city) => (
                  <MenuItem key={city.id} value={city.id}>
                    {city.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>

          {/* Location */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              required
              style={styles.input}
            />
          </div>

          {/* Phone Number */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="phoneNumber">Phone Number *</label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              required
              pattern="[0-9]{10}"
              maxLength="10"
              onInput={(e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
              }}
              style={styles.input}
            />
          </div>

          {/* Photos */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Photos *</label>
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              accept="image/*"
              required={photos.length === 0}
              style={styles.fileInput}
            />
            <div style={styles.photoGrid}>
              {photoPreviews.map((preview, index) => (
                <div key={index} style={styles.photoPreview}>
                  <img src={preview} alt={`Preview ${index}`} style={styles.photoImage} />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    style={styles.removeButton}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div style={styles.submitContainer}>
            <button 
              type="submit" 
              disabled={isSubmitting}
              style={{
                ...styles.submitButton,
                ...(isSubmitting && styles.submitButtonDisabled)
              }}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>

        {/* Snackbar */}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={6000}
          onClose={handleSnackbarClose}
        >
          <Alert
            onClose={handleSnackbarClose}
            severity={snackbarSeverity}
            sx={{ width: "100%" }}
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </div>
      <Footer />
    </>
  );
}

export default PostHouse; 