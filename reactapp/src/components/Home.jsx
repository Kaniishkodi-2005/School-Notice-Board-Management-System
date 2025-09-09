import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <h1>Notice Management System</h1>
      <nav>
        <Link to="/add">Add Notice</Link>
        <Link to="/view">View Notices</Link>
      </nav>
    </div>
  );
};

export default Home;