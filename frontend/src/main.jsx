import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './pages/app'
import './assets/styles.css'
import { apiFetch } from '../api';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
