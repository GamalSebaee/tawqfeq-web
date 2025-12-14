import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = () => {
  const location = useLocation()
  
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/privacy':
        return 'Privacy Policy'
      case '/terms':
        return 'Terms & Conditions'
      case '/contact':
        return 'Contact Us'
      default:
        return 'Privacy Policy'
    }
  }

  const getPageSubtitle = () => {
    switch (location.pathname) {
      case '/privacy':
        return 'Your privacy is important to us. Learn how we protect your data.'
      case '/terms':
        return 'Please read these terms carefully before using our services.'
      case '/contact':
        return 'Get in touch with us. We\'d love to hear from you.'
      default:
        return 'Your privacy is important to us. Learn how we protect your data.'
    }
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <nav className="nav">
            <Link to="/" className="logo">LegalDocs</Link>
            <ul className="nav-links">
              <li>
                <Link 
                  to="/privacy" 
                  className={location.pathname === '/privacy' || location.pathname === '/' ? 'active' : ''}
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  to="/terms" 
                  className={location.pathname === '/terms' ? 'active' : ''}
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className={location.pathname === '/contact' ? 'active' : ''}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
          <h1 className="page-title">{getPageTitle()}</h1>
          <p className="page-subtitle">{getPageSubtitle()}</p>
        </div>
      </div>
    </header>
  )
}

export default Header
