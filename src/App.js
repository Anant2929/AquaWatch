// /src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import FooterTicker from './components/FooterTicker';

// Citizen Pages
import HomePage from './pages/citizen/HomePage';
import HazardMapPage from './pages/citizen/HazardMapPage';
import EmergencyPage from './pages/citizen/EmergencyPage';

// Authority Pages
import DashboardPage from './pages/authority/DashboardPage';
import ReportsManagementPage from './pages/authority/ReportsManagementPage';
import GenerateAlertPage from './pages/authority/GenerateAlertPage';

function App() {
  const [isAuthorityView, setIsAuthorityView] = useState(false);

  const toggleView = () => {
    setIsAuthorityView(!isAuthorityView);
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-secondary">
        <Navbar isAuthorityView={isAuthorityView} toggleView={toggleView} />
        <main className="flex-grow">
          <Routes>
            {isAuthorityView ? (
              <>
                <Route path="/authority/dashboard" element={<DashboardPage />} />
                <Route path="/authority/reports" element={<ReportsManagementPage />} />
                <Route path="/authority/alert" element={<GenerateAlertPage />} />
                {/* Redirect to dashboard if in authority view */}
                <Route path="*" element={<Navigate to="/authority/dashboard" />} />
              </>
            ) : (
              <>
                <Route path="/" element={<HomePage />} />
                <Route path="/map" element={<HazardMapPage />} />
                <Route path="/emergency" element={<EmergencyPage />} />
                {/* Redirect to home if in citizen view */}
                <Route path="*" element={<Navigate to="/" />} />
              </>
            )}
          </Routes>
        </main>
        <FooterTicker />
      </div>
    </Router>
  );
}

export default App;