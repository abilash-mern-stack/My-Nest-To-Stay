// ========== LAND CONTROLLER (landController.js) ==========
const Land = require("../models/land");

const createLand = async (req, res) => {
    try {
        console.log("Request Body:", req.body);
        console.log("Uploaded Files:", req.files);

        const { 
            userId, 
            status, 
            listedBy, 
            landArea, 
            facing, 
            projectName, 
            description, 
            price, 
            location, 
            name, 
            phoneNumber, 
            purpose, 
            facilities, 
            stateName, 
            districtName, 
            cityName,
            // New fields for rent/lease
            leaseDuration,
            rentDuration,
            securityDeposit,
            availableFrom
        } = req.body;

        // Validation for required fields based on purpose
        if ((purpose === "Rent" || purpose === "Lease") && !securityDeposit) {
            return res.status(400).json({ 
                message: "Security deposit is required for rent/lease properties" 
            });
        }

        if (purpose === "Lease" && !leaseDuration) {
            return res.status(400).json({ 
                message: "Lease duration is required for lease properties" 
            });
        }

        // Validate phone number
        const phoneRegex = /^\+?[\d\s\-\(\)]{10,15}$/;
        if (!phoneRegex.test(phoneNumber)) {
            return res.status(400).json({ 
                message: "Please provide a valid phone number" 
            });
        }

        const photos = req.files ? req.files.map(file => file.path) : [];
        
        // Parse facilities if it's a string
        let parsedFacilities = facilities;
        if (typeof facilities === 'string') {
            try {
                parsedFacilities = JSON.parse(facilities);
            } catch (e) {
                parsedFacilities = facilities.split(',').map(f => f.trim());
            }
        }

        const landData = {
            userId,
            status,
            listedBy,
            landArea: parseFloat(landArea),
            facing,
            projectName,
            description,
            price: parseFloat(price),
            location,
            name: name.trim(),
            phoneNumber: phoneNumber.trim(),
            purpose,
            facilities: Array.isArray(parsedFacilities) ? parsedFacilities : [],
            stateName,
            districtName,
            cityName,
            photos
        };

        // Add additional fields for rent/lease
        if (purpose === "Rent" || purpose === "Lease") {
            if (securityDeposit) landData.securityDeposit = parseFloat(securityDeposit);
            if (availableFrom) landData.availableFrom = new Date(availableFrom);
        }

        if (purpose === "Lease" && leaseDuration) {
            landData.leaseDuration = parseInt(leaseDuration);
        }

        if (purpose === "Rent" && rentDuration) {
            landData.rentDuration = rentDuration;
        }

        const landAd = new Land(landData);
        await landAd.save();
        
        res.status(201).json({ 
            message: `Land ad for ${purpose.toLowerCase()} created successfully`, 
            landAd 
        });
    } catch (error) {
        console.error("Error in createLand:", error);
        if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ 
                message: "Validation failed", 
                errors: validationErrors 
            });
        }
        res.status(500).json({ 
            message: "Failed to create land ad", 
            error: error.message 
        });
    }
};

const getAllLands = async (req, res) => {
    try {
        const { purpose, minPrice, maxPrice, state, district, city, page = 1, limit = 10 } = req.query;
        
        // Build filter object
        const filter = {};
        if (purpose) filter.purpose = purpose;
        if (state) filter.stateName = new RegExp(state, 'i');
        if (district) filter.districtName = new RegExp(district, 'i');
        if (city) filter.cityName = new RegExp(city, 'i');
        
        // Price range filter
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = parseFloat(minPrice);
            if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);
        
        const lands = await Land.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));
            
        const total = await Land.countDocuments(filter);
        
        res.status(200).json({
            lands,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / parseInt(limit)),
                totalItems: total,
                hasNext: skip + lands.length < total,
                hasPrev: parseInt(page) > 1
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: "Failed to fetch lands", 
            error: error.message 
        });
    }
};

const getLandById = async (req, res) => {
    try {
        const { id } = req.params;
        const land = await Land.findById(id);
        if (!land) {
            return res.status(404).json({ message: "Land not found" });
        }
        res.status(200).json(land);
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: "Failed to fetch land", 
            error: error.message 
        });
    }
};

