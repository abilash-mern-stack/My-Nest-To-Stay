const MetaRegister = require('../models/metaregister');

// POST: Register a new user
exports.registerUser = async (req, res) => {
  const { name, phone } = req.body;

  try {
    // Check if user already exists by phone
    let user = await MetaRegister.findOne({ phone });
    if (user) {
      return res.status(400).json({ msg: 'User with this phone number already exists' });
    }

    // Save new user
    user = new MetaRegister({ name, phone });
    await user.save();

    res.status(201).json({ 
      success: true,
      msg: 'User registered successfully',
      data: user 
    });
  } catch (err) {
    console.error('Server error:', err.message);
    
    // Handle duplicate key error for phone
    if (err.code === 11000) {
      return res.status(400).json({ 
        success: false,
        msg: 'User with this phone number already exists' 
      });
    }
    
    res.status(500).json({ 
      success: false,
      msg: 'Server error' 
    });
  }
};

// GET: Total number of registrations
exports.getTotalRegistrations = async (req, res) => {
  try {
    const count = await MetaRegister.countDocuments();
    res.json({ 
      success: true,
      count 
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Server error' 
    });
  }
};

// GET: Recent registrations (last 10)
exports.getRecentRegistrations = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const registrations = await MetaRegister.find()
      .sort({ createdAt: -1 })
      .limit(limit);
    
    res.json({ 
      success: true,
      count: registrations.length,
      registrations 
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Server error' 
    });
  }
};

// GET: Registration statistics (today, week, month)
exports.getRegistrationStats = async (req, res) => {
  try {
    const now = new Date();
    
    // Today's start (midnight)
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    // Week ago
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    // Month ago
    const monthAgo = new Date(now);
    monthAgo.setDate(monthAgo.getDate() - 30);

    // Get all counts in parallel for better performance
    const [todayCount, weekCount, monthCount, totalCount] = await Promise.all([
      MetaRegister.countDocuments({ createdAt: { $gte: todayStart } }),
      MetaRegister.countDocuments({ createdAt: { $gte: weekAgo } }),
      MetaRegister.countDocuments({ createdAt: { $gte: monthAgo } }),
      MetaRegister.countDocuments()
    ]);

    res.json({ 
      success: true,
      today: todayCount,
      week: weekCount,
      month: monthCount,
      total: totalCount
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Server error' 
    });
  }
};

// GET: Single registration by ID (optional)
exports.getRegistrationById = async (req, res) => {
  try {
    const registration = await MetaRegister.findById(req.params.id);
    
    if (!registration) {
      return res.status(404).json({ 
        success: false,
        msg: 'Registration not found' 
      });
    }
    
    res.json({ 
      success: true,
      registration 
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Server error' 
    });
  }
};

// GET: Check if phone number exists
exports.checkPhoneExists = async (req, res) => {
  try {
    const { phone } = req.params;
    
    const user = await MetaRegister.findOne({ phone });
    
    if (user) {
      return res.json({ 
        success: true,
        exists: true,
        message: 'Phone number is registered',
        data: { name: user.name, phone: user.phone }
      });
    }
    
    res.json({ 
      success: true,
      exists: false,
      message: 'Phone number not found'
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Server error' 
    });
  }
};
