import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import Routes from './Routes';  // Import ret (or rename to AppRoutes for clarity)
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes />  {/* Render ret component */}
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();