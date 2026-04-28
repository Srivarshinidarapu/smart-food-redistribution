import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const MapComponent = () => {
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notificationStatus, setNotificationStatus] = useState(null);
  
  const location = useLocation();
  const surplusAmount = location.state?.surplus || 0;

  // Mock initial coordinate (New York or user location)
  const defaultCenter = [40.7128, -74.0060];

  useEffect(() => {
    const fetchNgos = async () => {
      try {
        const response = await axios.get(`/api/ngos?lat=${defaultCenter[0]}&lng=${defaultCenter[1]}`);
        setNgos(response.data.ngos);
      } catch (err) {
        console.error("Failed to fetch NGOs", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchNgos();
  }, []);

  const handleNotify = async (ngoId) => {
    setNotificationStatus(`Notifying...`);
    try {
      await axios.post('/api/notify', {
        ngo_id: ngoId,
        surplus_amount: surplusAmount > 0 ? surplusAmount : 50 // fallback if navigated directly
      });
      setNotificationStatus(`Success! NGO has been notified to pick up the food.`);
      setTimeout(() => setNotificationStatus(null), 5000);
    } catch (err) {
      setNotificationStatus('Failed to send notification.');
    }
  };

  return (
    <div className="animate-fade-in grid grid-cols-2 gap-6" style={{ gridTemplateColumns: '1fr 350px' }}>
      <div className="glass-card" style={{ padding: '0', overflow: 'hidden', height: '600px', borderRadius: '16px' }}>
        {/* We use Leaflet map */}
        <MapContainer center={defaultCenter} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png"
          />
          {ngos.map(ngo => (
            <Marker key={ngo.id} position={[ngo.lat, ngo.lng]}>
              <Popup>
                <div style={{ color: '#0f172a' }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#0f172a' }}>{ngo.name}</h4>
                  <p style={{ margin: '0 0 10px 0' }}>Distance: {ngo.distance}</p>
                  <button 
                    onClick={() => handleNotify(ngo.id)}
                    style={{ background: '#10b981', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
                  >
                    Notify for Pickup
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
          {/* Donor Location */}
          <Marker position={defaultCenter}>
             <Popup>
                <div style={{ color: '#0f172a' }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#0f172a' }}>Your Location</h4>
                  <p style={{ margin: '0' }}>Food donor.</p>
                </div>
              </Popup>
          </Marker>
        </MapContainer>
      </div>

      <div className="flex flex-col gap-4">
        <div className="glass-card">
          <h2>Nearby NGOs Maps</h2>
          <p className="text-muted">
            {surplusAmount > 0 
              ? `You have ${surplusAmount} meals ready for donation.` 
              : `Explore nearby food rescue partners.`}
          </p>
          <p className="text-muted mt-4" style={{ fontSize: '0.875rem' }}>
            Click on any marker on the map to view organization details and notify them of available surplus.
          </p>
        </div>

        {notificationStatus && (
          <div className="glass-card animate-fade-in" style={{ borderLeft: '4px solid #10b981' }}>
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle size={20} color="#10b981" />
              <span style={{ fontWeight: '500' }}>{notificationStatus}</span>
            </div>
          </div>
        )}

        <div className="glass-card flex-1">
          <h3 className="mb-4">Partner Directory</h3>
          {loading ? (
             <p className="text-muted">Loading...</p>
          ) : (
            <div className="flex flex-col gap-4">
              {ngos.map(ngo => (
                <div key={ngo.id} className="p-4" style={{ background: 'rgba(15, 23, 42, 0.4)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h4 style={{ margin: 0, color: 'white' }}>{ngo.name}</h4>
                  <p className="text-muted" style={{ margin: '0.5rem 0', fontSize: '0.875rem' }}>{ngo.distance} away</p>
                  <button 
                    className="btn btn-outline" 
                    style={{ width: '100%', padding: '0.5rem', fontSize: '0.875rem' }}
                    onClick={() => handleNotify(ngo.id)}
                  >
                    Send Notification
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapComponent;
