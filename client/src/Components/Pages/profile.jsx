import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import config from "../../config";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    age: "",
    phoneNumber: "",
    gender: "",
    about: "",
    profileImage: "",
  });
  const [loading, setLoading] = useState(false);
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);
  const navigate = useNavigate();

  // Background icons array - repeating pattern
  const backgroundIcons = ['🏠︎', '🏢︎', '🏬︎', '🏭︎', '🏛︎', '🏗︎', '🏘︎', '🏚︎', '🏪︎', '🏫︎', '🏨︎', '🏩︎', '🏦︎', '🏗︎'];

  // Generate grid positions
  const generateIconGrid = () => {
    const icons = [];
    const rows = 12; // Number of rows
    const cols = 18; // Number of columns
    const iconSpacingX = 100 / (cols - 1); // Horizontal spacing
    const iconSpacingY = 100 / (rows - 1); // Vertical spacing
    
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        icons.push({
          icon: backgroundIcons[(row * cols + col) % backgroundIcons.length],
          top: `${row * iconSpacingY}%`,
          left: `${col * iconSpacingX}%`,
        });
      }
    }
    return icons;
  };

  const iconGrid = generateIconGrid();

  // Inline Styles
  const styles = {
    profileWrapper: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      position: 'relative',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      overflow: 'hidden',
    },
    iconBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      overflow: 'hidden',
      zIndex: 0,
    },
    gridIcon: {
      position: 'absolute',
      fontSize: '28px',
      opacity: 0.08,
      pointerEvents: 'none',
      color: '#667eea',
      transform: 'translate(-50%, -50%)',
      filter: 'grayscale(0.2)',
    },
    backgroundPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `
        url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 30c0-16.569-13.431-30-30-30v60h30z' fill='%23667eea' fill-opacity='0.02' fill-rule='evenodd'/%3E%3C/svg%3E"),
        url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 40c0-22-18-40-40-40v80h40z' fill='%23764ba2' fill-opacity='0.02' fill-rule='evenodd'/%3E%3C/svg%3E")
      `,
      backgroundPosition: '10% 10%, 90% 90%',
      backgroundRepeat: 'no-repeat, no-repeat',
      opacity: 0.6,
      zIndex: 0,
    },
    decorativeElements: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none',
      zIndex: 0,
      overflow: 'hidden',
    },
    decorativeCircle: {
      position: 'absolute',
      width: '200px',
      height: '200px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(102, 126, 234, 0.04) 0%, transparent 70%)',
    },
    decorativeSquare: {
      position: 'absolute',
      width: '150px',
      height: '150px',
      background: 'rgba(118, 75, 162, 0.03)',
      transform: 'rotate(45deg)',
    },
    cornerAccent: {
      position: 'absolute',
      width: '12px',
      height: '12px',
      border: '2px solid rgba(102, 126, 234, 0.1)',
    },
    profileContainer: {
      width: '100%',
      maxWidth: '440px',
      position: 'relative',
      zIndex: 2,
    },
    profileCard: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRadius: '16px',
      boxShadow: `
        0 8px 32px rgba(102, 126, 234, 0.15),
        0 2px 8px rgba(0, 0, 0, 0.05)
      `,
      overflow: 'hidden',
      position: 'relative',
      border: '1px solid rgba(255, 255, 255, 0.8)',
    },
    profileCardBefore: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '100px',
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%)',
      zIndex: 0,
    },
    avatarSection: {
      position: 'relative',
      textAlign: 'center',
      padding: '28px 12px 10px',
      zIndex: 1,
    },
    avatarRing: {
      width: '100px',
      height: '100px',
      margin: '0 auto 8px',
      position: 'relative',
      cursor: 'pointer',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '50%',
      padding: '2px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    avatarImg: {
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      objectFit: 'cover',
      background: 'white',
      border: '3px solid white',
    },
    avatarEdit: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.7)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: 0,
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    profileUsername: {
      fontSize: '22px',
      fontWeight: '700',
      color: '#1a202c',
      marginBottom: '2px',
    },
    profileEmail: {
      fontSize: '14px',
      color: '#718096',
      fontWeight: '500',
    },
    profileBody: {
      padding: '20px 20px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    editGrid: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    inputRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '12px',
    },
    inputField: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
    },
    label: {
      fontSize: '12px',
      fontWeight: '600',
      color: '#1a202c',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    input: {
      padding: '10px 12px',
      border: '2px solid rgba(226, 232, 240, 0.8)',
      borderRadius: '10px',
      fontSize: '14px',
      fontFamily: 'inherit',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      background: 'rgba(255, 255, 255, 0.9)',
      color: '#1a202c',
    },
    inputDisabled: {
      background: 'rgba(247, 250, 252, 0.7)',
      color: '#718096',
      cursor: 'not-allowed',
    },
    select: {
      padding: '10px 12px',
      border: '2px solid rgba(226, 232, 240, 0.8)',
      borderRadius: '10px',
      fontSize: '14px',
      fontFamily: 'inherit',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      background: 'rgba(255, 255, 255, 0.9)',
      color: '#1a202c',
      cursor: 'pointer',
      appearance: 'none',
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='%23718096' viewBox='0 0 20 20'%3E%3Cpath d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z'/%3E%3C/svg%3E")`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 12px center',
      backgroundSize: '16px',
      paddingRight: '40px',
    },
    textarea: {
      padding: '10px 12px',
      border: '2px solid rgba(226, 232, 240, 0.8)',
      borderRadius: '10px',
      fontSize: '14px',
      fontFamily: 'inherit',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      background: 'rgba(255, 255, 255, 0.9)',
      color: '#1a202c',
      resize: 'none',
      lineHeight: '1.5',
      minHeight: '80px',
    },
    detailsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '16px',
    },
    detailCard: {
      background: 'rgba(255, 255, 255, 0.6)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.8)',
      borderRadius: '12px',
      padding: '16px',
      display: 'flex',
      gap: '12px',
      alignItems: 'flex-start',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
    },
    detailFull: {
      gridColumn: '1 / -1',
    },
    detailIcon: {
      fontSize: '20px',
      lineHeight: '1',
      flexShrink: 0,
    },
    detailLabel: {
      fontSize: '11px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      color: '#718096',
      fontWeight: '600',
      marginBottom: '4px',
    },
    detailText: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#1a202c',
      wordBreak: 'break-word',
    },
    btnGroup: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '12px',
      marginTop: '8px',
    },
    btn: {
      padding: '12px 16px',
      border: 'none',
      borderRadius: '10px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      fontFamily: 'inherit',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
    },
    btnPrimary: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      boxShadow: '0 4px 14px rgba(102, 126, 234, 0.3)',
    },
    btnOutline: {
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(10px)',
      color: '#667eea',
      border: '2px solid #667eea',
    },
    btnSave: {
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: 'white',
      boxShadow: '0 4px 14px rgba(16, 185, 129, 0.3)',
    },
    btnCancel: {
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(10px)',
      color: '#64748b',
      border: '2px solid #e2e8f0',
    },
    loaderOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(255, 255, 255, 0.95)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      zIndex: 9999,
      backdropFilter: 'blur(4px)',
    },
    loaderSpinner: {
      width: '40px',
      height: '40px',
      border: '3px solid #e2e8f0',
      borderTopColor: '#667eea',
      borderRadius: '50%',
    },
    imageOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.92)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9998,
      padding: '20px',
      backdropFilter: 'blur(8px)',
    },
    overlayBox: {
      position: 'relative',
      maxWidth: '500px',
      maxHeight: '500px',
      background: 'white',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
    },
    overlayImg: {
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      display: 'block',
    },
    overlayClose: {
      position: 'absolute',
      top: '12px',
      right: '12px',
      width: '36px',
      height: '36px',
      background: 'rgba(0, 0, 0, 0.8)',
      color: 'white',
      border: 'none',
      borderRadius: '50%',
      fontSize: '20px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
  };

  useEffect(() => {
    async function fetchProfile() {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          console.error("No token found");
          return;
        }

        const response = await fetch(`${config.apiURL}/api/getprofile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.ok) {
          const data = await response.json();
          setUserData(data);
          setFormData({
            username: data.username,
            email: data.email,
            age: data.age,
            phoneNumber: data.phoneNumber,
            gender: data.gender,
            about: data.about,
            profileImage: data.profileImage,
          });
          setImagePreview(
            data.profileImage ? `${config.apiURL}/${data.profileImage}` : ""
          );
        } else {
          console.error("Failed to fetch profile", response.statusText);
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }
    fetchProfile();
  }, []);

  const handleEditClick = () => setIsEditing(true);
  const handleFav = () => navigate("/favcategory");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    if (e.target.files[0]) reader.readAsDataURL(e.target.files[0]);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        console.error("No token found");
        setLoading(false);
        return;
      }

      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });
      if (file) formDataToSend.append("profileImage", file);

      const response = await fetch(`${config.apiURL}/api/updateprofile`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: formDataToSend,
      });

      if (response.ok) {
        const data = await response.json();
        setUserData(data);
        setIsEditing(false);
      } else {
        console.error("Failed to update profile", response.statusText);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (userData) {
      setFormData({
        username: userData.username,
        email: userData.email,
        age: userData.age,
        phoneNumber: userData.phoneNumber,
        gender: userData.gender,
        about: userData.about,
        profileImage: userData.profileImage,
      });
      setImagePreview(
        userData.profileImage ? `${config.apiURL}/${userData.profileImage}` : ""
      );
    }
  };

  const showOverlay = () => setIsOverlayVisible(true);
  const hideOverlay = () => setIsOverlayVisible(false);

  const [isAvatarHovered, setIsAvatarHovered] = useState(false);

  return (
    <>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .profile-container {
          animation: fadeInUp 0.6s ease;
        }

        .loader-spinner {
          animation: spin 0.8s linear infinite;
        }

        .input-field input:focus,
        .input-field select:focus,
        .input-field textarea:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        .btn-outline:hover {
          background: #667eea;
          color: white;
          transform: translateY(-2px);
        }

        .btn-save:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
        }

        .btn-cancel:hover {
          background: #e2e8f0;
          transform: translateY(-2px);
        }

        .avatar-ring:hover {
          transform: scale(1.05);
        }

        .overlay-close:hover {
          background: rgba(0, 0, 0, 1);
          transform: scale(1.1);
        }

        .detail-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
      `}</style>
      
      <Navbar />
      <div style={styles.profileWrapper}>
        {/* Perfect Grid Icon Background */}
        <div style={styles.iconBackground}>
          {iconGrid.map((item, index) => (
            <div
              key={index}
              style={{
                ...styles.gridIcon,
                top: item.top,
                left: item.left,
              }}
            >
              {item.icon}
            </div>
          ))}
        </div>

        {/* Background Pattern */}
        <div style={styles.backgroundPattern}></div>
        
        {/* Decorative Elements */}
        <div style={styles.decorativeElements}>
          <div style={{ ...styles.decorativeCircle, top: '10%', left: '5%' }}></div>
          <div style={{ ...styles.decorativeSquare, top: '15%', right: '8%' }}></div>
          <div style={{ ...styles.decorativeCircle, bottom: '20%', right: '10%', width: '150px', height: '150px' }}></div>
          <div style={{ ...styles.decorativeSquare, bottom: '15%', left: '7%', width: '120px', height: '120px' }}></div>
          
          {/* Corner Accents */}
          <div style={{ ...styles.cornerAccent, top: '20px', left: '20px', borderRight: 'none', borderBottom: 'none' }}></div>
          <div style={{ ...styles.cornerAccent, top: '20px', right: '20px', borderLeft: 'none', borderBottom: 'none' }}></div>
          <div style={{ ...styles.cornerAccent, bottom: '20px', left: '20px', borderRight: 'none', borderTop: 'none' }}></div>
          <div style={{ ...styles.cornerAccent, bottom: '20px', right: '20px', borderLeft: 'none', borderTop: 'none' }}></div>
        </div>

        {loading && (
          <div style={styles.loaderOverlay}>
            <div className="loader-spinner" style={styles.loaderSpinner}></div>
            <p>Saving...</p>
          </div>
        )}

        <div className="profile-container" style={styles.profileContainer}>
          <div style={styles.profileCard}>
            {/* Gradient Header */}
            <div style={styles.profileCardBefore}></div>

            {/* Avatar Section */}
            <div style={styles.avatarSection}>
              <div
                className="avatar-ring"
                style={styles.avatarRing}
                onClick={isEditing ? () => document.getElementById("fileInput").click() : showOverlay}
                onMouseEnter={() => setIsAvatarHovered(true)}
                onMouseLeave={() => setIsAvatarHovered(false)}
              >
                <img
                  src={imagePreview || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"}
                  alt="Avatar"
                  style={styles.avatarImg}
                />
                {isEditing && (
                  <div style={{
                    ...styles.avatarEdit,
                    opacity: isAvatarHovered ? 1 : 0
                  }}>
                    <svg viewBox="0 0 24 24" fill="white" style={{ width: '20px', height: '20px' }}>
                      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                    </svg>
                  </div>
                )}
              </div>
              <input
                type="file"
                id="fileInput"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              <h2 style={styles.profileUsername}>{formData.username || "Guest User"}</h2>
              <p style={styles.profileEmail}>{formData.email}</p>
            </div>

            {/* Content Section */}
            <div style={styles.profileBody}>
              {isEditing ? (
                // Edit Mode
                <div style={styles.editGrid}>
                  <div className="input-field" style={styles.inputField}>
                    <label style={styles.label}>Username</label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="Enter name"
                      style={styles.input}
                    />
                  </div>

                  <div className="input-field" style={styles.inputField}>
                    <label style={styles.label}>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      disabled
                      style={{ ...styles.input, ...styles.inputDisabled }}
                    />
                  </div>

                  <div style={styles.inputRow}>
                    <div className="input-field" style={styles.inputField}>
                      <label style={styles.label}>Age</label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Age"
                        style={styles.input}
                      />
                    </div>

                    <div className="input-field" style={styles.inputField}>
                      <label style={styles.label}>Gender</label>
                      <select name="gender" value={formData.gender} onChange={handleChange} style={styles.select}>
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="input-field" style={styles.inputField}>
                    <label style={styles.label}>Phone</label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="Phone number"
                      style={styles.input}
                    />
                  </div>

                  <div className="input-field" style={styles.inputField}>
                    <label style={styles.label}>About</label>
                    <textarea
                      name="about"
                      value={formData.about}
                      onChange={handleChange}
                      placeholder="Tell about yourself..."
                      rows="3"
                      style={styles.textarea}
                    />
                  </div>
                </div>
              ) : (
                // View Mode
                <div style={styles.detailsGrid}>
                  <div className="detail-card" style={styles.detailCard}>
                    <div style={styles.detailIcon}>📞</div>
                    <div>
                      <div style={styles.detailLabel}>Phone</div>
                      <div style={styles.detailText}>{formData.phoneNumber || "Not set"}</div>
                    </div>
                  </div>

                  <div className="detail-card" style={styles.detailCard}>
                    <div style={styles.detailIcon}>🎂</div>
                    <div>
                      <div style={styles.detailLabel}>Age</div>
                      <div style={styles.detailText}>{formData.age || "Not set"}</div>
                    </div>
                  </div>

                  <div className="detail-card" style={styles.detailCard}>
                    <div style={styles.detailIcon}>⚧</div>
                    <div>
                      <div style={styles.detailLabel}>Gender</div>
                      <div style={styles.detailText}>{formData.gender || "Not set"}</div>
                    </div>
                  </div>

                  {formData.about && (
                    <div className="detail-card" style={{ ...styles.detailCard, ...styles.detailFull }}>
                      <div style={styles.detailIcon}>💬</div>
                      <div>
                        <div style={styles.detailLabel}>About</div>
                        <div style={styles.detailText}>{formData.about}</div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div style={styles.btnGroup}>
                {isEditing ? (
                  <>
                    <button className="btn-cancel" style={{ ...styles.btn, ...styles.btnCancel }} onClick={handleCancel}>
                      Cancel
                    </button>
                    <button className="btn-save" style={{ ...styles.btn, ...styles.btnSave }} onClick={handleSave}>
                      Save Changes
                    </button>
                  </>
                ) : (
                  <>
                    <button className="btn-outline" style={{ ...styles.btn, ...styles.btnOutline }} onClick={handleFav}>
                      ⭐ Favorites
                    </button>
                    <button className="btn-primary" style={{ ...styles.btn, ...styles.btnPrimary }} onClick={handleEditClick}>
                      ✏️ Edit Profile
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Image Overlay */}
        {isOverlayVisible && (
          <div style={styles.imageOverlay} onClick={hideOverlay}>
            <div style={styles.overlayBox} onClick={(e) => e.stopPropagation()}>
              <img
                src={imagePreview || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"}
                alt="Profile"
                style={styles.overlayImg}
              />
              <button className="overlay-close" style={styles.overlayClose} onClick={hideOverlay}>
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Profile;