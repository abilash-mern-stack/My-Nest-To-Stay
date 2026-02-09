import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import MainRoutes from "./Routes/MainRoutes";
import { SearchProvider } from './Components/Home/Hero/context/searchcontext';
import { RegistrationProvider, useRegistration } from './Components/Home/Hero/RegistrationContext';
import RegisterPopup from './Components/Home/Hero/RegisterPopup';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import "./global.css"


// Create a wrapper component that uses the registration context
const AppContent = () => {
  const { showPopup, handleClosePopup, isRegistered } = useRegistration();

  return (
    <>
      <MainRoutes />
      <RegisterPopup 
        open={showPopup} 
        onClose={handleClosePopup} 
      />
    </>
  );
};


function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RegistrationProvider>
        <SearchProvider>
          <Router>
            <AppContent />
          </Router>
        </SearchProvider>
      </RegistrationProvider>
    </ThemeProvider>
  );
}

export default App;
