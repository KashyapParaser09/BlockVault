import React, { useState, useEffect } from 'react';
import Home from './home.jsx';
import Vault from './vault.jsx';
import './home.css'; // Main styles
import './vault.css'; // Vault specific styles

// This component will act as a simple router
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // This effect will listen for changes in the URL hash to navigate
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'vault') {
        setCurrentPage('vault');
      } else {
        setCurrentPage('home');
      }
    };

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    // Initial check
    handleHashChange();

    // Cleanup listener on component unmount
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);


  // Render the correct page based on the state
  switch (currentPage) {
    case 'vault':
      return <Vault />;
    case 'home':
    default:
      return <Home />;
  }
}
