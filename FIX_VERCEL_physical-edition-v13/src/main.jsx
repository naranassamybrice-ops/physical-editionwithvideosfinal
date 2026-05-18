import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import PhysicalEditionCompanionV13 from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PhysicalEditionCompanionV13 />
  </React.StrictMode>
);
