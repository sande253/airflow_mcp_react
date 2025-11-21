import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
// Import REAL pages
import Chatbot from './pages/Chatbot';      
import Analytics from './pages/Analytics';  

const App = () => {
  // Dark mode state - reads from localStorage on mount
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });

  // Apply dark mode class to html element and save to localStorage
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Toggle function
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Router>
      <div className="flex relative">

        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        {/* Sidebar - pass darkMode props */}
        <Sidebar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      

        {/* Main Content Area */}
        <div className="flex-1 bg-gray-100 dark:bg-gray-900 min-h-screen transition-colors duration-200">
          <Routes>
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/analytics" element={<Analytics />} />
            {/* Default page */}
            <Route path="/" element={<Chatbot />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
};

export default App;