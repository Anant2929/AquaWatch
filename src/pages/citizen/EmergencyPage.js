// /src/pages/citizen/EmergencyPage.js
import React, { useState } from 'react';
import { FiAlertTriangle, FiPhone, FiInfo, FiClock, FiMapPin, FiShield, FiHeart, FiUsers, FiZap } from 'react-icons/fi';
import { mockAlerts } from '../../data/mockData';

const EmergencyPage = () => {
  const [selectedAlert, setSelectedAlert] = useState(null);

  const getSeverityClasses = (severity) => {
    switch (severity) {
      case 'Critical': 
        return {
          container: 'bg-gradient-to-r from-accent-critical-50 to-accent-critical-100 border-accent-critical-200',
          icon: 'text-accent-critical-600',
          badge: 'badge-critical',
          title: 'text-accent-critical-800',
          text: 'text-accent-critical-700'
        };
      case 'High': 
        return {
          container: 'bg-gradient-to-r from-accent-high-50 to-accent-high-100 border-accent-high-200',
          icon: 'text-accent-high-600',
          badge: 'badge-high',
          title: 'text-accent-high-800',
          text: 'text-accent-high-700'
        };
      case 'Medium': 
        return {
          container: 'bg-gradient-to-r from-accent-medium-50 to-accent-medium-100 border-accent-medium-200',
          icon: 'text-accent-medium-600',
          badge: 'badge-medium',
          title: 'text-accent-medium-800',
          text: 'text-accent-medium-700'
        };
      default: 
        return {
          container: 'bg-gradient-to-r from-secondary-50 to-secondary-100 border-secondary-200',
          icon: 'text-secondary-600',
          badge: 'badge',
          title: 'text-secondary-800',
          text: 'text-secondary-700'
        };
    }
  };

  const emergencyContacts = [
    {
      name: 'NDRF Helpline',
      number: '1078',
      description: 'National Disaster Response Force',
      icon: FiShield,
      color: 'primary'
    },
    {
      name: 'Police Control Room',
      number: '100 / 112',
      description: 'Emergency Police Response',
      icon: FiUsers,
      color: 'accent-critical'
    },
    {
      name: 'Fire & Rescue',
      number: '101',
      description: 'Fire Department Emergency',
      icon: FiZap,
      color: 'accent-high'
    },
    {
      name: 'Medical Emergency',
      number: '108',
      description: 'Ambulance Services',
      icon: FiHeart,
      color: 'success'
    }
  ];

  const safetyGuidelines = {
    dos: [
      'Move to higher ground immediately',
      'Keep a first-aid kit and emergency supplies ready',
      'Listen to official news and weather updates',
      'Turn off electricity and gas connections',
      'Keep important documents in waterproof containers',
      'Follow evacuation orders promptly'
    ],
    donts: [
      'Do not walk or drive through floodwaters',
      'Do not touch electrical equipment in wet areas',
      'Do not spread rumors or create panic',
      'Do not consume food that has been in contact with floodwater',
      'Do not return home until authorities declare it safe',
      'Do not ignore evacuation warnings'
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-critical-600/5 to-primary-600/5"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-critical-500 to-accent-critical-700 rounded-2xl mb-6 shadow-glow">
              <FiAlertTriangle className="text-white text-2xl" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Emergency Information
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Stay informed about active alerts, emergency contacts, and safety guidelines. 
              Your safety is our priority.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Active Alerts Section */}
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-accent-critical-100 rounded-xl flex items-center justify-center mr-4">
              <FiAlertTriangle className="text-accent-critical-600 text-xl" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-secondary-800">Active Alerts</h2>
              <p className="text-secondary-600">Current emergency notifications and warnings</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockAlerts.map(alert => {
              const severityClasses = getSeverityClasses(alert.severity);
              return (
                <div 
                  key={alert.id} 
                  className={`card-hover p-6 border-l-4 ${severityClasses.container} cursor-pointer`}
                  onClick={() => setSelectedAlert(alert)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${severityClasses.container}`}>
                        <FiAlertTriangle className={`${severityClasses.icon} text-lg`} />
                      </div>
                      <div>
                        <h3 className={`font-bold text-lg ${severityClasses.title}`}>
                          {alert.title}
                        </h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <FiMapPin className={`${severityClasses.icon} text-sm`} />
                          <span className={`text-sm ${severityClasses.text}`}>{alert.location}</span>
                        </div>
                      </div>
                    </div>
                    <span className={severityClasses.badge}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className={`${severityClasses.text} leading-relaxed`}>
                    {alert.message}
                  </p>
                  <div className="flex items-center space-x-2 mt-4">
                    <FiClock className={`${severityClasses.icon} text-sm`} />
                    <span className={`text-sm ${severityClasses.text}`}>
                      Updated 2 hours ago
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Emergency Contacts Section */}
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4">
              <FiPhone className="text-primary-600 text-xl" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-secondary-800">Emergency Contacts</h2>
              <p className="text-secondary-600">Quick access to emergency services</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencyContacts.map((contact, index) => {
              const IconComponent = contact.icon;
              return (
                <div key={index} className="card-hover p-6 text-center group">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-${contact.color}-100 group-hover:scale-110 transition-transform duration-200`}>
                    <IconComponent className={`text-${contact.color}-600 text-2xl`} />
                  </div>
                  <h3 className="text-lg font-bold text-secondary-800 mb-2">{contact.name}</h3>
                  <p className="text-3xl font-bold text-secondary-700 mb-2">{contact.number}</p>
                  <p className="text-sm text-secondary-500">{contact.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Safety Guidelines Section */}
        <section>
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center mr-4">
              <FiInfo className="text-success-600 text-xl" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-secondary-800">Safety Guidelines</h2>
              <p className="text-secondary-600">Important do's and don'ts during water emergencies</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Do's */}
            <div className="card p-8 bg-gradient-to-br from-success-50 to-success-100 border-success-200">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-success-500 rounded-xl flex items-center justify-center mr-3">
                  <span className="text-white text-xl font-bold">✓</span>
                </div>
                <h3 className="text-2xl font-bold text-success-800">Do's</h3>
              </div>
              <ul className="space-y-3">
                {safetyGuidelines.dos.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-success-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-success-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Don'ts */}
            <div className="card p-8 bg-gradient-to-br from-accent-critical-50 to-accent-critical-100 border-accent-critical-200">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-accent-critical-500 rounded-xl flex items-center justify-center mr-3">
                  <span className="text-white text-xl font-bold">✗</span>
                </div>
                <h3 className="text-2xl font-bold text-accent-critical-800">Don'ts</h3>
              </div>
              <ul className="space-y-3">
                {safetyGuidelines.donts.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-accent-critical-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-accent-critical-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* Alert Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="card max-w-2xl w-full p-8 animate-scale-in">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent-critical-100 rounded-xl flex items-center justify-center">
                  <FiAlertTriangle className="text-accent-critical-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary-800">{selectedAlert.title}</h3>
                  <p className="text-secondary-600">{selectedAlert.location}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedAlert(null)}
                className="text-secondary-400 hover:text-secondary-600 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              <p className="text-secondary-700 text-lg leading-relaxed">{selectedAlert.message}</p>
              <div className="flex items-center space-x-4 pt-4 border-t border-secondary-200">
                <span className="badge-critical">{selectedAlert.severity}</span>
                <span className="text-sm text-secondary-500">Updated 2 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmergencyPage;