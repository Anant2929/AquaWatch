// /src/data/mockData.js

// Added hazardType for the bar chart
export const mockReports = [
    { id: "R123", location: "Mumbai, Maharashtra", state: "Maharashtra", description: "Severe waterlogging near Marine Drive after heavy rains.", riskScore: 95, status: "Verified", imageUrl: "https://images.unsplash.com/photo-1567608292435-ff9e83a7f83e?q=80&w=1974&auto=format&fit=crop", lat: 18.9432, lng: 72.8257, hazardType: "Flood" },
    { id: "R124", location: "Puri, Odisha", state: "Odisha", description: "Strong winds and high tides observed on the coast.", riskScore: 80, status: "Pending", imageUrl: "https://images.unsplash.com/photo-1605030255375-9e663da6796e?q=80&w=2070&auto=format&fit=crop", lat: 19.8135, lng: 85.8312, hazardType: "Cyclone" },
    { id: "R125", location: "Joshimath, Uttarakhand", state: "Uttarakhand", description: "Cracks appearing on roads and buildings, indicating ground subsidence.", riskScore: 88, status: "Pending", imageUrl: "https://images.unsplash.com/photo-1611002224578-220a599b82f0?q=80&w=1932&auto=format&fit=crop", lat: 30.5599, lng: 79.5645, hazardType: "Landslide" },
    { id: "R126", location: "Chennai, Tamil Nadu", state: "Tamil Nadu", description: "Urban flooding in low-lying residential areas.", riskScore: 92, status: "Verified", imageUrl: "https://images.unsplash.com/photo-1543329864-4347895057d5?q=80&w=2070&auto=format&fit=crop", lat: 13.0827, lng: 80.2707, hazardType: "Flood" },
  ];
  
  export const mockAlerts = [
    { id: "A01", title: "Cyclone Warning", location: "Coastal Odisha", message: "A severe cyclonic storm is expected to make landfall in 24 hours. Evacuate low-lying areas immediately.", severity: "Critical" },
    { id: "A02", title: "Heavy Rainfall Alert", location: "Mumbai, Maharashtra", message: "Heavy to very heavy rainfall expected in the next 48 hours. Avoid unnecessary travel.", severity: "High" },
    { id: "A03", title: "Landslide Advisory", location: "Uttarakhand", message: "Increased risk of landslides in hilly regions due to persistent rain. Be cautious.", severity: "Medium" },
  ];