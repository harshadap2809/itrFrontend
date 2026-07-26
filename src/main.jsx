import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { DocumentsProvider } from './context/DocumentsContext.jsx'
import { SettingsProvider } from './context/SettingsContext.jsx'
import { ProfileProvider } from './context/ProfileContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <SettingsProvider>
        <ProfileProvider>
          <DocumentsProvider>
            <App />
          </DocumentsProvider>
        </ProfileProvider>
      </SettingsProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
