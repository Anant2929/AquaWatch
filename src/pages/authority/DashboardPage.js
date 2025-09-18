// /src/pages/authority/DashboardPage.js
import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { mockReports } from '../../data/mockData';
import L from 'leaflet';
import { FiMapPin, FiAlertTriangle, FiTrendingUp, FiUsers, FiShield, FiClock, FiRefreshCw, FiFilter, FiDownload } from 'react-icons/fi';

// Fix for default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const DashboardPage = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h');
  const [selectedReport, setSelectedReport] = useState(null);
  
  const indiaCenter = [20.5937, 78.9629];
  
  // Process data for charts
  const reportsByHazard = mockReports.reduce((acc, report) => {
    acc[report.hazardType] = (acc[report.hazardType] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.keys(reportsByHazard).map(key => ({
    name: key,
    reports: reportsByHazard[key],
    fill: key === 'Flood' ? '#3b82f6' : key === 'Cyclone' ? '#f97316' : '#eab308'
  }));

  const statusData = [
    { name: 'Verified', value: mockReports.filter(r => r.status === 'Verified').length, color: '#22c55e' },
    { name: 'Pending', value: mockReports.filter(r => r.status === 'Pending').length, color: '#f59e0b' },
    { name: 'False Alarm', value: mockReports.filter(r => r.status === 'False Alarm').length, color: '#ef4444' }
  ];

  const timelineData = [
    { time: '00:00', reports: 2 },
    { time: '04:00', reports: 1 },
    { time: '08:00', reports: 4 },
    { time: '12:00', reports: 6 },
    { time: '16:00', reports: 3 },
    { time: '20:00', reports: 2 }
  ];

  const highRiskReports = mockReports.filter(r => r.riskScore > 85).slice(0, 5);
  const totalReports = mockReports.length;
  const highRiskCount = mockReports.filter(r => r.riskScore > 85).length;
  const verifiedCount = mockReports.filter(r => r.status === 'Verified').length;
  const pendingCount = mockReports.filter(r => r.status === 'Pending').length;

  const getMarkerColor = (riskScore) => {
    if (riskScore > 90) return '#ef4444';
    if (riskScore > 75) return '#f97316';
    return '#eab308';
  };

  const createColoredIcon = (color) => {
    const markerHtmlStyles = `
      background: linear-gradient(135deg, ${color}, ${color}dd);
      width: 1.5rem;
      height: 1.5rem;
      display: block;
      left: -0.75rem;
      top: -0.75rem;
      position: relative;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 2px solid #FFFFFF;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    `;
    
    return L.divIcon({
      className: "custom-marker",
      iconAnchor: [0, 0],
      popupAnchor: [0, -10],
      html: `<div style="${markerHtmlStyles}"></div>`
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      {/* Header */}
      <div className="bg-white border-b border-secondary-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary-800">Authority Dashboard</h1>
            <p className="text-secondary-600">Monitor and manage water hazard reports</p>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={selectedTimeRange} 
              onChange={(e) => setSelectedTimeRange(e.target.value)}
              className="input-field w-32"
            >
              <option value="24h">Last 24h</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>
            <button className="btn-secondary flex items-center space-x-2">
              <FiRefreshCw className="text-lg" />
              <span>Refresh</span>
            </button>
            <button className="btn-primary flex items-center space-x-2">
              <FiDownload className="text-lg" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card-hover p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Total Reports</p>
                <p className="text-3xl font-bold text-secondary-800">{totalReports}</p>
                <p className="text-sm text-success-600 flex items-center mt-1">
                  <FiTrendingUp className="text-sm mr-1" />
                  +12% from yesterday
                </p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <FiAlertTriangle className="text-primary-600 text-xl" />
              </div>
            </div>
          </div>

          <div className="card-hover p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">High Risk</p>
                <p className="text-3xl font-bold text-accent-critical-600">{highRiskCount}</p>
                <p className="text-sm text-accent-critical-600 flex items-center mt-1">
                  <FiAlertTriangle className="text-sm mr-1" />
                  Requires immediate attention
                </p>
              </div>
              <div className="w-12 h-12 bg-accent-critical-100 rounded-xl flex items-center justify-center">
                <FiShield className="text-accent-critical-600 text-xl" />
              </div>
            </div>
          </div>

          <div className="card-hover p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Verified</p>
                <p className="text-3xl font-bold text-success-600">{verifiedCount}</p>
                <p className="text-sm text-success-600 flex items-center mt-1">
                  <FiClock className="text-sm mr-1" />
                  {Math.round((verifiedCount / totalReports) * 100)}% verification rate
                </p>
              </div>
              <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center">
                <FiUsers className="text-success-600 text-xl" />
              </div>
            </div>
          </div>

          <div className="card-hover p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Pending</p>
                <p className="text-3xl font-bold text-accent-high-600">{pendingCount}</p>
                <p className="text-sm text-accent-high-600 flex items-center mt-1">
                  <FiClock className="text-sm mr-1" />
                  Awaiting verification
                </p>
              </div>
              <div className="w-12 h-12 bg-accent-high-100 rounded-xl flex items-center justify-center">
                <FiClock className="text-accent-high-600 text-xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-secondary-800">Hazard Map</h3>
                <div className="flex items-center space-x-2">
                  <button className="btn-secondary text-sm px-3 py-1">
                    <FiFilter className="text-sm mr-1" />
                    Filter
                  </button>
                </div>
              </div>
              <div className="h-96 rounded-xl overflow-hidden">
                <MapContainer center={indiaCenter} zoom={5} scrollWheelZoom={true} className="h-full w-full">
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  {mockReports.map(report => (
                    <Marker 
                      key={report.id} 
                      position={[report.lat, report.lng]}
                      icon={createColoredIcon(getMarkerColor(report.riskScore))}
                    >
                      <Popup>
                        <div className="w-64">
                          <h3 className="font-bold text-lg mb-2">{report.location}</h3>
                          <p className="text-sm text-secondary-600 mb-2">{report.description}</p>
                          <div className="flex items-center justify-between">
                            <span className={`badge ${
                              report.riskScore > 90 ? 'badge-critical' : 
                              report.riskScore > 75 ? 'badge-high' : 'badge-medium'
                            }`}>
                              Risk: {report.riskScore}
                            </span>
                            <span className="text-xs text-secondary-500">{report.status}</span>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>
          </div>

          {/* Analytics Sidebar */}
          <div className="space-y-6">
            {/* Reports by Type */}
            <div className="card p-6">
              <h3 className="text-lg font-bold text-secondary-800 mb-4">Reports by Type</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Timeline Chart */}
            <div className="card p-6">
              <h3 className="text-lg font-bold text-secondary-800 mb-4">Reports Timeline</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={timelineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="reports" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Hazard Type Distribution */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-secondary-800 mb-4">Hazard Type Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="reports" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent High-Risk Reports */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-secondary-800 mb-4">Recent High-Risk Reports</h3>
            <div className="space-y-3">
              {highRiskReports.map(report => (
                <div 
                  key={report.id} 
                  className="p-4 bg-secondary-50 rounded-xl hover:bg-secondary-100 cursor-pointer transition-colors"
                  onClick={() => setSelectedReport(report)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-secondary-800">{report.location}</h4>
                      <p className="text-sm text-secondary-600 mt-1 line-clamp-2">{report.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className={`badge ${
                          report.riskScore > 90 ? 'badge-critical' : 'badge-high'
                        }`}>
                          Risk: {report.riskScore}
                        </span>
                        <span className="text-xs text-secondary-500">{report.hazardType}</span>
                      </div>
                    </div>
                    <div className="ml-3">
                      <span className={`badge ${
                        report.status === 'Verified' ? 'badge-success' : 
                        report.status === 'Pending' ? 'badge-medium' : 'badge'
                      }`}>
                        {report.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="card max-w-2xl w-full p-8 animate-scale-in">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-secondary-800">{selectedReport.location}</h3>
                <p className="text-secondary-600">{selectedReport.state}</p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-secondary-400 hover:text-secondary-600 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <img 
                src={selectedReport.imageUrl} 
                alt={selectedReport.description} 
                className="w-full h-48 object-cover rounded-xl"
              />
              <p className="text-secondary-700">{selectedReport.description}</p>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-secondary-200">
                <div>
                  <p className="text-sm text-secondary-600">Risk Score</p>
                  <p className="text-xl font-bold text-secondary-800">{selectedReport.riskScore}</p>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">Hazard Type</p>
                  <p className="text-xl font-bold text-secondary-800">{selectedReport.hazardType}</p>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">Status</p>
                  <span className={`badge ${
                    selectedReport.status === 'Verified' ? 'badge-success' : 
                    selectedReport.status === 'Pending' ? 'badge-medium' : 'badge'
                  }`}>
                    {selectedReport.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">Report ID</p>
                  <p className="text-sm font-mono text-secondary-800">{selectedReport.id}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;