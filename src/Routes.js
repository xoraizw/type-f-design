import React from 'react';
import { Routes, Route } from 'react-router-dom';
import App from './App';
import Shop from './Shop';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/shop" element={<Shop />} />
      {/* Catch-all route for any undefined paths, redirecting to App */}
      <Route path="*" element={<App />} />
    </Routes>
  );
}

export default AppRoutes;
