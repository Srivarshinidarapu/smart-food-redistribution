import React, { useState } from 'react';
import axios from 'axios';
import { Send, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PredictionForm = () => {
  const [formData, setFormData] = useState({
    meals_prepared: '',
    expected_customers: '',
    event_type: 'restaurant_daily'
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Connect to backend via relative path (Vercel proxy)
      const response = await axios.post('/api/predict', {
        meals_prepared: parseInt(formData.meals_prepared),
        expected_customers: parseInt(formData.expected_customers),
        event_type: formData.event_type
      });
      
      setPrediction(response.data.predicted_surplus);
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred connecting to the backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in grid grid-cols-2 gap-6" style={{ gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)' }}>
      <div className="glass-card">
        <h2>Predict Expected Surplus</h2>
        <p className="text-muted mb-6">Enter details about your event or daily operations. Our ML model will predict the expected surplus food.</p>
        
        <form onSubmit={handlePredict}>
          <div className="form-group">
            <label className="form-label">Meals Prepared</label>
            <input 
              type="number" 
              className="form-input" 
              min="0" 
              required
              value={formData.meals_prepared}
              onChange={(e) => setFormData({...formData, meals_prepared: e.target.value})}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Expected Customers / Attendees</label>
            <input 
              type="number" 
              className="form-input" 
              min="0" 
              required
              value={formData.expected_customers}
              onChange={(e) => setFormData({...formData, expected_customers: e.target.value})}
            />
          </div>
          
          <div className="form-group mb-6">
            <label className="form-label">Event Type</label>
            <select 
              className="form-select"
              value={formData.event_type}
              onChange={(e) => setFormData({...formData, event_type: e.target.value})}
            >
              <option value="restaurant_daily">Daily Restaurant Operations</option>
              <option value="wedding">Wedding / Banquet</option>
              <option value="conference">Corporate Conference</option>
              <option value="buffet">All-You-Can-Eat Buffet</option>
              <option value="hotel">Hotel Catering</option>
            </select>
          </div>
          
          <button type="submit" className="btn btn-primary w-100" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Predicting...' : <><Send size={18} /> Run Model Prediction</>}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 rounded" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444' }}>
            <div className="flex items-center gap-2" style={{ color: '#ef4444' }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          </div>
        )}
      </div>

      <div className="glass-card flex flex-col justify-center items-center">
        {prediction !== null ? (
          <div className="text-center animate-fade-in">
            <h3 className="text-muted">Estimated Surplus</h3>
            <div className="title-gradient" style={{ fontSize: '5rem', lineHeight: '1', margin: '1rem 0' }}>
              {prediction}
            </div>
            <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>meals</p>
            
            <p className="text-muted mb-6 px-6">
              This surplus can feed {prediction} people. Automatically notify nearby NGOs to claim this food before it goes to waste.
            </p>
            
            <button className="btn btn-primary" onClick={() => navigate('/map', { state: { surplus: prediction } })}>
              Find Nearby NGOs
            </button>
          </div>
        ) : (
          <div className="text-center text-muted" style={{ opacity: 0.5 }}>
            <div style={{ padding: '2rem', border: '2px dashed rgba(255,255,255,0.1)', borderRadius: '50%' }}>
              <AlertCircle size={48} />
            </div>
            <p className="mt-4">Run the prediction model to see results</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictionForm;
