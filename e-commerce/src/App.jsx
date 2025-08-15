import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home.jsx';
import About from './About.jsx';
import './Styles.css';

export default function App() {
  return (
    <Router>
      <nav className="navbar">
        <h1>STEPHEN</h1>
        <div>
          <Link to="/">Home</Link>
          <Link to="/about">More Products</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}
