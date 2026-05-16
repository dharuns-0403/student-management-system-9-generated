import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Admins from './pages/Admins';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admins" element={<Admins />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
