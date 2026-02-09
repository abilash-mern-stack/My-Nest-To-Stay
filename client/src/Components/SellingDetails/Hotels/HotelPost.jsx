import React, { useState, useEffect } from "react";
import axios from "axios";
import { TextField, MenuItem, Grid, Snackbar, Alert } from "@mui/material";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/Footer";
import { useNavigate } from "react-router-dom";
import config from "../../../config";
import "./Hotelpost.css";

function HotelPostForm() {
    const userId = localStorage.getItem("userId");
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        userId,
        hotelName: "",
        roomType: "",
        amenities: "",
        foodOption: "",
        pricePerNight: "",
        totalRooms: "",
        availableRooms: "",
        description: "",
        location: "",
        contactName: "",
        contactNumber: "",
    });

    const [photos, setPhotos] = useState([]);
    const [photoPreviews, setPhotoPreviews] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedState, setSelectedState] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");
    const [selectedCity, setSelectedCity] = useState("");
    const [states, setStates] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [cities, setCities] = useState([]);

    // Snackbar States
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState("success");

    const handleSnackbarClose = () => {
        setSnackbarOpen(false);
      };


    // Fetch states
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

    // Fetch districts based on state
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

    // Fetch cities based on district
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

    // Handle input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        // setFormData((prev) => ({ ...prev, [name]: value }));
        setFormData({ ...formData, [name]: value });
    };

    // Handle file changes
    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length + photos.length > 10) {
            setSnackbarMessage("You can upload up to 10 photos.");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
            return;
        }
        setPhotos([...photos, ...files]);

        const previews = files.map((file) => URL.createObjectURL(file));
        setPhotoPreviews([...photoPreviews, ...previews]);
    };

    // Handle removing photos
    const handleRemovePhoto = (index) => {
        const updatedPhotos = photos.filter((_, i) => i !== index);
        const updatedPreviews = photoPreviews.filter((_, i) => i !== index);
        setPhotos(updatedPhotos);
        setPhotoPreviews(updatedPreviews);
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
    
        const selectedStateName = states.find(
            (state) => state.id === selectedState
        )?.name;
        const selectedDistrictName = districts.find(
            (district) => district.id === selectedDistrict
        )?.name;
        const selectedCityName = cities.find(
            (city) => city.id === selectedCity
        )?.name;
    
        console.log("Form Data:", formData);
        console.log("Selected State:", selectedStateName);
        console.log("Selected District:", selectedDistrictName);
        console.log("Selected City:", selectedCityName);
    
        const data = new FormData();
        for (const key in formData) {
            data.append(key, formData[key]);
        }
        data.append("stateName", selectedStateName || "");
        data.append("districtName", selectedDistrictName || "");
        data.append("cityName", selectedCityName || "");
    
        photos.forEach((photo) => {
            data.append("photos", photo);
        });
    
        try {
             await axios.post(`${config.apiURL}/hotelRoute/hotels`, data, {
                headers: { "Content-Type": "multipart/form-data" },
            });   
            // Success feedback
            setSnackbarMessage("Hotel posted successfully!");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
    
            // Navigate to home or reset fields
            setFormData({
                hotelName: "",
                roomType: "",
                amenities: "",
                foodOption: "",
                pricePerNight: "",
                totalRooms: "",
                availableRooms: "",
                description: "",
                location: "",
                contactName: "",
                contactNumber: "",
            });
            setPhotos([]);
            setPhotoPreviews([]);
            navigate("/");
        } catch (error) {
            console.error("Error posting hotel:", error);
            setSnackbarMessage("Failed to post hotel. Please try again.");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        } finally {
            setIsSubmitting(false);
        }
    };
    
    return (
        <>
            <Navbar />
            <div className="hotel-post-container">
                <form className="hotel-post-form" onSubmit={handleSubmit}>
                    <h3>Post Your Hotel</h3>

                    {/* Form fields */}
                    {/* Hotel Name, Room Type, Amenities, Food Options, etc. */}
                    {/* Add the file upload field here */}


                    <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <label htmlFor="hotelName">Hotel Name</label>
                                <input
                                    id="hotelName"
                                    name="hotelName"
                                    type="text"
                                    value={formData.hotelName}
                                    onChange={handleInputChange}
                                    required
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <label htmlFor="roomType">Hotel Type</label>
                                <input
                                    id="roomType"
                                    name="roomType"
                                    type="text"
                                    placeholder="mention 5*, 3*"
                                    value={formData.roomType}
                                    onChange={handleInputChange}
                                    required
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>

                            {/* State, District, and City (unchanged) */}
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={4} md={4}>
                                    <TextField
                                        fullWidth
                                        select
                                        label="State"
                                        variant="outlined"
                                        value={selectedState}
                                        onChange={(e) => {
                                            setSelectedState(e.target.value);
                                            setSelectedDistrict("");
                                            setSelectedCity("");
                                        }}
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
                            <Grid item xs={12} sm={6}>
                                <label htmlFor="location">location</label>
                                <input
                                    id="location"
                                    name="location"
                                    type="text"
                                    value={formData.location}
                                    onChange={handleInputChange}
                                    required
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <label htmlFor="amenities">Amenities</label>
                                <input
                                    id="amenities"
                                    name="amenities"
                                    type="text"
                                    value={formData.amenities}
                                    onChange={handleInputChange}
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <label htmlFor="foodOption">Food Facility</label>
                                <input
                                    id="foodOption"
                                    name="foodOption"
                                    type="text"
                                    value={formData.foodOption}
                                    onChange={handleInputChange}
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <label htmlFor="pricePerNight">Price Per Oneday (₹)</label>
                                <input
                                    id="pricePerNight"
                                    name="pricePerNight"
                                    type="number"
                                    value={formData.pricePerNight}
                                    onChange={handleInputChange}
                                    required
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <label htmlFor="totalRooms">Total Rooms</label>
                                <input
                                    id="totalRooms"
                                    name="totalRooms"
                                    type="number"
                                    value={formData.totalRooms}
                                    onChange={handleInputChange}
                                    required
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <label htmlFor="availableRooms">Rent/sales Price</label>
                                <input
                                    id="availableRooms"
                                    name="availableRooms"
                                    type="number"
                                    value={formData.availableRooms}
                                    onChange={handleInputChange}
                                    required
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <label htmlFor="description">Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    required
                                    rows={4}
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <label htmlFor="contactName"> Name</label>
                                <input
                                    id="contactName"
                                    name="contactName"
                                    type="text"
                                    value={formData.contactName}
                                    onChange={handleInputChange}
                                    required
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <label htmlFor="contactNumber">Mobile Number</label>
                                <input
                                    id="contactNumber"
                                    name="contactNumber"
                                    type="text"
                                    value={formData.contactNumber}
                                    onChange={handleInputChange}
                                    required
                                    style={{ width: "100%", padding: "10px", margin: "5px 0", boxSizing: "border-box" }}
                                />
                            </Grid>
                    <Grid item xs={12}>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </Grid>
                    {/* Display photo previews */}
                    <Grid container spacing={2}>
                        {photoPreviews.map((preview, index) => (
                            <Grid item xs={4} key={index}>
                                <img
                                    src={preview}
                                    alt={`preview-${index}`}
                                    style={{ width: "100%" }}
                                />
                                <button
                                    type="button"
                                    onClick={() => handleRemovePhoto(index)}
                                >
                                    Remove
                                </button>
                            </Grid>
                        ))}
                    </Grid>
                    </Grid>

                    {/* Submit Button */}
                    <div className="submit-button-container">
          <button type="submit" className="submit-button" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                // onClose={() => setSnackbarOpen(false)}
                onClose={handleSnackbarClose}
            >
                <Alert   onClose={handleSnackbarClose}
                 severity={snackbarSeverity}
                 sx={{ width: "100%" }}>
                    {snackbarMessage}</Alert>
            </Snackbar>
            </form>
            </div>
        </>
    );
}

export default HotelPostForm;

