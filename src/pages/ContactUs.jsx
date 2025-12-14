import React, { useState } from 'react'
import LanguageToggle from '../components/LanguageToggle'

const ContactUs = () => {
  const [language, setLanguage] = useState('english')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert(language === 'english' ? 'Thank you for your message!' : 'شكراً لك على رسالتك!')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const englishContent = {
    title: "Contact Us",
    subtitle: "Get in Touch",
    description: "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
    form: {
      name: "Full Name",
      email: "Email Address",
      subject: "Subject",
      message: "Message",
      submit: "Send Message"
    },
    contactInfo: {
      title: "Contact Information",
      email: {
        title: "Email",
        value: "info@legaldocs.com"
      },
      phone: {
        title: "Phone",
        value: "+1 (555) 123-4567"
      },
      address: {
        title: "Address",
        value: "123 Legal Street, Business District, City 12345"
      }
    }
  }

  const arabicContent = {
    title: "اتصل بنا",
    subtitle: "تواصل معنا",
    description: "نحن نحب أن نسمع منك. أرسل لنا رسالة وسنرد في أقرب وقت ممكن.",
    form: {
      name: "الاسم الكامل",
      email: "عنوان البريد الإلكتروني",
      subject: "الموضوع",
      message: "الرسالة",
      submit: "إرسال الرسالة"
    },
    contactInfo: {
      title: "معلومات الاتصال",
      email: {
        title: "البريد الإلكتروني",
        value: "info@legaldocs.com"
      },
      phone: {
        title: "الهاتف",
        value: "+1 (555) 123-4567"
      },
      address: {
        title: "العنوان",
        value: "123 شارع القانون، الحي التجاري، المدينة 12345"
      }
    }
  }

  const content = language === 'english' ? englishContent : arabicContent

  return (
    <div className="contact-us">
      <div className="content-section">
        <LanguageToggle language={language} setLanguage={setLanguage} />
        
        <div className={language === 'arabic' ? 'arabic' : 'english'}>
          <h2 className="section-title">{content.subtitle}</h2>
          <p className="content-text">{content.description}</p>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">{content.form.name}</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="email">{content.form.email}</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="subject">{content.form.subject}</label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="form-input"
                value={formData.subject}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="message">{content.form.message}</label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                value={formData.message}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>
            
            <button type="submit" className="submit-btn">
              {content.form.submit}
            </button>
          </form>
        </div>
      </div>

      <div className="content-section">
        <div className={language === 'arabic' ? 'arabic' : 'english'}>
          <h2 className="section-title">{content.contactInfo.title}</h2>
          
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <h3>{content.contactInfo.email.title}</h3>
              <p>{content.contactInfo.email.value}</p>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <h3>{content.contactInfo.phone.title}</h3>
              <p>{content.contactInfo.phone.value}</p>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <h3>{content.contactInfo.address.title}</h3>
              <p>{content.contactInfo.address.value}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
