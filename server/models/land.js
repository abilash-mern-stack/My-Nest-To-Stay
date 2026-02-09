// ========== LAND MODEL (land.js) ==========
const mongoose = require("mongoose");

const landSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ["New Launch", "Ready to Sale", "Urgent Sale", "Ready to Rent", "Available for Lease"],
        required: true,
    },
    listedBy: {
        type: String,
        enum: ["Dealer", "Owner"],
        required: true,
    },
    landArea: {
        type: Number,
        required: true,
    },
    facing: {
        type: String,
        enum: ['North', 'South', 'East', 'West'], 
        required: true,
    },
    projectName: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    priceType: {
        type: String,
        enum: ["total", "monthly", "yearly"],
        default: "total", // total for sale, monthly for rent, yearly for lease
    },
    location: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
        required: true,
        validate: {
            validator: function(v) {
                return /^\+?[\d\s\-\(\)]{10,15}$/.test(v);
            },
            message: props => `${props.value} is not a valid phone number!`
        }
    },
    purpose: {
        type: String,
        enum: ["Sell", "Rent", "Lease"], // Updated to include Rent and Lease
        required: true,
    },
    facilities: {
        type: [String], 
        default: [],
    },
    stateName: {
        type: String,
    },
    districtName: {
        type: String,
    },
    cityName: {
        type: String,
    },
    photos: {
        type: [String], 
        default: [],
    },
    category: { 
        type: String, 
        default: "land" 
    },
    // Additional fields for rent/lease
    leaseDuration: {
        type: Number, // in months for lease
        required: function() {
            return this.purpose === "Lease";
        }
    },
    rentDuration: {
        type: String,
        enum: ["monthly", "quarterly", "yearly"],
        required: function() {
            return this.purpose === "Rent";
        },
        default: "monthly"
    },
    securityDeposit: {
        type: Number,
        required: function() {
            return this.purpose === "Rent" || this.purpose === "Lease";
        }
    },
    availableFrom: {
        type: Date,
        required: function() {
            return this.purpose === "Rent" || this.purpose === "Lease";
        }
    },
    // Timestamps
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field before saving
landSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    
    // Set priceType based on purpose
    if (this.purpose === "Rent") {
        this.priceType = "monthly";
    } else if (this.purpose === "Lease") {
        this.priceType = "yearly";
    } else {
        this.priceType = "total";
    }
    
    next();
});

const Land = mongoose.model("Land", landSchema);
module.exports = Land;