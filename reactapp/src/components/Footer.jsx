import React from 'react';

const Footer = () => {
  console.log('Footer component rendering');
  return (
    <footer style={{ backgroundColor: '#2c3e50', color: 'white', padding: '1.5rem', textAlign: 'center', marginTop: 'auto', boxShadow: '0 -2px 4px rgba(0,0,0,0.1)', border: '2px solid red' }}>
      <p style={{ margin: 0 }}>FOOTER - &copy; 2024 Notice Management System. All rights reserved.</p>
    </footer>
  );
};

export default Footer;