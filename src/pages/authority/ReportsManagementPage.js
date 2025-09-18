// /src/pages/authority/ReportsManagementPage.js
import React, { useState, useMemo } from 'react';
import { mockReports } from '../../data/mockData';
import { FiSearch, FiFilter, FiEye, FiEdit, FiTrash2, FiDownload, FiRefreshCw, FiMapPin, FiAlertTriangle, FiClock, FiCheckCircle, FiX } from 'react-icons/fi';

const ReportsManagementPage = () => {
  const [reports, setReports] = useState(mockReports);
  const [searchTerm, setSearchTerm] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [riskFilter, setRiskFilter] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'riskScore', direction: 'descending' });
  const [selectedReport, setSelectedReport] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
  
  const indianStates = [...new Set(mockReports.map(r => r.state))];

  const sortedAndFilteredReports = useMemo(() => {
    let filteredReports = reports.filter(report => {
      return (
        (report.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
         report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
         report.id.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (stateFilter === '' || report.state === stateFilter) &&
        (statusFilter === '' || report.status === statusFilter) &&
        (riskFilter === '' || 
         (riskFilter === 'high' && report.riskScore >= 75) ||
         (riskFilter === 'critical' && report.riskScore >= 90) ||
         (riskFilter === 'medium' && report.riskScore >= 50 && report.riskScore < 75) ||
         (riskFilter === 'low' && report.riskScore < 50))
      );
    });

    if (sortConfig.key !== null) {
      filteredReports.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return filteredReports;
  }, [reports, searchTerm, stateFilter, statusFilter, riskFilter, sortConfig]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getStatusClass = (status) => {
    switch(status) {
        case 'Verified': return 'badge-success';
        case 'Pending': return 'badge-medium';
        case 'False Alarm': return 'badge-critical';
        default: return 'badge';
    }
  };

  const getRiskClass = (riskScore) => {
    if (riskScore >= 90) return 'badge-critical';
    if (riskScore >= 75) return 'badge-high';
    if (riskScore >= 50) return 'badge-medium';
    return 'badge';
  };

  const getRiskLabel = (riskScore) => {
    if (riskScore >= 90) return 'Critical';
    if (riskScore >= 75) return 'High';
    if (riskScore >= 50) return 'Medium';
    return 'Low';
  };

  const updateReportStatus = (reportId, newStatus) => {
    setReports(prev => prev.map(report => 
      report.id === reportId ? { ...report, status: newStatus } : report
    ));
  };

  const deleteReport = (reportId) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      setReports(prev => prev.filter(report => report.id !== reportId));
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStateFilter('');
    setStatusFilter('');
    setRiskFilter('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      {/* Header */}
      <div className="bg-white border-b border-secondary-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary-800">Reports Management</h1>
            <p className="text-secondary-600">Manage and monitor water hazard reports</p>
          </div>
          <div className="flex items-center space-x-4">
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

      <div className="p-6">
        {/* Filters and Search */}
        <div className="card p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <FiSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-secondary-400" />
              <input 
                type="text"
                placeholder="Search by ID, location, or description..."
                className="input-field pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center space-x-2"
            >
              <FiFilter className="text-lg" />
              <span>Filters</span>
            </button>

            {/* View Mode Toggle */}
            <div className="flex bg-secondary-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'table' ? 'bg-white text-secondary-800 shadow-sm' : 'text-secondary-600'
                }`}
              >
                Table
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'grid' ? 'bg-white text-secondary-800 shadow-sm' : 'text-secondary-600'
                }`}
              >
                Grid
              </button>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-secondary-200 animate-slide-down">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="label">State</label>
                  <select 
                    className="input-field" 
                    value={stateFilter} 
                    onChange={(e) => setStateFilter(e.target.value)}
                  >
                    <option value="">All States</option>
                    {indianStates.map(state => <option key={state} value={state}>{state}</option>)}
                  </select>
                </div>
                
                <div>
                  <label className="label">Status</label>
                  <select 
                    className="input-field" 
                    value={statusFilter} 
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="">All Status</option>
                    <option value="Verified">Verified</option>
                    <option value="Pending">Pending</option>
                    <option value="False Alarm">False Alarm</option>
                  </select>
                </div>
                
                <div>
                  <label className="label">Risk Level</label>
                  <select 
                    className="input-field" 
                    value={riskFilter} 
                    onChange={(e) => setRiskFilter(e.target.value)}
                  >
                    <option value="">All Risk Levels</option>
                    <option value="critical">Critical (90+)</option>
                    <option value="high">High (75-89)</option>
                    <option value="medium">Medium (50-74)</option>
                    <option value="low">Low (&lt;50)</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end mt-4">
                <button
                  onClick={clearFilters}
                  className="btn-secondary text-sm px-4 py-2"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-secondary-600">
            Showing {sortedAndFilteredReports.length} of {reports.length} reports
          </p>
          <div className="flex items-center space-x-2 text-sm text-secondary-500">
            <FiClock className="text-lg" />
            <span>Last updated: 2 minutes ago</span>
          </div>
        </div>

        {/* Reports Display */}
        {viewMode === 'table' ? (
          /* Table View */
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-secondary-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                      Report Details
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                      Risk Level
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-secondary-200">
                  {sortedAndFilteredReports.map(report => (
                    <tr key={report.id} className="hover:bg-secondary-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={report.imageUrl} 
                            alt={report.description} 
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div>
                            <p className="text-sm font-medium text-secondary-800">#{report.id}</p>
                            <p className="text-xs text-secondary-500 line-clamp-2 max-w-xs">
                              {report.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <FiMapPin className="text-secondary-400 text-sm" />
                          <div>
                            <p className="text-sm font-medium text-secondary-800">{report.location}</p>
                            <p className="text-xs text-secondary-500">{report.state}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`badge ${getRiskClass(report.riskScore)}`}>
                          {getRiskLabel(report.riskScore)} ({report.riskScore})
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`badge ${getStatusClass(report.status)}`}>
                          {report.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setSelectedReport(report)}
                            className="p-2 text-secondary-400 hover:text-primary-600 transition-colors"
                            title="View Details"
                          >
                            <FiEye className="text-lg" />
                          </button>
                          <button
                            onClick={() => updateReportStatus(report.id, 'Verified')}
                            className="p-2 text-secondary-400 hover:text-success-600 transition-colors"
                            title="Verify Report"
                          >
                            <FiCheckCircle className="text-lg" />
                          </button>
                          <button
                            onClick={() => deleteReport(report.id)}
                            className="p-2 text-secondary-400 hover:text-accent-critical-600 transition-colors"
                            title="Delete Report"
                          >
                            <FiTrash2 className="text-lg" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedAndFilteredReports.map(report => (
              <div key={report.id} className="card-hover p-6">
                <div className="relative mb-4">
                  <img 
                    src={report.imageUrl} 
                    alt={report.description} 
                    className="w-full h-40 object-cover rounded-xl"
                  />
                  <div className="absolute top-3 right-3 flex space-x-2">
                    <span className={`badge ${getRiskClass(report.riskScore)}`}>
                      {report.riskScore}
                    </span>
                    <span className={`badge ${getStatusClass(report.status)}`}>
                      {report.status}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h3 className="font-bold text-lg text-secondary-800">#{report.id}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <FiMapPin className="text-secondary-400 text-sm" />
                      <span className="text-sm text-secondary-600">{report.location}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-secondary-700 line-clamp-3">{report.description}</p>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-secondary-200">
                    <span className="text-xs text-secondary-500">{report.hazardType}</span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedReport(report)}
                        className="p-2 text-secondary-400 hover:text-primary-600 transition-colors"
                        title="View Details"
                      >
                        <FiEye className="text-lg" />
                      </button>
                      <button
                        onClick={() => updateReportStatus(report.id, 'Verified')}
                        className="p-2 text-secondary-400 hover:text-success-600 transition-colors"
                        title="Verify Report"
                      >
                        <FiCheckCircle className="text-lg" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="card max-w-4xl w-full p-8 animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-secondary-800">Report #{selectedReport.id}</h3>
                <p className="text-secondary-600">{selectedReport.location}, {selectedReport.state}</p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-secondary-400 hover:text-secondary-600 text-2xl"
              >
                <FiX />
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <img 
                  src={selectedReport.imageUrl} 
                  alt={selectedReport.description} 
                  className="w-full h-64 object-cover rounded-xl"
                />
                
                <div>
                  <h4 className="text-lg font-semibold text-secondary-800 mb-3">Description</h4>
                  <p className="text-secondary-700 leading-relaxed">{selectedReport.description}</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="card p-4">
                    <p className="text-sm text-secondary-600 mb-1">Risk Score</p>
                    <p className="text-2xl font-bold text-secondary-800">{selectedReport.riskScore}</p>
                    <span className={`badge ${getRiskClass(selectedReport.riskScore)} mt-2`}>
                      {getRiskLabel(selectedReport.riskScore)}
                    </span>
                  </div>
                  
                  <div className="card p-4">
                    <p className="text-sm text-secondary-600 mb-1">Status</p>
                    <span className={`badge ${getStatusClass(selectedReport.status)} text-lg`}>
                      {selectedReport.status}
                    </span>
                  </div>
                  
                  <div className="card p-4">
                    <p className="text-sm text-secondary-600 mb-1">Hazard Type</p>
                    <p className="text-lg font-semibold text-secondary-800">{selectedReport.hazardType}</p>
                  </div>
                  
                  <div className="card p-4">
                    <p className="text-sm text-secondary-600 mb-1">Report ID</p>
                    <p className="text-lg font-mono text-secondary-800">{selectedReport.id}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-secondary-800">Quick Actions</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => {
                        updateReportStatus(selectedReport.id, 'Verified');
                        setSelectedReport(null);
                      }}
                      className="btn-primary text-sm py-2"
                    >
                      <FiCheckCircle className="mr-2" />
                      Verify
                    </button>
                    <button
                      onClick={() => {
                        updateReportStatus(selectedReport.id, 'False Alarm');
                        setSelectedReport(null);
                      }}
                      className="btn-danger text-sm py-2"
                    >
                      <FiX className="mr-2" />
                      Mark False
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsManagementPage;