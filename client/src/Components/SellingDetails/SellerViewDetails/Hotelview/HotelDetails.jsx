import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import config from "../../../../config";
import Navbar from "../../../Navbar/Navbar";
import Footer from "../../../Footer/Footer";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import './hotelview.css';

// Alert component for Snackbar
const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const SellerHotelView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [editedHotel, setEditedHotel] = useState({
        hotelName: "",
        roomType: "",
        amenities: [],
        foodOption: "",
        pricePerNight: "",
        totalRooms: "",
        availableRooms: "",
        description: "",
        stateName: "",
        districtName: "",
        cityName: "",
        location: "",
        contactName: "",
        contactNumber: ""
    });

    // Snackbar state
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState("success");

    useEffect(() => {
        const fetchHotel = async () => {
            try {
                const response = await axios.get(`${config.apiURL}/hotelRoute/hotels/${id}`);
                setHotel(response.data);
                setEditedHotel(response.data); // Populate the editedHotel state with current data
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchHotel();
    }, [id]);

    const handleImageClick = (imageUrl) => {
        setSelectedImage(imageUrl);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedImage(null);
    };

    const handleDeleteClick = () => {
        setOpenDeleteDialog(true);
    };

    const handleConfirmDelete = async () => {
        setIsProcessing(true);
        try {
            await axios.delete(`${config.apiURL}/hotelRoute/hotels/${id}`);
            setOpenDeleteDialog(false);
            setSnackbarMessage("Hotel item deleted successfully!");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            navigate("/sellDashBoard");
        } catch (err) {
            setSnackbarMessage("Failed to delete hotel item.");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleCancelDelete = () => {
        setOpenDeleteDialog(false);
    };

    const handleSnackbarClose = () => {
        setSnackbarOpen(false);
    };

    const handleEditClick = () => {
        setOpenEditDialog(true);
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditedHotel((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSaveEdit = async () => {
        setIsProcessing(true);
        try {
            await axios.put(`${config.apiURL}/hotelRoute/hotels/${id}`, editedHotel);
            setOpenEditDialog(false);
            setSnackbarMessage("Hotel item updated successfully!");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            setHotel(editedHotel);
        } catch (err) {
            setSnackbarMessage("Failed to update hotel item.");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        } finally {
            setIsProcessing(false);
        }
    };

    if (error) return <p>Error: {error}</p>;
    if (loading) return <p>Loading...</p>;
    if (!hotel) return <p>No hotel data available.</p>;

    return (
        <>
            <Navbar />
            <div className="hotelview-container">
                <div className="hotelview-card">
                    <div className="hotelview-image-preview-container">
                        {hotel.photos && hotel.photos.length > 0 ? (
                            <img
                                src={`${config.apiURL}/${hotel.photos[0]}`}
                                alt="Hotel Preview"
                                className="hotelview-image-preview"
                                onClick={() => handleImageClick(`${config.apiURL}/${hotel.photos[0]}`)}
                            />
                        ) : (
                            <p>No images available</p>
                        )}
                    </div>

                    <div className="hotelview-details-section">
                        <h2 className="hotelview-title">{hotel.hotelName || "N/A"}</h2>
                        <p><strong>Room Type:</strong> {hotel.roomType || 'N/A'}</p>
                        <p><strong>Amenities:</strong> {hotel.amenities.join(", ") || 'N/A'}</p>
                        <p><strong>Food Option:</strong> {hotel.foodOption || 'N/A'}</p>
                        <p><strong>Price Per Night:</strong> {hotel.pricePerNight || 'N/A'} INR</p>
                        <p><strong>Total Rooms:</strong> {hotel.totalRooms || 'N/A'}</p>
                        <p><strong>Available Rooms:</strong> {hotel.availableRooms || 'N/A'}</p>
                        <p><strong>Description:</strong> {hotel.description || 'N/A'}</p>
                        <p><strong>State:</strong> {hotel.stateName || 'N/A'}</p>
                        <p><strong>District:</strong> {hotel.districtName || 'N/A'}</p>
                        <p><strong>City:</strong> {hotel.cityName || 'N/A'}</p>
                        <p><strong>Location:</strong> {hotel.location || 'N/A'}</p>
                        <p><strong>Contact Name:</strong> {hotel.contactName || 'N/A'}</p>
                        <p><strong>Phone Number:</strong> {hotel.contactNumber || 'N/A'}</p>

                        <div className="hotelview-action-buttons">
                            <Button onClick={handleEditClick} variant="outlined" color="primary">
                                Edit
                            </Button>
                            <Button onClick={handleDeleteClick} disabled={isProcessing} variant="outlined" color="secondary">
                                Delete
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Hotel Dialog */}
            <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)}>
                <DialogTitle>Edit Hotel Item</DialogTitle>
                <DialogContent>
                    <form>
                        <p><strong>Hotel Name:</strong>
                            <input
                                type="text"
                                name="hotelName"
                                value={editedHotel.hotelName}
                                onChange={handleEditChange}
                            />
                        </p>
                        <p><strong>Room Type:</strong>
                            <input
                                type="text"
                                name="roomType"
                                value={editedHotel.roomType}
                                onChange={handleEditChange}
                            />
                        </p>
                        <p><strong>Amenities:</strong>
                            <input
                                type="text"
                                name="amenities"
                                value={editedHotel.amenities.join(", ")}
                                onChange={(e) => handleEditChange({ target: { name: 'amenities', value: e.target.value.split(", ") } })}
                            />
                        </p>
                        <p><strong>Food Option:</strong>
                            <input
                                type="text"
                                name="foodOption"
                                value={editedHotel.foodOption}
                                onChange={handleEditChange}
                            />
                        </p>
                        <p><strong>Price Per Night:</strong>
                            <input
                                type="number"
                                name="pricePerNight"
                                value={editedHotel.pricePerNight}
                                onChange={handleEditChange}
                            /> INR
                        </p>
                        <p><strong>Total Rooms:</strong>
                            <input
                                type="number"
                                name="totalRooms"
                                value={editedHotel.totalRooms}
                                onChange={handleEditChange}
                            />
                        </p>
                        <p><strong>Available Rooms:</strong>
                            <input
                                type="number"
                                name="availableRooms"
                                value={editedHotel.availableRooms}
                                onChange={handleEditChange}
                            />
                        </p>
                        <p><strong>Description:</strong>
                            <textarea
                                name="description"
                                value={editedHotel.description}
                                onChange={handleEditChange}
                            />
                        </p>
                        <p><strong>Location:</strong>
                            <input
                                type="text"
                                name="location"
                                value={editedHotel.location}
                                onChange={handleEditChange}
                            />
                        </p>
                        <p><strong>Contact Name:</strong>
                            <input
                                type="text"
                                name="contactName"
                                value={editedHotel.contactName}
                                onChange={handleEditChange}
                            />
                        </p>
                        <p><strong>Phone Number:</strong>
                            <input
                                type="text"
                                name="contactNumber"
                                value={editedHotel.contactNumber}
                                onChange={handleEditChange}
                            />
                        </p>
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenEditDialog(false)} color="primary">Cancel</Button>
                    <Button onClick={handleSaveEdit} color="secondary" disabled={isProcessing}>Save</Button>
                </DialogActions>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={openDeleteDialog} onClose={handleCancelDelete}>
                <DialogTitle>Delete Hotel Item</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this hotel item?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCancelDelete} color="primary">Cancel</Button>
                    <Button onClick={handleConfirmDelete} color="secondary" disabled={isProcessing}>Delete</Button>
                </DialogActions>
            </Dialog>

            {/* Image Modal */}
            <Dialog open={isModalOpen} onClose={handleCloseModal}>
                <img src={selectedImage} alt="Hotel" style={{ width: "100%", height: "auto" }} />
            </Dialog>

            {/* Snackbar for notifications */}
            <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={handleSnackbarClose}>
                <Alert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: "100%" }}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>

            <Footer />
        </>
    );
};

export default SellerHotelView;
