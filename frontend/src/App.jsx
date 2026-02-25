import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Chatbot from './pages/Chatbot';
import Analytics from './pages/Analytics';
import Register from './pages/Register';

function App() {
    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Login />} /> {/* Placeholder reuse for demo */}

                {/* Dashboard Protected Routes */}
                <Route path="/dashboard" element={<Dashboard />}>
                    <Route index element={<Navigate to="/dashboard/chat" replace />} />
                    <Route path="chat" element={<Chatbot />} />
                    <Route path="analytics" element={<Analytics />} />
                    <Route path="settings" element={<div className="p-8 glass rounded-2xl">Settings Panel Under Development</div>} />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
