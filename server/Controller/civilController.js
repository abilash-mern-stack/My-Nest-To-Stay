const Engineer = require('../models/Civil');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadsDir = 'uploads/Engineer/';
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    // Generate unique filename with timestamp and random number
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const fileExtension = path.extname(file.originalname);
    cb(null, `engineer-${uniqueSuffix}${fileExtension}`);
  }
});

// File filter to allow only images
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

// Configure multer with limits
const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
    files: 10 // Maximum 10 files
  }
});

// Upload single image endpoint
exports.uploadImage = async (req, res) => {
  const uploadSingle = upload.single('image');
  
  uploadSingle(req, res, (err) => {
    if (err) {
      console.error('Upload error:', err);
      
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({ error: 'File too large. Maximum size is 5MB.' });
        } else if (err.code === 'LIMIT_FILE_COUNT') {
          return res.status(400).json({ error: 'Too many files. Maximum 10 files allowed.' });
        }
        return res.status(400).json({ error: err.message });
      }
      
      return res.status(400).json({ error: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Return the file path relative to the server root
    const imageUrl = `/uploads/Engineer/${req.file.filename}`;
    
    res.status(200).json({
      message: 'Image uploaded successfully',
      imageUrl: imageUrl,
      filename: req.file.filename
    });
  });
};

// Create engineer with validation
exports.createEngineer = async (req, res) => {
  try {
    // Validate required fields
    const requiredFields = ['Name', 'email', 'phoneNumber', 'experience', 'profession', 'location'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        message: `Missing required fields: ${missingFields.join(', ')}` 
      });
    }

    // Validate arrays
    if (!req.body.constructionType || req.body.constructionType.length === 0) {
      return res.status(400).json({ 
        message: 'At least one construction type is required' 
      });
    }

    if (!req.body.servicesProvided || req.body.servicesProvided.length === 0) {
      return res.status(400).json({ 
        message: 'At least one service must be provided' 
      });
    }

    // Create engineer
    const engineer = new Engineer({
      ...req.body,
      category: "civil",
      createdAt: new Date(),
      updatedAt: new Date()
    });

    const savedEngineer = await engineer.save();
    
    res.status(201).json({
      message: 'Engineer created successfully',
      engineer: savedEngineer
    });
  } catch (error) {
    console.error('Error creating engineer:', error);
    
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        message: 'Validation error',
        errors: validationErrors 
      });
    }
    
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: 'Engineer with this email already exists' 
      });
    }
    
    res.status(500).json({ 
      message: 'Internal server error',
      error: error.message 
    });
  }
};

// Get all engineers
exports.getAllEngineers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const engineers = await Engineer.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Engineer.countDocuments();

    res.json({
      engineers,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Error fetching engineers:', error);
    res.status(500).json({ message: 'Error fetching engineers', error: error.message });
  }
};

// Get engineer by ID
exports.getEngineerById = async (req, res) => {
  try {
    const engineer = await Engineer.findById(req.params.id);
    
    if (!engineer) {
      return res.status(404).json({ message: 'Engineer not found' });
    }
    
    res.json(engineer);
  } catch (error) {
    console.error('Error fetching engineer:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid engineer ID' });
    }
    
    res.status(500).json({ message: 'Error fetching engineer', error: error.message });
  }
};

// Update engineer by ID
exports.updateEngineer = async (req, res) => {
  try {
    const updates = { ...req.body, updatedAt: new Date() };
    
    const engineer = await Engineer.findByIdAndUpdate(
      req.params.id, 
      updates, 
      { new: true, runValidators: true }
    );
    
    if (!engineer) {
      return res.status(404).json({ message: 'Engineer not found' });
    }
    
    res.json({
      message: 'Engineer updated successfully',
      engineer
    });
  } catch (error) {
    console.error('Error updating engineer:', error);
    
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        message: 'Validation error',
        errors: validationErrors 
      });
    }
    
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid engineer ID' });
    }
    
    res.status(500).json({ message: 'Error updating engineer', error: error.message });
  }
};

// Delete engineer by ID
exports.deleteEngineer = async (req, res) => {
  try {
    const engineer = await Engineer.findById(req.params.id);
    
    if (!engineer) {
      return res.status(404).json({ message: 'Engineer not found' });
    }

    // Delete associated images
    if (engineer.previousWorks && engineer.previousWorks.length > 0) {
      engineer.previousWorks.forEach(imagePath => {
        const fullPath = path.join(__dirname, '..', '..', imagePath);
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      });
    }

    await Engineer.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Engineer and associated images deleted successfully' });
  } catch (error) {
    console.error('Error deleting engineer:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid engineer ID' });
    }
    
    res.status(500).json({ message: 'Error deleting engineer', error: error.message });
  }
};

// Delete specific image
exports.deleteImage = async (req, res) => {
  try {
    const { engineerId, imageUrl } = req.body;
    
    if (!engineerId || !imageUrl) {
      return res.status(400).json({ message: 'Engineer ID and image URL are required' });
    }

    const engineer = await Engineer.findById(engineerId);
    
    if (!engineer) {
      return res.status(404).json({ message: 'Engineer not found' });
    }

    // Remove image from previousWorks array
    engineer.previousWorks = engineer.previousWorks.filter(img => img !== imageUrl);
    await engineer.save();

    // Delete physical file
    const fullPath = path.join(__dirname, '..', '..', imageUrl);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }

    res.json({ message: 'Image deleted successfully' });
  } catch (error) {
    console.error('Error deleting image:', error);
    res.status(500).json({ message: 'Error deleting image', error: error.message });
  }
};