import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsConditions from './pages/TermsConditions'
import ContactUs from './pages/ContactUs'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<PrivacyPolicy />} />
          <Route path="privacy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<TermsConditions />} />
          <Route path="contact" element={<ContactUs />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
