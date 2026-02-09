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
import './landview.css';

// Alert component for Snackbar
const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const SellerLandView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [land, setLand] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [editedLand, setEditedLand] = useState({
        name: "",
        price: "",
        location: "",
        area: "",
        description: ""
    });

    // Snackbar state
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState("success");

    useEffect(() => {
        const fetchLand = async () => {
            try {
                const response = await axios.get(`${config.apiURL}/landRoute/land/${id}`);
                setLand(response.data);
                setEditedLand(response.data); // Populate the editedLand state with current data
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchLand();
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
            await axios.delete(`${config.apiURL}/landRoute/land/${id}`);
            setOpenDeleteDialog(false);
            setSnackbarMessage("Land item deleted successfully!");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            navigate("/sellDashBoard");
        } catch (err) {
            setSnackbarMessage("Failed to delete land item.");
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
        setEditedLand((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSaveEdit = async () => {
        setIsProcessing(true);
        try {
            await axios.put(`${config.apiURL}/landRoute/land/${id}`, editedLand);
            setOpenEditDialog(false);
            setSnackbarMessage("Land item updated successfully!");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            // Optionally, refetch land data to reflect updated state
            setLand(editedLand);
        } catch (err) {
            setSnackbarMessage("Failed to update land item.");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        } finally {
            setIsProcessing(false);
        }
    };

    if (error) return <p>Error: {error}</p>;
    if (loading) return <p>Loading...</p>;
    if (!land) return <p>No land data available.</p>;

    return (
        <>
            <Navbar />
            <div className="landview-container">
                <div className="landview-card">
                    <div className="landview-image-preview-container">
                        {land.photos && land.photos.length > 0 ? (
                            <img
                                src={`${config.apiURL}/${land.photos[0]}`}
                                alt="Land Preview"
                                className="landview-image-preview"
                                onClick={() => handleImageClick(`${config.apiURL}/${land.photos[0]}`)}
                            />
                        ) : (
                            <p>No images available</p>
                        )}
                    </div>

                    <div className="landview-details-section">
                        <h2 className="landview-title">{land.name || "N/A"}</h2>
                        <p><strong>Project Name:</strong> {land.projectName || 'N/A'}</p>
                        <p><strong>Location:</strong> {land.location || 'N/A'}</p>
                        <p><strong>Land Area:</strong> {land.landArea || 'N/A'} sqft</p>
                        <p><strong>Facing:</strong> {land.facing || 'N/A'}</p>
                        <p><strong>Status:</strong> {land.status || 'N/A'}</p>
                        <p><strong>Listed By:</strong> {land.listedBy || 'N/A'}</p>
                        <p><strong>Price:</strong> {land.price || 'N/A'} INR</p>
                        <p><strong>Description:</strong> {land.description || 'N/A'}</p>
                        <p><strong>Purpose:</strong> {land.purpose || 'N/A'}</p>
                        <p><strong>Contact Name:</strong> {land.name || 'N/A'}</p>
                        <p><strong>Phone Number:</strong> {land.phoneNumber || 'N/A'}</p>


                        <div className="landview-action-buttons">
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

            {/* Edit Land Dialog */}
            <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)}>
                <DialogTitle>Edit Land Item</DialogTitle>
                <DialogContent>
                    <form>
                        <p><strong>Price:</strong>
                            <input
                                type="number"
                                name="price"
                                value={editedLand.price}
                                onChange={handleEditChange}
                            /> INR
                        </p>

                        <p><strong>Location:</strong>
                            <input
                                type="text"
                                name="location"
                                value={editedLand.location}
                                onChange={handleEditChange}
                            />
                        </p>

                        <p><strong>Land Area:</strong>
                            <input
                                type="text"
                                name="area"
                                value={editedLand.area}
                                onChange={handleEditChange}
                            /> sqft
                        </p>

                        <p><strong>Facing:</strong>
                            <input
                                type="text"
                                name="facing"
                                value={editedLand.facing}
                                onChange={handleEditChange}
                            />
                        </p>

                        <p><strong>Status:</strong>
                            <input
                                type="text"
                                name="status"
                                value={editedLand.status}
                                onChange={handleEditChange}
                            />
                        </p>

                        <p><strong>Listed By:</strong>
                            <input
                                type="text"
                                name="listedBy"
                                value={editedLand.listedBy}
                                onChange={handleEditChange}
                            />
                        </p>

                        <p><strong>Description:</strong>
                            <textarea
                                name="description"
                                value={editedLand.description}
                                onChange={handleEditChange}
                            />
                        </p>

                        <p><strong>Purpose:</strong>
                            <input
                                type="text"
                                name="purpose"
                                value={editedLand.purpose}
                                onChange={handleEditChange}
                            />
                        </p>

                        <p><strong>Contact Name:</strong>
                            <input
                                type="text"
                                name="name"
                                value={editedLand.name}
                                onChange={handleEditChange}
                            />
                        </p>

                        <p><strong>Phone Number:</strong>
                            <input
                                type="text"
                                name="phoneNumber"
                                value={editedLand.phoneNumber}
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
                <DialogTitle>Delete Land Item</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this land item?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCancelDelete} color="primary">Cancel</Button>
                    <Button onClick={handleConfirmDelete} color="secondary" disabled={isProcessing}>Delete</Button>
                </DialogActions>
            </Dialog>

            {/* Image Modal */}
            <Dialog open={isModalOpen} onClose={handleCloseModal}>
                <img src={selectedImage} alt="Land" style={{ width: "100%", height: "auto" }} />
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

export default SellerLandView;
