const mongoose = require('mongoose');

const CivilSchema = new mongoose.Schema({
  Name: { 
    type: String, 
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters long'],
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: { 
    type: String, 
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email address']
  },
  projectName: { 
    type: String,
    trim: true,
    maxlength: [200, 'Project name cannot exceed 200 characters']
  },
  phoneNumber: { 
    type: String, 
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^[0-9+\-\s()]+$/, 'Please enter a valid phone number'],
    minlength: [10, 'Phone number must be at least 10 digits'],
    maxlength: [15, 'Phone number cannot exceed 15 digits']
  },
  describe: { 
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  constructionType: { 
    type: [String], 
    required: [true, 'At least one construction type is required'],
    validate: {
      validator: function(v) {
        return v && v.length > 0;
      },
      message: 'At least one construction type must be specified'
    }
  },
  experience: { 
    type: Number, 
    required: [true, 'Experience is required'],
    min: [0, 'Experience cannot be negative'],
    max: [50, 'Experience cannot exceed 50 years']
  },
  servicesProvided: { 
    type: [String], 
    required: [true, 'At least one service is required'],
    validate: {
      validator: function(v) {
        return v && v.length > 0;
      },
      message: 'At least one service must be provided'
    }
  },
  location: { 
    type: String, 
    required: [true, 'Location is required'],
    trim: true,
    minlength: [2, 'Location must be at least 2 characters long'],
    maxlength: [100, 'Location cannot exceed 100 characters']
  },
  profession: { 
    type: String, 
    required: [true, 'Profession is required'],
    trim: true,
    maxlength: [100, 'Profession cannot exceed 100 characters']
  },
  previousWorks: { 
    type: [String],
    default: [],
    validate: {
      validator: function(v) {
        return v.length <= 20; // Maximum 20 images
      },
      message: 'Cannot have more than 20 previous work images'
    }
  },
  category: { 
    type: String, 
    default: "civil",
    enum: ['civil', 'mechanical', 'electrical', 'software'],
    lowercase: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  totalProjects: {
    type: Number,
    min: 0,
    default: 0
  }
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better query performance
CivilSchema.index({ email: 1 });
CivilSchema.index({ location: 1 });
CivilSchema.index({ profession: 1 });
CivilSchema.index({ experience: -1 });
CivilSchema.index({ createdAt: -1 });

// Virtual for full profile URL
CivilSchema.virtual('profileUrl').get(function() {
  return `/api/civil/get/${this._id}`;
});

// Pre-save middleware to ensure email uniqueness with better error message
CivilSchema.pre('save', function(next) {
  if (this.isModified('email')) {
    this.email = this.email.toLowerCase().trim();
  }
  next();
});

// Static method to find engineers by location
CivilSchema.statics.findByLocation = function(location) {
  return this.find({ 
    location: { $regex: location, $options: 'i' },
    isActive: true 
  });
};

// Instance method to add previous work
CivilSchema.methods.addPreviousWork = function(imageUrl) {
  if (this.previousWorks.length >= 20) {
    throw new Error('Maximum 20 previous work images allowed');
  }
  this.previousWorks.push(imageUrl);
  return this.save();
};

// Instance method to remove previous work
CivilSchema.methods.removePreviousWork = function(imageUrl) {
  this.previousWorks = this.previousWorks.filter(img => img !== imageUrl);
  return this.save();
};

module.exports = mongoose.model('Civil', CivilSchema);