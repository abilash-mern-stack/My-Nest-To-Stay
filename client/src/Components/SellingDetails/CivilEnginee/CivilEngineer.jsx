import React, { useState, useEffect } from 'react';
import config from '../../../config';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import axios from 'axios';
import Navbar from '../../Navbar/Navbar';

const CivilEngineer = () => {
  const [formData, setFormData] = useState({
    Name: '',
    email: '',
    projectName: '',
    phoneNumber: '',
    describe: '',
    constructionType: [],
    experience: '',
    servicesProvided: [],
    location: '',
    profession: '',
    previousWorks: []
  });

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('error');
  const [locationType, setLocationType] = useState('');
  const [customLocation, setCustomLocation] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      const authToken = localStorage.getItem('authToken');

      if (authToken) {
        try {
          const response = await axios.get(`${config.apiURL}/api/getprofile`, {
            headers: {
              Authorization: `Bearer ${authToken}`,
            },
          });
          const { username, email, phoneNumber } = response.data;
          setFormData((prevData) => ({
            ...prevData,
            Name: username,
            email,
            phoneNumber,
          }));
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      }
    };

    fetchUserData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    const newTypes = checked
      ? [...formData.constructionType, value]
      : formData.constructionType.filter((type) => type !== value);
    setFormData({ ...formData, constructionType: newTypes });
  };

  const handleServicesChange = (e) => {
    const { value, checked } = e.target;
    const newServices = checked
      ? [...formData.servicesProvided, value]
      : formData.servicesProvided.filter((service) => service !== value);
    setFormData({ ...formData, servicesProvided: newServices });
  };

  const handleLocationTypeChange = (e) => {
    const type = e.target.value;
    setLocationType(type);
    setFormData({
      ...formData,
      location: type === 'tamilnadu' ? 'All over Tamilnadu' : customLocation
    });
  };

  const handleCustomLocationChange = (e) => {
    const value = e.target.value;
    setCustomLocation(value);
    if (locationType === 'others') {
      setFormData({ ...formData, location: value });
    }
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    
    if (files.length === 0) return;

    setUploading(true);
    const uploadedImages = [];
    
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Validate file type
        if (!file.type.startsWith('image/')) {
          setSnackbarMessage(`File ${file.name} is not an image`);
          setSnackbarSeverity('error');
          setSnackbarOpen(true);
          continue;
        }

        // Validate file size (5MB limit)
        if (file.size > 5 * 1024 * 1024) {
          setSnackbarMessage(`File ${file.name} is too large. Maximum size is 5MB`);
          setSnackbarSeverity('error');
          setSnackbarOpen(true);
          continue;
        }

        const formDataToUpload = new FormData();
        formDataToUpload.append('image', file);
        
        const response = await axios.post(`${config.apiURL}/civil/upload`, formDataToUpload, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        
        if (response.data && response.data.imageUrl) {
          uploadedImages.push(response.data.imageUrl);
        }
      }
      
      if (uploadedImages.length > 0) {
        setFormData(prevData => ({
          ...prevData,
          previousWorks: [...prevData.previousWorks, ...uploadedImages]
        }));
        
        setSnackbarMessage(`${uploadedImages.length} image(s) uploaded successfully!`);
        setSnackbarSeverity('success');
        setSnackbarOpen(true);
      }
    } catch (error) {
      console.error('Error uploading images:', error);
      setSnackbarMessage(error.response?.data?.error || 'Error uploading images. Please try again.');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setUploading(false);
      // Clear the input
      e.target.value = '';
    }
  };

  const removeImage = (indexToRemove) => {
    setFormData(prevData => ({
      ...prevData,
      previousWorks: prevData.previousWorks.filter((_, index) => index !== indexToRemove)
    }));
  };

  const validateForm = () => {
    const requiredFields = [
      { field: 'Name', label: 'Name' },
      { field: 'email', label: 'Email' },
      { field: 'phoneNumber', label: 'Phone Number' },
      { field: 'experience', label: 'Experience' },
      { field: 'profession', label: 'Profession' },
      { field: 'location', label: 'Location' }
    ];

    for (const { field, label } of requiredFields) {
      if (!formData[field] || formData[field].toString().trim() === '') {
        setSnackbarMessage(`${label} is required.`);
        setSnackbarSeverity('error');
        setSnackbarOpen(true);
        return false;
      }
    }

    if (formData.constructionType.length === 0) {
      setSnackbarMessage('At least one construction type must be selected.');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return false;
    }

    if (formData.servicesProvided.length === 0) {
      setSnackbarMessage('At least one service must be provided.');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSnackbarMessage('Please enter a valid email address.');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return false;
    }

    // Phone number validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phoneNumber.replace(/\D/g, ''))) {
      setSnackbarMessage('Please enter a valid 10-digit phone number.');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const response = await axios.post(`${config.apiURL}/civil/create`, {
        ...formData,
        category: "civil"
      });

      if (response.status === 201) {
        setSnackbarMessage('Form submitted successfully!');
        setSnackbarSeverity('success');
        setSnackbarOpen(true);
        resetForm();
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      const errorMessage = error.response?.data?.message || 'Error submitting form. Please try again.';
      setSnackbarMessage(errorMessage);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };

  const resetForm = () => {
    setFormData({
      Name: '',
      email: '',
      projectName: '',
      phoneNumber: '',
      describe: '',
      constructionType: [],
      experience: '',
      servicesProvided: [],
      location: '',
      profession: '',
      previousWorks: []
    });
    setLocationType('');
    setCustomLocation('');
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <Navbar />
      <form onSubmit={handleSubmit} className="registration-form">
        <h2>Engineer Registration Form</h2>

        {/* Name */}
        <label htmlFor="Name">Name *</label>
        <input
          type="text"
          name="Name"
          placeholder="Full Name"
          value={formData.Name}
          onChange={handleChange}
          required
        />

        {/* Email */}
        <label htmlFor="email">Email *</label>
        <input
          type="email"
          name="email"
          placeholder="example@example.com"
          value={formData.email}
          onChange={handleChange}
          required
        />

        {/* Phone Number */}
        <label htmlFor="phoneNumber">Phone Number *</label>
        <input
          type="tel"
          name="phoneNumber"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
        />

        {/* Project Name */}
        <label htmlFor="projectName">Construction Name</label>
        <input
          type="text"
          name="projectName"
          placeholder="Project Name"
          value={formData.projectName}
          onChange={handleChange}
        />

        {/* Description */}
        <label htmlFor="describe">Description</label>
        <textarea
          name="describe"
          placeholder="Brief description of your project"
          value={formData.describe}
          onChange={handleChange}
        ></textarea>

        {/* Type of Construction */}
        <label>Type of Construction *</label>
        <div className="construction-checkbox">
          {['Residential', 'Commercial', 'Industrial', 'Infrastructure'].map((type) => (
            <div key={type}>
              <label>
                <input
                  type="checkbox"
                  value={type}
                  checked={formData.constructionType.includes(type)}
                  onChange={handleCheckboxChange}
                />
                {type}
              </label>
            </div>
          ))}
        </div>

        {/* Years of Experience */}
        <label htmlFor="experience">Years of Experience *</label>
        <input
          type="number"
          name="experience"
          placeholder="Years of Experience"
          value={formData.experience}
          onChange={handleChange}
          min="0"
          required
        />

        {/* Construction Services Provided */}
        <label>Services Provided *</label>
        <div className="services-checkbox">
          {['Architecture', 'Civil Engineering', 'Plumbing', 'Electrical', 'Structural Engineering'].map((service) => (
            <div key={service}>
              <label>
                <input
                  type="checkbox"
                  value={service}
                  checked={formData.servicesProvided.includes(service)}
                  onChange={handleServicesChange}
                />
                {service}
              </label>
            </div>
          ))}
        </div>

        {/* Location of Operation */}
        <label htmlFor="location">Location of Operation *</label>
        <select
          value={locationType}
          onChange={handleLocationTypeChange}
          required
        >
          <option value="" disabled>Select Location Type</option>
          <option value="tamilnadu">All over Tamilnadu</option>
          <option value="others">Others</option>
        </select>
        
        {locationType === 'others' && (
          <input
            type="text"
            placeholder="Specify Location"
            value={customLocation}
            onChange={handleCustomLocationChange}
            required
          />
        )}

        {/* Working As */}
        <label htmlFor="profession">Working As *</label>
        <select
          name="profession"
          value={formData.profession}
          onChange={handleChange}
          required
        >
          <option value="" disabled>Select Profession</option>
          <option value="Engineer">Engineer</option>
          <option value="Architect">Architect</option>
        </select>

        {/* Image Upload */}
        <label>Upload Previous Work Images</label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleImageUpload}
          disabled={uploading}
        />
        {uploading && <p>Uploading images...</p>}
        
        <div className="uploaded-images">
          {formData.previousWorks.map((image, index) => (
            <div key={index} className="image-preview">
              <img 
                src={`${config.apiURL}${image}`} 
                alt={`Previous work ${index + 1}`}
                onError={(e) => {
                  e.target.src = '/path/to/placeholder-image.jpg';
                }}
              />
              <button
                type="button"
                className="remove-image"
                onClick={() => removeImage(index)}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={uploading}>
          {uploading ? 'Uploading...' : 'Submit'}
        </button>
      </form>

      {/* Snackbar for feedback */}
      <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={handleSnackbarClose}>
        <MuiAlert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: '100%' }}>
          {snackbarMessage}
        </MuiAlert>
      </Snackbar>

      {/* Internal CSS */}
      <style>
        {`
          .registration-form {
            background-color: white; 
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
            max-width: 600px;
            margin: 20px auto;
            margin-top: 100px;  
            margin-bottom: 50px;
          }

          .registration-form h2 {
            text-align: center;
            color: #333;
          }

          .registration-form label {
            margin: 10px 0 5px;
            display: block;
          }

          .registration-form input,
          .registration-form select,
          .registration-form textarea {
            width: 100%;
            padding: 10px;
            margin-bottom: 15px;
            border: 1px solid #ccc;
            border-radius: 4px;
            font-size: 16px;
            box-sizing: border-box;
          }

          .construction-checkbox,
          .services-checkbox {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 15px;
          }

          .construction-checkbox > div,
          .services-checkbox > div {
            display: flex;
            align-items: center;
          }

          .uploaded-images {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 15px;
          }

          .image-preview {
            position: relative;
            width: 100px;
            height: 100px;
            border: 1px solid #ddd;
            border-radius: 4px;
            overflow: hidden;
          }

          .image-preview img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .remove-image {
            position: absolute;
            top: 2px;
            right: 2px;
            background: rgba(255, 0, 0, 0.7);
            color: white;
            border: none;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            cursor: pointer;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .remove-image:hover {
            background: rgba(255, 0, 0, 0.9);
          }

          .registration-form button {
            background-color: #ed155d;
            color: white;
            border: none;
            border-radius: 4px;
            padding: 10px 15px;
            cursor: pointer;
            font-size: 16px;
            width: 100%;
          }

          .registration-form button:disabled {
            background-color: #ccc;
            cursor: not-allowed;
          }

          @media (max-width: 600px) {
            .registration-form {
              padding: 15px;
            }

            .registration-form input,
            .registration-form select,
            .registration-form textarea {
              font-size: 14px;
            }

            .registration-form button {
              padding: 8px 10px;
              font-size: 14px;
            }
          }
        `}
      </style>
    </>
  );
};

export default CivilEngineer;