// /src/components/FooterTicker.js
import React, { useState, useEffect } from 'react';
import { mockAlerts } from '../data/mockData';
import { FiAlertTriangle, FiMapPin, FiClock, FiX } from 'react-icons/fi';

const FooterTicker = () => {
  const [currentAlertIndex, setCurrentAlertIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  
  const highPriorityAlerts = mockAlerts.filter(alert => alert.severity === 'Critical' || alert.severity === 'High');

  useEffect(() => {
    if (isPaused || isMinimized || highPriorityAlerts.length === 0) return;

    const interval = setInterval(() => {
      setCurrentAlertIndex((prevIndex) => 
        (prevIndex + 1) % highPriorityAlerts.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, isMinimized, highPriorityAlerts.length]);

  const getSeverityStyles = (severity) => {
    switch (severity) {
      case 'Critical': 
        return {
          container: 'bg-gradient-to-r from-accent-critical-500 to-accent-critical-600',
          text: 'text-white',
          icon: 'text-accent-critical-200',
          pulse: 'animate-pulse'
        };
      case 'High': 
        return {
          container: 'bg-gradient-to-r from-accent-high-500 to-accent-high-600',
          text: 'text-white',
          icon: 'text-accent-high-200',
          pulse: ''
        };
      default: 
        return {
          container: 'bg-gradient-to-r from-secondary-600 to-secondary-700',
          text: 'text-white',
          icon: 'text-secondary-300',
          pulse: ''
        };
    }
  };

  if (highPriorityAlerts.length === 0) {
    return null;
  }

  const currentAlert = highPriorityAlerts[currentAlertIndex];
  const severityStyles = getSeverityStyles(currentAlert.severity);

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-40 transition-all duration-300 ${
      isMinimized ? 'h-12' : 'h-16'
    }`}>
      <div className={`${severityStyles.container} ${severityStyles.pulse} h-full shadow-lg`}>
        <div className="h-full flex items-center justify-between px-4">
          {/* Alert Content */}
          <div className="flex items-center space-x-4 flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <FiAlertTriangle className={`text-lg ${severityStyles.icon}`} />
              <span className={`text-sm font-semibold ${severityStyles.text} uppercase tracking-wide`}>
                {currentAlert.severity} ALERT
              </span>
            </div>
            
            <div className="flex items-center space-x-2 min-w-0 flex-1">
              <FiMapPin className={`text-sm ${severityStyles.icon}`} />
              <span className={`text-sm font-medium ${severityStyles.text} truncate`}>
                {currentAlert.location}
              </span>
            </div>
            
            <div className="hidden sm:block min-w-0 flex-1">
              <p className={`text-sm ${severityStyles.text} truncate`}>
                {currentAlert.title}: {currentAlert.message}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-2 ml-4">
            {/* Alert Counter */}
            <div className={`text-xs ${severityStyles.text} bg-black/20 px-2 py-1 rounded-full`}>
              {currentAlertIndex + 1} / {highPriorityAlerts.length}
            </div>
            
            {/* Pause/Play Button */}
            <button
              onClick={() => setIsPaused(!isPaused)}
              className={`p-1 rounded-full hover:bg-black/20 transition-colors ${severityStyles.text}`}
              title={isPaused ? 'Resume alerts' : 'Pause alerts'}
            >
              <div className={`w-3 h-3 ${isPaused ? 'bg-current' : 'border-2 border-current'}`}></div>
            </button>
            
            {/* Minimize Button */}
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className={`p-1 rounded-full hover:bg-black/20 transition-colors ${severityStyles.text}`}
              title={isMinimized ? 'Expand alerts' : 'Minimize alerts'}
            >
              <div className={`w-3 h-3 ${isMinimized ? 'border-t-2 border-current' : 'border-b-2 border-current'}`}></div>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
          <div 
            className={`h-full ${severityStyles.container} transition-all duration-100`}
            style={{
              width: isPaused ? '100%' : `${((Date.now() / 1000) % 5) * 20}%`
            }}
          ></div>
        </div>
      </div>

      {/* Alert Details (when not minimized) */}
      {!isMinimized && (
        <div className="bg-white border-t border-secondary-200 p-4 animate-slide-up">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${severityStyles.container}`}>
                  <FiAlertTriangle className="text-white text-lg" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className={`text-lg font-bold ${severityStyles.text}`}>
                    {currentAlert.title}
                  </h3>
                  <span className={`badge badge-${currentAlert.severity.toLowerCase()}`}>
                    {currentAlert.severity}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-secondary-600 mb-2">
                  <div className="flex items-center space-x-1">
                    <FiMapPin className="text-sm" />
                    <span>{currentAlert.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <FiClock className="text-sm" />
                    <span>Updated 2 hours ago</span>
                  </div>
                </div>
                
                <p className="text-secondary-700 leading-relaxed">
                  {currentAlert.message}
                </p>
              </div>
              
              <button
                onClick={() => setIsMinimized(true)}
                className="flex-shrink-0 p-2 text-secondary-400 hover:text-secondary-600 transition-colors"
              >
                <FiX className="text-lg" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FooterTicker;