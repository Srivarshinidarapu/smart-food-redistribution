import React from 'react';
import { Users, Utensils, TrendingUp, ShieldCheck } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2>System Overview</h2>
          <p className="text-muted">Real-time statistics for our food redistribution network.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {/* Stat Cards */}
        <div className="glass-card flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-muted font-medium">Total Meals Saved</span>
            <Utensils color="#10b981" size={24} />
          </div>
          <h3 className="title-gradient" style={{ fontSize: '2rem', margin: 0 }}>24,591</h3>
          <p className="text-muted" style={{ fontSize: '0.85rem' }}>+12% from last month</p>
        </div>

        <div className="glass-card flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-muted font-medium">NGOs Connected</span>
            <Users color="#3b82f6" size={24} />
          </div>
          <h3 style={{ fontSize: '2rem', margin: 0 }}>142</h3>
          <p className="text-muted" style={{ fontSize: '0.85rem' }}>Active partners</p>
        </div>

        <div className="glass-card flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-muted font-medium">Predictions Accuracy</span>
            <TrendingUp color="#8b5cf6" size={24} />
          </div>
          <h3 style={{ fontSize: '2rem', margin: 0 }}>94.2%</h3>
          <p className="text-muted" style={{ fontSize: '0.85rem' }}>Based on ML feedback loop</p>
        </div>

        <div className="glass-card flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-muted font-medium">Carbon Offset</span>
            <ShieldCheck color="#10b981" size={24} />
          </div>
          <h3 style={{ fontSize: '2rem', margin: 0 }}>18.4t</h3>
          <p className="text-muted" style={{ fontSize: '0.85rem' }}>CO2 emissions prevented</p>
        </div>
      </div>

      <div className="glass-card mt-4" style={{ minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p className="text-muted">Chart Visualization Placeholder (Use 'Predict Surplus' to add data)</p>
      </div>
    </div>
  );
};

export default Dashboard;
