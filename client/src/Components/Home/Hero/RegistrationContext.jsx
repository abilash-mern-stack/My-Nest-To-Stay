import React, { createContext, useState, useContext, useEffect } from 'react';

const RegistrationContext = createContext();

export const useRegistration = () => {
  const context = useContext(RegistrationContext);
  if (!context) {
    throw new Error('useRegistration must be used within a RegistrationProvider');
  }
  return context;
};

export const RegistrationProvider = ({ children }) => {
  const [showPopup, setShowPopup] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [popupTimer, setPopupTimer] = useState(null);

  // Check if user is already registered (from localStorage)
  useEffect(() => {
    const registered = localStorage.getItem('userRegistered');
    const registrationTime = localStorage.getItem('registrationTime');
    
    if (registered === 'true') {
      setIsRegistered(true);
      
      // Optional: Set a time limit for registration (e.g., 30 days)
      // Uncomment below to enable expiration
      // const thirtyDaysInMs = 30 * 24 * 60 * 60 * 1000;
      // if (registrationTime && Date.now() - parseInt(registrationTime) > thirtyDaysInMs) {
      //   setIsRegistered(false);
      //   localStorage.removeItem('userRegistered');
      //   localStorage.removeItem('registrationTime');
      // }
    }
  }, []);

  // Show popup after 10 seconds if not registered
  useEffect(() => {
    if (!isRegistered) {
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 10000); // 10 seconds

      setPopupTimer(timer);

      return () => {
        if (timer) clearTimeout(timer);
      };
    }
  }, [isRegistered]);

  const handleRegistrationSuccess = () => {
    setIsRegistered(true);
    setShowPopup(false);
    localStorage.setItem('userRegistered', 'true');
    localStorage.setItem('registrationTime', Date.now().toString());
    
    // Clear any existing timer
    if (popupTimer) {
      clearTimeout(popupTimer);
    }
  };

  const handleClosePopup = () => {
    // Don't allow closing for unregistered users
    if (!isRegistered) {
      return;
    }
    setShowPopup(false);
  };

  // Method to manually mark user as registered (for duplicate cases)
  const markAsRegistered = () => {
    setIsRegistered(true);
    setShowPopup(false);
    localStorage.setItem('userRegistered', 'true');
    localStorage.setItem('registrationTime', Date.now().toString());
    
    if (popupTimer) {
      clearTimeout(popupTimer);
    }
  };

  // Method to reset registration (for testing or logout)
  const resetRegistration = () => {
    setIsRegistered(false);
    setShowPopup(false);
    localStorage.removeItem('userRegistered');
    localStorage.removeItem('registrationTime');
    
    if (popupTimer) {
      clearTimeout(popupTimer);
    }
  };

  const value = {
    showPopup,
    setShowPopup,
    isRegistered,
    setIsRegistered,
    handleRegistrationSuccess,
    handleClosePopup,
    markAsRegistered,
    resetRegistration
  };

  return (
    <RegistrationContext.Provider value={value}>
      {children}
    </RegistrationContext.Provider>
  );
};
