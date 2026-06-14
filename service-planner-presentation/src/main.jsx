import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/tailwind.css';

const params = new URLSearchParams(window.location.search);
if (params.get('slide')) {
  document.body.dataset.singleSlide = 'true';
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
