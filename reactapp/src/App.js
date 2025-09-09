import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import AddNotice from './components/AddNotice';
import ViewNotice from './components/ViewNotice';
import EditNotice from './components/EditNotice';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddNotice />} />
          <Route path="/view" element={<ViewNotice />} />
          <Route path="/edit/:id" element={<EditNotice />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;