import React, { useState } from 'react'
import LanguageToggle from '../components/LanguageToggle'

const PrivacyPolicy = () => {
  const [language, setLanguage] = useState('english')

  const englishContent = {
    title: "Privacy Policy",
    sections: [
      {
        title: "Information We Collect",
        content: `We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support. This may include your name, email address, phone number, and payment information.

We also automatically collect certain information about your device and how you interact with our services, including your IP address, browser type, operating system, and usage patterns.`
      },
      {
        title: "How We Use Your Information",
        content: `We use the information we collect to:
• Provide, maintain, and improve our services
• Process transactions and send related information
• Send you technical notices and support messages
• Respond to your comments and questions
• Monitor and analyze trends and usage
• Personalize your experience`
      },
      {
        title: "Information Sharing",
        content: `We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with trusted service providers who assist us in operating our website and conducting our business.`
      },
      {
        title: "Data Security",
        content: `We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.`
      },
      {
        title: "Your Rights",
        content: `You have the right to access, update, or delete your personal information. You may also opt out of certain communications from us. To exercise these rights, please contact us using the information provided below.`
      }
    ]
  }

  const arabicContent = {
    title: "سياسة الخصوصية",
    sections: [
      {
        title: "المعلومات التي نجمعها",
        content: `نحن نجمع المعلومات التي تقدمها لنا مباشرة، مثل عندما تنشئ حساباً أو تقوم بعملية شراء أو تتواصل معنا للحصول على الدعم. قد تشمل هذه المعلومات اسمك وعنوان بريدك الإلكتروني ورقم هاتفك ومعلومات الدفع.

كما نجمع تلقائياً معلومات معينة حول جهازك وكيفية تفاعلك مع خدماتنا، بما في ذلك عنوان IP الخاص بك ونوع المتصفح ونظام التشغيل وأنماط الاستخدام.`
      },
      {
        title: "كيف نستخدم معلوماتك",
        content: `نستخدم المعلومات التي نجمعها من أجل:
• توفير وصيانة وتحسين خدماتنا
• معالجة المعاملات وإرسال المعلومات ذات الصلة
• إرسال الإشعارات التقنية ورسائل الدعم
• الرد على تعليقاتك وأسئلتك
• مراقبة وتحليل الاتجاهات والاستخدام
• تخصيص تجربتك`
      },
      {
        title: "مشاركة المعلومات",
        content: `نحن لا نبيع أو نتاجر أو ننقل معلوماتك الشخصية إلى أطراف ثالثة دون موافقتك، باستثناء ما هو موضح في هذه السياسة. قد نشارك معلوماتك مع مقدمي الخدمات الموثوقين الذين يساعدوننا في تشغيل موقعنا الإلكتروني وإدارة أعمالنا.`
      },
      {
        title: "أمان البيانات",
        content: `نحن نطبق تدابير أمنية مناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التغيير أو الكشف أو التدمير. ومع ذلك، لا توجد طريقة نقل عبر الإنترنت آمنة بنسبة 100%.`
      },
      {
        title: "حقوقك",
        content: `لديك الحق في الوصول إلى معلوماتك الشخصية أو تحديثها أو حذفها. يمكنك أيضاً إلغاء الاشتراك في بعض الاتصالات منا. لممارسة هذه الحقوق، يرجى الاتصال بنا باستخدام المعلومات المقدمة أدناه.`
      }
    ]
  }

  const content = language === 'english' ? englishContent : arabicContent

  return (
    <div className="privacy-policy">
      <div className="content-section">
        <LanguageToggle language={language} setLanguage={setLanguage} />
        
        <div className={language === 'arabic' ? 'arabic' : 'english'}>
          {content.sections.map((section, index) => (
            <div key={index}>
              <h3 className="section-title">{section.title}</h3>
              <div className="content-text">
                {section.content.split('\n').map((paragraph, pIndex) => (
                  <p key={pIndex}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
