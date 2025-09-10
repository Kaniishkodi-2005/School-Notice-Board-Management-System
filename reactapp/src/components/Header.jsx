import React from 'react';

const Header = () => {
  console.log('Header component rendering');
  return (
    <header style={{ backgroundColor: '#2c3e50', color: 'white', padding: '1.5rem', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', border: '2px solid red' }}>
      <h1 style={{ margin: 0, fontSize: '2rem' }}>HEADER - Notice Management System</h1>
    </header>
  );
};

export default Header;