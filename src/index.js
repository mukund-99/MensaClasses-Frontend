import React from 'react';
import ReactDOM from 'react-dom';
import App from './App.jsx';
// import Navbar from "./pages/Navbar.jsx";
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "bootstrap-icons/font/bootstrap-icons.css";
import 'react-icons';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <>
      <App></App>
    </>
  </React.StrictMode>
);
reportWebVitals();