const getLandsByUserId = async (req, res) => {
    try {
        const { userId } = req.params;
        const { purpose } = req.query;
        
        const filter = { userId };
        if (purpose) filter.purpose = purpose;
        
        const lands = await Land.find(filter).sort({ createdAt: -1 });
        res.status(200).json(lands);
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: "Failed to fetch lands for user", 
            error: error.message 
        });
    }
};

const updateLand = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = { ...req.body };

        // Handle file uploads
        if (req.files && req.files.length > 0) {
            const photos = req.files.map(file => file.path);
            updatedData.photos = photos; 
        }

        // Parse facilities if it's a string
        if (updatedData.facilities && typeof updatedData.facilities === 'string') {
            try {
                updatedData.facilities = JSON.parse(updatedData.facilities);
            } catch (e) {
                updatedData.facilities = updatedData.facilities.split(',').map(f => f.trim());
            }
        }

        // Convert numeric fields
        if (updatedData.landArea) updatedData.landArea = parseFloat(updatedData.landArea);
        if (updatedData.price) updatedData.price = parseFloat(updatedData.price);
        if (updatedData.securityDeposit) updatedData.securityDeposit = parseFloat(updatedData.securityDeposit);
        if (updatedData.leaseDuration) updatedData.leaseDuration = parseInt(updatedData.leaseDuration);

        // Set updatedAt timestamp
        updatedData.updatedAt = new Date();

        const updatedLand = await Land.findByIdAndUpdate(id, updatedData, { 
            new: true,
            runValidators: true 
        });
        
        if (!updatedLand) {
            return res.status(404).json({ message: "Land not found" });
        }

        res.status(200).json({ 
            message: "Land updated successfully", 
            updatedLand 
        });
    } catch (error) {
        console.error(error);
        if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ 
                message: "Validation failed", 
                errors: validationErrors 
            });
        }
        res.status(500).json({ 
            message: "Failed to update land", 
            error: error.message 
        });
    }
};

const deleteLand = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedLand = await Land.findByIdAndDelete(id);
        if (!deletedLand) {
            return res.status(404).json({ message: "Land not found" });
        }
        res.status(200).json({ 
            message: "Land deleted successfully",
            deletedLand: {
                id: deletedLand._id,
                projectName: deletedLand.projectName,
                purpose: deletedLand.purpose
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: "Failed to delete land", 
            error: error.message 
        });
    }
};

const getUserLandData = async (req, res) => {
    try {
        const userId = req.userId; // Extract `userId` from the request (assumes authentication middleware is used)
        const { purpose, page = 1, limit = 10 } = req.query;
        
        const filter = { userId };
        if (purpose) filter.purpose = purpose;
        
        const skip = (parseInt(page) - 1) * parseInt(limit);
        
        const lands = await Land.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));
            
        const total = await Land.countDocuments(filter);
        
        res.status(200).json({
            lands,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / parseInt(limit)),
                totalItems: total
            }
        });
    } catch (error) {
        console.error("Error fetching user lands:", error);
        res.status(500).json({ 
            message: "Error fetching lands for the user", 
            error: error.message 
        });
    }
};

// New endpoint to get lands by purpose
const getLandsByPurpose = async (req, res) => {
    try {
        const { purpose } = req.params;
        const { page = 1, limit = 10, minPrice, maxPrice, state, district, city } = req.query;
        
        if (!["Sell", "Rent", "Lease"].includes(purpose)) {
            return res.status(400).json({ 
                message: "Invalid purpose. Must be Sell, Rent, or Lease" 
            });
        }
        
        const filter = { purpose };
        if (state) filter.stateName = new RegExp(state, 'i');
        if (district) filter.districtName = new RegExp(district, 'i');
        if (city) filter.cityName = new RegExp(city, 'i');
        
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = parseFloat(minPrice);
            if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);
        
        const lands = await Land.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));
            
        const total = await Land.countDocuments(filter);
        
        res.status(200).json({
            purpose,
            lands,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / parseInt(limit)),
                totalItems: total
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: `Failed to fetch lands for ${purpose}`, 
            error: error.message 
        });
    }
};

module.exports = {
    createLand,
    getAllLands,
    getLandById,
    getLandsByUserId,
    updateLand,
    deleteLand,
    getUserLandData,
    getLandsByPurpose, // New endpoint
};