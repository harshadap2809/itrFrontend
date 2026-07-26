import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Splash from './pages/Splash.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Upload from './pages/Upload.jsx'
import Analysis from './pages/Analysis.jsx'
import AnalysisResult from './pages/AnalysisResult.jsx'
import Chatbot from './pages/Chatbot.jsx'
import Profile from './pages/Profile.jsx'
import Settings from './pages/Settings.jsx'
import Summary from './pages/Summary.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/analysis" element={<Analysis />} />
      <Route path="/analysis/:id" element={<AnalysisResult />} />
      <Route path="/chatbot" element={<Chatbot />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/summary" element={<Summary />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
