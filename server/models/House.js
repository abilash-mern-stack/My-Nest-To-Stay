const mongoose = require("mongoose");

const houseSchema = new mongoose.Schema({
    // User Reference
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    },

    // Property Details
    type: { 
        type: String, 
        required: [true, 'Property type is required'],
        enum: ["Apartments", "Builder Floors", "Farm Houses", "Houses & Villas"]
    },
    bedrooms: { 
        type: String, 
        required: [true, 'Number of bedrooms is required'],
        enum: ["1", "2", "3", "4", "4+"]
    },
    bathrooms: { 
        type: String, 
        required: [true, 'Number of bathrooms is required'],
        enum: ["1", "2", "3", "4", "4+"]
    },
    furnishing: { 
        type: String, 
        required: [true, 'Furnishing type is required'],
        enum: ["Furnished", "Semi-Furnished", "Unfurnished"]
    },
    constructionStatus: { 
        type: String, 
        required: [true, 'Construction status is required'],
        enum: ["New Launch", "Ready to Move", "Under Construction"]
    },
    listedBy: { 
        type: String, 
        required: [true, 'Listed by is required'],
        enum: ["Builder", "Dealer", "Owner"]
    },

    // Dimensions
    superBuiltupArea: { 
        type: Number, 
        min: [0, 'Area cannot be negative']
    },
    carpetArea: { 
        type: Number, 
        min: [0, 'Area cannot be negative']
    },
    maintenance: { 
        type: Number, 
        min: [0, 'Maintenance cannot be negative']
    },

    // Floor Details
    totalFloors: { 
        type: Number, 
        required: [true, 'Total floors is required'],
        min: [0, 'Minimum 1 floor required']
    },
    floorNo: { 
        type: Number, 
        required: [true, 'Floor number is required'],
        min: [0, 'Floor number cannot be negative']
    },

    // Additional Features
    carParking: { 
        type: String, 
        required: [true, 'Car parking info is required'],
        enum: ["0", "1", "2", "3", "3+"]
    },
    facing: { 
        type: String, 
        required: [true, 'Facing direction is required'],
        enum: ["East", "West", "North", "South"]
    },

    // Listing Details
    projectName: { 
        type: String, 
        required: [true, 'Project name is required'],
        trim: true,
        maxlength: [100, 'Project name cannot exceed 100 characters']
    },
    adTitle: { 
        type: String, 
        required: [true, 'Ad title is required'],
        trim: true,
        maxlength: [120, 'Ad title cannot exceed 120 characters']
    },
    description: { 
        type: String, 
        required: [true, 'Description is required'],
        trim: true,
        maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    price: { 
        type: Number, 
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative']
    },

    // Location Details
    location: { 
        type: String, 
        required: [true, 'Location address is required'],
        trim: true,
        maxlength: [200, 'Address cannot exceed 200 characters']
    },
    stateName: { 
        type: String, 
        required: [true, 'State is required'],
        trim: true
    },
    districtName: {
        type: String,
        trim: true
    },
    cityName: {
        type: String,
        trim: true
    },

    // Contact Info
    name: { 
        type: String, 
        required: [true, 'Contact name is required'],
        trim: true,
        maxlength: [50, 'Name cannot exceed 50 characters']
    },
    phoneNumber: { 
        type: String, 
        required: [true, 'Phone number is required'],
        validate: {
            validator: function(v) {
                return /^\d{10}$/.test(v);
            },
            message: props => `${props.value} is not a valid 10-digit phone number!`
        }
    },

    // Listing Meta
    purpose: { 
        type: String, 
        required: [true, 'Purpose is required'],
        enum: {
          values: ["Rent/Lease", "Sale"],
          message: 'Purpose must be "Rent/Lease" or "Sale"',
        },
        set: (value) => {
          if (value.toLowerCase() === "sale") return "Sale";
          return value; // Keep "Rent/Lease" as-is
        }
      },
    photos: {
        type: [String],
        validate: {
            validator: function(v) {
                return v.length <= 20;
            },
            message: 'Maximum 20 photos allowed'
        }
    },
    category: { 
        type: String, 
        default: "house" 
    }

}, { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for formatted price display
houseSchema.virtual('formattedPrice').get(function() {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(this.price);
});

module.exports = mongoose.model("House", houseSchema);