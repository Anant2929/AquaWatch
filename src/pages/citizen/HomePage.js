// /src/pages/citizen/HomePage.js
import React, { useState } from 'react';
import { FiUploadCloud, FiMapPin, FiAlertTriangle, FiShield, FiClock, FiCheckCircle } from 'react-icons/fi';

const HomePage = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your report has been submitted for verification.");
    // Here you would typically handle form submission logic
    e.target.reset();
    setUploadedFiles([]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/5 to-accent-high-500/5"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl mb-6 shadow-glow">
              <FiAlertTriangle className="text-white text-2xl" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Report Water Hazards
            </h1>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Help us keep our communities safe by reporting potential water-related hazards. 
              Your reports help authorities respond quickly and effectively.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="card-hover p-6 text-center">
              <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <FiShield className="text-success-600 text-xl" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800 mb-2">1,247</h3>
              <p className="text-secondary-600">Reports Processed</p>
            </div>
            <div className="card-hover p-6 text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <FiClock className="text-primary-600 text-xl" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800 mb-2">2.3 min</h3>
              <p className="text-secondary-600">Average Response Time</p>
            </div>
            <div className="card-hover p-6 text-center">
              <div className="w-12 h-12 bg-accent-high-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle className="text-accent-high-600 text-xl" />
              </div>
              <h3 className="text-2xl font-bold text-secondary-800 mb-2">98.5%</h3>
              <p className="text-secondary-600">Verification Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="card p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-secondary-800 mb-4">Submit Your Report</h2>
              <p className="text-secondary-600 text-lg">
                Provide details about the hazard you've observed. All information is confidential and will be used to help authorities respond effectively.
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* File Upload Section */}
              <div>
                <label className="label text-lg" htmlFor="media-upload">
                  Upload Media (Image/Video)
                </label>
                <div 
                  className={`mt-2 flex justify-center px-6 pt-8 pb-8 border-2 border-dashed rounded-2xl transition-all duration-200 ${
                    isDragOver 
                      ? 'border-primary-400 bg-primary-50' 
                      : 'border-secondary-200 hover:border-primary-300 hover:bg-primary-50/50'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <div className="space-y-4 text-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary-100 rounded-full blur-lg opacity-30"></div>
                      <FiUploadCloud className="relative mx-auto h-16 w-16 text-primary-400" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex text-sm text-secondary-600 justify-center">
                        <label htmlFor="file-upload" className="relative cursor-pointer font-semibold text-primary-600 hover:text-primary-700 focus-within:outline-none">
                          <span>Click to upload</span>
                          <input 
                            id="file-upload" 
                            name="file-upload" 
                            type="file" 
                            multiple
                            accept="image/*,video/*"
                            className="sr-only" 
                            onChange={handleFileSelect}
                          />
                        </label>
                        <span className="mx-2">or</span>
                        <span>drag and drop</span>
                      </div>
                      <p className="text-xs text-secondary-500">PNG, JPG, MP4 up to 10MB each</p>
                    </div>
                  </div>
                </div>

                {/* Uploaded Files Preview */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <h4 className="text-sm font-semibold text-secondary-700">Uploaded Files:</h4>
                    <div className="space-y-2">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between bg-secondary-50 rounded-xl p-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                              <FiUploadCloud className="text-primary-600 text-sm" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-secondary-700">{file.name}</p>
                              <p className="text-xs text-secondary-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="text-secondary-400 hover:text-secondary-600 transition-colors"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="label text-lg" htmlFor="description">
                  Hazard Description
                </label>
                <textarea
                  id="description"
                  rows="5"
                  className="input-field resize-none"
                  placeholder="Describe the hazard in detail. Include what you see, the severity, any immediate risks, and any other relevant information that could help authorities respond effectively."
                  required
                ></textarea>
              </div>

              {/* Location */}
              <div>
                <label className="label text-lg" htmlFor="location">
                  Location
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <input
                      id="location"
                      type="text"
                      className="input-field"
                      placeholder="e.g., Marine Drive, Mumbai, Maharashtra"
                      required
                    />
                  </div>
                  <button 
                    type="button" 
                    className="btn-secondary flex items-center justify-center space-x-2 whitespace-nowrap"
                  >
                    <FiMapPin className="text-lg" />
                    <span>Use my location</span>
                  </button>
                </div>
              </div>

              {/* Severity Level */}
              <div>
                <label className="label text-lg" htmlFor="severity">
                  Severity Level
                </label>
                <select id="severity" className="input-field">
                  <option value="low">Low - Minor inconvenience</option>
                  <option value="medium" selected>Medium - Moderate risk</option>
                  <option value="high">High - Significant risk</option>
                  <option value="critical">Critical - Immediate danger</option>
                </select>
              </div>
              
              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="btn-primary w-full text-lg py-4 shadow-glow hover:shadow-glow-lg"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <FiAlertTriangle className="text-xl" />
                    <span>Submit Hazard Report</span>
                  </span>
                </button>
                <p className="text-center text-sm text-secondary-500 mt-3">
                  Your report will be reviewed by authorities within 24 hours
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;