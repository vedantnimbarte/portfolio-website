import React from 'react';
import ReactDOM from 'react-dom/client';
import { inject } from '@vercel/analytics';
import App from './App';
import './index.css';

// Visitor counts by Vercel. Only on the real site, and empty until Web
// Analytics is turned on in the Vercel project.
if (window.location.hostname.endsWith('vedantnimbarte.com')) inject();

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);