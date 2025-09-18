// /src/pages/citizen/HazardMapPage.js
import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { mockReports } from '../../data/mockData';
import { FiMapPin, FiAlertTriangle, FiFilter, FiLayers, FiRefreshCw, FiMaximize2, FiMinimize2 } from 'react-icons/fi';

// Fix for default marker icon issue with webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const getMarkerColor = (riskScore) => {
    if (riskScore > 90) return '#ef4444'; // red-500
    if (riskScore > 75) return '#f97316'; // orange-500
    return '#eab308'; // yellow-500
};

const getMarkerSize = (riskScore) => {
    if (riskScore > 90) return '2.5rem';
    if (riskScore > 75) return '2rem';
    return '1.5rem';
};

const createColoredIcon = (color, size) => {
    const markerHtmlStyles = `
      background: linear-gradient(135deg, ${color}, ${color}dd);
      width: ${size};
      height: ${size};
      display: block;
      left: -${parseFloat(size) / 2}rem;
      top: -${parseFloat(size) / 2}rem;
      position: relative;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 3px solid #FFFFFF;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    
    const pulseStyles = `
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: ${size};
      height: ${size};
      border-radius: 50%;
      background: ${color};
      opacity: 0.3;
      animation: pulse 2s infinite;
    `;
    
    return L.divIcon({
      className: "custom-marker",
      iconAnchor: [0, 0],
      popupAnchor: [0, -10],
      html: `
        <div style="position: relative;">
          <div style="${pulseStyles}"></div>
          <div style="${markerHtmlStyles}"></div>
        </div>
      `
    });
};

// Map Controls Component
const MapControls = ({ onFilterChange, onLayerToggle, isFullscreen, onToggleFullscreen }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    riskLevel: 'all',
    hazardType: 'all'
  });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="absolute top-4 right-4 z-10 space-y-3">
      {/* Filter Toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="glass p-3 rounded-xl shadow-medium hover:shadow-large transition-all duration-200 hover:scale-105"
      >
        <FiFilter className="text-secondary-700 text-xl" />
      </button>

      {/* Layer Toggle */}
      <button
        onClick={onLayerToggle}
        className="glass p-3 rounded-xl shadow-medium hover:shadow-large transition-all duration-200 hover:scale-105"
      >
        <FiLayers className="text-secondary-700 text-xl" />
      </button>

      {/* Fullscreen Toggle */}
      <button
        onClick={onToggleFullscreen}
        className="glass p-3 rounded-xl shadow-medium hover:shadow-large transition-all duration-200 hover:scale-105"
      >
        {isFullscreen ? <FiMinimize2 className="text-secondary-700 text-xl" /> : <FiMaximize2 className="text-secondary-700 text-xl" />}
      </button>

      {/* Filter Panel */}
      {showFilters && (
        <div className="glass p-6 rounded-2xl shadow-large min-w-64 animate-slide-down">
          <h3 className="text-lg font-semibold text-secondary-800 mb-4">Filter Reports</h3>
          
          <div className="space-y-4">
            <div>
              <label className="label">Risk Level</label>
              <select
                value={filters.riskLevel}
                onChange={(e) => handleFilterChange('riskLevel', e.target.value)}
                className="input-field"
              >
                <option value="all">All Risk Levels</option>
                <option value="high">High Risk (75+)</option>
                <option value="critical">Critical (90+)</option>
              </select>
            </div>
            
            <div>
              <label className="label">Hazard Type</label>
              <select
                value={filters.hazardType}
                onChange={(e) => handleFilterChange('hazardType', e.target.value)}
                className="input-field"
              >
                <option value="all">All Types</option>
                <option value="Flood">Flood</option>
                <option value="Cyclone">Cyclone</option>
                <option value="Landslide">Landslide</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Legend Component
const MapLegend = () => {
  const legendItems = [
    { color: '#ef4444', label: 'Critical (90+)', description: 'Immediate danger' },
    { color: '#f97316', label: 'High (75-89)', description: 'Significant risk' },
    { color: '#eab308', label: 'Medium (50-74)', description: 'Moderate risk' }
  ];

  return (
    <div className="absolute bottom-4 left-4 z-10 glass p-4 rounded-2xl shadow-medium">
      <h4 className="text-sm font-semibold text-secondary-800 mb-3">Risk Levels</h4>
      <div className="space-y-2">
        {legendItems.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div 
              className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: item.color }}
            ></div>
            <div>
              <p className="text-sm font-medium text-secondary-700">{item.label}</p>
              <p className="text-xs text-secondary-500">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const HazardMapPage = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [filters, setFilters] = useState({ riskLevel: 'all', hazardType: 'all' });
  const [showLayers, setShowLayers] = useState(true);
  
  const indiaCenter = [20.5937, 78.9629]; // Center of India

  const filteredReports = mockReports.filter(report => {
    if (filters.riskLevel === 'high' && report.riskScore < 75) return false;
    if (filters.riskLevel === 'critical' && report.riskScore < 90) return false;
    if (filters.hazardType !== 'all' && report.hazardType !== filters.hazardType) return false;
    return true;
  });

  const handleToggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleLayerToggle = () => {
    setShowLayers(!showLayers);
  };

  return (
    <div className={`relative ${isFullscreen ? 'fixed inset-0 z-50' : 'w-full'}`} 
         style={{ height: isFullscreen ? '100vh' : 'calc(100vh - 104px)' }}>
      
      {/* Map Container */}
      <MapContainer 
        center={indiaCenter} 
        zoom={5} 
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Hazard Markers */}
        {showLayers && filteredReports.map(report => (
          <Marker 
            key={report.id} 
            position={[report.lat, report.lng]} 
            icon={createColoredIcon(getMarkerColor(report.riskScore), getMarkerSize(report.riskScore))}
          >
            <Popup className="custom-popup">
              <div className="w-80 p-2">
                <div className="relative">
                  <img 
                    src={report.imageUrl} 
                    alt={report.description} 
                    className="w-full h-40 object-cover rounded-xl mb-3"
                  />
                  <div className="absolute top-2 right-2">
                    <span className={`badge ${
                      report.riskScore > 90 ? 'badge-critical' : 
                      report.riskScore > 75 ? 'badge-high' : 'badge-medium'
                    }`}>
                      {report.riskScore}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-bold text-secondary-800 mb-1">{report.location}</h3>
                    <p className="text-sm text-secondary-600">{report.state}</p>
                  </div>
                  
                  <p className="text-sm text-secondary-700 leading-relaxed">{report.description}</p>
                  
                  <div className="flex items-center justify-between pt-2 border-t border-secondary-200">
                    <div className="flex items-center space-x-2">
                      <FiAlertTriangle className="text-accent-critical-500 text-sm" />
                      <span className="text-sm font-medium text-secondary-700">{report.hazardType}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FiMapPin className="text-secondary-400 text-sm" />
                      <span className="text-xs text-secondary-500">Report #{report.id}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
        
        {/* User Location Marker */}
        <Marker position={[19.0760, 72.8777]}>
          <Popup>
            <div className="text-center">
              <h3 className="font-bold text-lg text-primary-700">Your Location</h3>
              <p className="text-sm text-secondary-600">Mumbai, Maharashtra</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>

      {/* Map Controls */}
      <MapControls 
        onFilterChange={setFilters}
        onLayerToggle={handleLayerToggle}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />

      {/* Map Legend */}
      <MapLegend />

      {/* Map Info Panel */}
      <div className="absolute top-4 left-4 z-10 glass p-4 rounded-2xl shadow-medium max-w-xs">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
            <FiMapPin className="text-primary-600" />
          </div>
          <h3 className="text-lg font-bold text-secondary-800">Hazard Map</h3>
        </div>
        <p className="text-sm text-secondary-600 mb-3">
          Real-time water hazard reports across India
        </p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-secondary-600">Total Reports:</span>
            <span className="font-semibold text-secondary-800">{filteredReports.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary-600">High Risk:</span>
            <span className="font-semibold text-accent-critical-600">
              {filteredReports.filter(r => r.riskScore > 85).length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HazardMapPage;