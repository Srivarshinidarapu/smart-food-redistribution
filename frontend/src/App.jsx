import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Leaf, BarChart2, Map as MapIcon, PlusCircle } from 'lucide-react';
import Dashboard from './components/Dashboard';
import PredictionForm from './components/PredictionForm';
import MapComponent from './components/MapComponent';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar animate-fade-in">
          <Link to="/" className="brand" style={{ textDecoration: 'none' }}>
            <Leaf color="#10b981" size={28} />
            <span className="title-gradient">FoodRescue</span>
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link flex items-center gap-2">
              <BarChart2 size={18} /> Dashboard
            </Link>
            <Link to="/predict" className="nav-link flex items-center gap-2">
              <PlusCircle size={18} /> Predict Surplus
            </Link>
            <Link to="/map" className="nav-link flex items-center gap-2">
              <MapIcon size={18} /> NGO Map
            </Link>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/predict" element={<PredictionForm />} />
            <Route path="/map" element={<MapComponent />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
