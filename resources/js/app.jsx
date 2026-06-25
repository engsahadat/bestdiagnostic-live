import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import { SiteProvider } from './context/SiteContext';

// Configure Axios
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
axios.defaults.withCredentials = true;

// Import Pages
import ClientHome from './pages/ClientHome';
import ClientAbout from './pages/ClientAbout';
import ClientServices from './pages/ClientServices';
import ClientGallery from './pages/ClientGallery';
import ClientContact from './pages/ClientContact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
    return (
        <SiteProvider>
            <BrowserRouter>
                <Routes>
                {/* Client Side Routes */}
                <Route path="/" element={<ClientHome />} />
                <Route path="/about" element={<ClientAbout />} />
                <Route path="/services" element={<ClientServices />} />
                <Route path="/gallery" element={<ClientGallery />} />
                <Route path="/contact" element={<ClientContact />} />

                {/* Admin Side Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                
                {/* Catch-all redirects to Home */}
                <Route path="*" element={<ClientHome />} />
            </Routes>
        </BrowserRouter>
        </SiteProvider>
    );
}

const rootElement = document.getElementById('root');
if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
