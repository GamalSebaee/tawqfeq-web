import React from 'react'

const LanguageToggle = ({ language, setLanguage }) => {
  return (
    <div className="language-toggle">
      <button 
        className={`language-btn ${language === 'english' ? 'active' : ''}`}
        onClick={() => setLanguage('english')}
      >
        English
      </button>
      <button 
        className={`language-btn ${language === 'arabic' ? 'active' : ''}`}
        onClick={() => setLanguage('arabic')}
      >
        العربية
      </button>
    </div>
  )
}

export default LanguageToggle
