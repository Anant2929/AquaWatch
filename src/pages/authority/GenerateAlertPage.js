// /src/pages/authority/GenerateAlertPage.js
import React, { useState } from 'react';
import { FiAlertTriangle, FiMapPin, FiUsers, FiClock, FiEye, FiSend, FiRefreshCw, FiTarget, FiShield } from 'react-icons/fi';

const GenerateAlertPage = () => {
    const [alert, setAlert] = useState({
        location: '',
        severity: 'Medium',
        title: '',
        message: '',
        affectedAreas: '',
        validUntil: '',
        contactInfo: ''
    });

    const [showPreview, setShowPreview] = useState(false);
    const [isBroadcasting, setIsBroadcasting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setAlert(prev => ({ ...prev, [name]: value }));
    };

    const handlePreview = () => {
        setShowPreview(true);
    };

    const handleBroadcast = async (e) => {
        e.preventDefault();
        setIsBroadcasting(true);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        alert(`BROADCASTING ALERT:\n\nTitle: ${alert.title}\nSeverity: ${alert.severity}\nLocation: ${alert.location}\nMessage: ${alert.message}`);
        
        // Reset form
        setAlert({ 
            location: '', 
            severity: 'Medium', 
            title: '', 
            message: '',
            affectedAreas: '',
            validUntil: '',
            contactInfo: ''
        });
        setShowPreview(false);
        setIsBroadcasting(false);
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'Critical': return 'accent-critical';
            case 'High': return 'accent-high';
            case 'Medium': return 'accent-medium';
            default: return 'secondary';
        }
    };

    const getSeverityIcon = (severity) => {
        switch (severity) {
            case 'Critical': return '🚨';
            case 'High': return '⚠️';
            case 'Medium': return '⚡';
            default: return 'ℹ️';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50">
            {/* Header */}
            <div className="bg-white border-b border-secondary-200 px-6 py-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary-800">Generate Alert</h1>
                        <p className="text-secondary-600">Create and broadcast emergency alerts to citizens</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="btn-secondary flex items-center space-x-2">
                            <FiRefreshCw className="text-lg" />
                            <span>Reset</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-2">
                        <div className="card p-8">
                            <div className="flex items-center space-x-3 mb-8">
                                <div className="w-12 h-12 bg-accent-critical-100 rounded-xl flex items-center justify-center">
                                    <FiAlertTriangle className="text-accent-critical-600 text-xl" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-secondary-800">Create New Alert</h2>
                                    <p className="text-secondary-600">Fill in the details to generate an emergency alert</p>
                                </div>
                            </div>
                            
                            <form onSubmit={handleBroadcast} className="space-y-6">
                                {/* Alert Title */}
                                <div>
                                    <label className="label text-lg" htmlFor="title">Alert Title</label>
                                    <input 
                                        type="text" 
                                        name="title" 
                                        value={alert.title} 
                                        onChange={handleChange} 
                                        className="input-field text-lg"
                                        placeholder="e.g., Cyclone Warning, Flood Alert, Landslide Advisory"
                                        required 
                                    />
                                </div>

                                {/* Location and Severity Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="label" htmlFor="location">Target Location</label>
                                        <div className="relative">
                                            <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400" />
                                            <input 
                                                type="text" 
                                                name="location" 
                                                value={alert.location} 
                                                onChange={handleChange} 
                                                className="input-field pl-10"
                                                placeholder="e.g., Coastal Odisha, Mumbai"
                                                required 
                                            />
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <label className="label" htmlFor="severity">Severity Level</label>
                                        <select 
                                            name="severity" 
                                            value={alert.severity} 
                                            onChange={handleChange} 
                                            className="input-field"
                                        >
                                            <option value="Low">Low - Minor inconvenience</option>
                                            <option value="Medium">Medium - Moderate risk</option>
                                            <option value="High">High - Significant risk</option>
                                            <option value="Critical">Critical - Immediate danger</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Affected Areas and Valid Until */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="label" htmlFor="affectedAreas">Affected Areas</label>
                                        <input 
                                            type="text" 
                                            name="affectedAreas" 
                                            value={alert.affectedAreas} 
                                            onChange={handleChange} 
                                            className="input-field"
                                            placeholder="e.g., Districts: Puri, Ganjam, Khurda"
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="label" htmlFor="validUntil">Valid Until</label>
                                        <input 
                                            type="datetime-local" 
                                            name="validUntil" 
                                            value={alert.validUntil} 
                                            onChange={handleChange} 
                                            className="input-field"
                                        />
                                    </div>
                                </div>

                                {/* Alert Message */}
                                <div>
                                    <label className="label text-lg" htmlFor="message">Alert Message</label>
                                    <textarea 
                                        name="message" 
                                        value={alert.message} 
                                        onChange={handleChange} 
                                        rows="6" 
                                        className="input-field resize-none"
                                        placeholder="Provide clear instructions, safety measures, and contact information for citizens..."
                                        required
                                    ></textarea>
                                    <p className="text-sm text-secondary-500 mt-2">
                                        Be specific about the threat, recommended actions, and evacuation procedures if necessary.
                                    </p>
                                </div>

                                {/* Contact Information */}
                                <div>
                                    <label className="label" htmlFor="contactInfo">Contact Information</label>
                                    <input 
                                        type="text" 
                                        name="contactInfo" 
                                        value={alert.contactInfo} 
                                        onChange={handleChange} 
                                        className="input-field"
                                        placeholder="e.g., Emergency Helpline: 1078, Control Room: +91-XXX-XXXX"
                                    />
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                                    <button 
                                        type="button" 
                                        onClick={handlePreview}
                                        className="btn-secondary flex items-center justify-center space-x-2 flex-1"
                                    >
                                        <FiEye className="text-lg" />
                                        <span>Preview Alert</span>
                                    </button>
                                    <button 
                                        type="submit" 
                                        disabled={isBroadcasting}
                                        className="btn-danger flex items-center justify-center space-x-2 flex-1"
                                    >
                                        {isBroadcasting ? (
                                            <>
                                                <div className="spinner w-5 h-5"></div>
                                                <span>Broadcasting...</span>
                                            </>
                                        ) : (
                                            <>
                                                <FiSend className="text-lg" />
                                                <span>Broadcast Alert</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Preview Section */}
                    <div className="lg:col-span-1">
                        <div className="card p-6 sticky top-6">
                            <h3 className="text-lg font-bold text-secondary-800 mb-4 flex items-center">
                                <FiEye className="mr-2" />
                                Alert Preview
                            </h3>
                            
                            {alert.title ? (
                                <div className={`p-4 rounded-xl border-l-4 bg-${getSeverityColor(alert.severity)}-50 border-${getSeverityColor(alert.severity)}-200`}>
                                    <div className="flex items-start space-x-3">
                                        <div className="text-2xl">{getSeverityIcon(alert.severity)}</div>
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <h4 className="font-bold text-lg text-secondary-800">{alert.title}</h4>
                                                <span className={`badge badge-${getSeverityColor(alert.severity)}`}>
                                                    {alert.severity}
                                                </span>
                                            </div>
                                            
                                            {alert.location && (
                                                <div className="flex items-center space-x-2 mb-2 text-sm text-secondary-600">
                                                    <FiMapPin className="text-sm" />
                                                    <span>{alert.location}</span>
                                                </div>
                                            )}
                                            
                                            {alert.message && (
                                                <p className="text-sm text-secondary-700 mb-3 leading-relaxed">
                                                    {alert.message}
                                                </p>
                                            )}
                                            
                                            {alert.affectedAreas && (
                                                <div className="text-xs text-secondary-600 mb-2">
                                                    <strong>Affected Areas:</strong> {alert.affectedAreas}
                                                </div>
                                            )}
                                            
                                            {alert.contactInfo && (
                                                <div className="text-xs text-secondary-600">
                                                    <strong>Contact:</strong> {alert.contactInfo}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-8 text-secondary-500">
                                    <FiAlertTriangle className="text-4xl mx-auto mb-3 text-secondary-300" />
                                    <p>Fill in the form to see a preview of your alert</p>
                                </div>
                            )}

                            {/* Alert Statistics */}
                            <div className="mt-6 space-y-3">
                                <h4 className="font-semibold text-secondary-800">Alert Statistics</h4>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-secondary-600">Estimated Reach:</span>
                                        <span className="font-semibold text-secondary-800">~50,000 citizens</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-secondary-600">Priority Level:</span>
                                        <span className={`font-semibold text-${getSeverityColor(alert.severity)}-600`}>
                                            {alert.severity}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-secondary-600">Channels:</span>
                                        <span className="font-semibold text-secondary-800">SMS, App, Web</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GenerateAlertPage;