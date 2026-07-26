import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Splash from './pages/Splash.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ComingSoon from './components/ComingSoon.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Built one by one — each of these gets replaced with a real page */}
      <Route path="/upload" element={<ComingSoon label="Upload Document" />} />
      <Route
        path="/analysis"
        element={<ComingSoon label="Analysis Progress" />}
      />
      <Route
        path="/analysis/:id"
        element={<ComingSoon label="Analysis Result" />}
      />
      <Route path="/chatbot" element={<ComingSoon label="AI Chatbot" />} />
      <Route path="/summary" element={<ComingSoon label="Summary Report" />} />
      <Route path="/profile" element={<ComingSoon label="Profile" />} />
      <Route path="/settings" element={<ComingSoon label="Settings" />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
