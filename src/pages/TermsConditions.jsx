import React, { useState } from 'react'
import LanguageToggle from '../components/LanguageToggle'

const TermsConditions = () => {
  const [language, setLanguage] = useState('english')

  const englishContent = {
    title: "Terms and Conditions",
    sections: [
      {
        title: "Acceptance of Terms",
        content: `By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.

These terms of service may be updated from time to time without notice. Your continued use of the service constitutes acceptance of any changes.`
      },
      {
        title: "Use License",
        content: `Permission is granted to temporarily download one copy of the materials on our website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
• Modify or copy the materials
• Use the materials for any commercial purpose
• Attempt to reverse engineer any software
• Remove any copyright or proprietary notations`
      },
      {
        title: "Disclaimer",
        content: `The materials on our website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.`
      },
      {
        title: "Limitations",
        content: `In no event shall our company or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website, even if we or our authorized representative has been notified orally or in writing of the possibility of such damage.`
      },
      {
        title: "Accuracy of Materials",
        content: `The materials appearing on our website could include technical, typographical, or photographic errors. We do not warrant that any of the materials on its website are accurate, complete, or current. We may make changes to the materials contained on its website at any time without notice.`
      },
      {
        title: "Governing Law",
        content: `These terms and conditions are governed by and construed in accordance with the laws of our jurisdiction and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.`
      }
    ]
  }

  const arabicContent = {
    title: "الشروط والأحكام",
    sections: [
      {
        title: "قبول الشروط",
        content: `من خلال الوصول إلى هذا الموقع واستخدامه، فإنك تقبل وتوافق على الالتزام بشروط وأحكام هذه الاتفاقية. إذا كنت لا توافق على الالتزام بما ورد أعلاه، يرجى عدم استخدام هذه الخدمة.

قد يتم تحديث شروط الخدمة هذه من وقت لآخر دون إشعار. استمرارك في استخدام الخدمة يشكل قبولاً لأي تغييرات.`
      },
      {
        title: "ترخيص الاستخدام",
        content: `يُمنح الإذن بتنزيل نسخة واحدة مؤقتة من المواد الموجودة على موقعنا الإلكتروني للعرض الشخصي غير التجاري المؤقت فقط. هذا منح ترخيص وليس نقل ملكية، وبموجب هذا الترخيص لا يجوز لك:
• تعديل أو نسخ المواد
• استخدام المواد لأي غرض تجاري
• محاولة الهندسة العكسية لأي برنامج
• إزالة أي حقوق طبع ونشر أو تدوينات ملكية`
      },
      {
        title: "إخلاء المسؤولية",
        content: `يتم توفير المواد الموجودة على موقعنا الإلكتروني على أساس "كما هي". نحن لا نقدم أي ضمانات، صريحة أو ضمنية، ونخلي مسؤوليتنا بموجب هذا وننفي جميع الضمانات الأخرى بما في ذلك، على سبيل المثال لا الحصر، الضمانات الضمنية أو شروط القابلية للتسويق أو الملاءمة لغرض معين أو عدم انتهاك الملكية الفكرية أو أي انتهاك آخر للحقوق.`
      },
      {
        title: "القيود",
        content: `في أي حال من الأحوال لن تكون شركتنا أو مورديها مسؤولين عن أي أضرار (بما في ذلك، على سبيل المثال لا الحصر، الأضرار الناجمة عن فقدان البيانات أو الربح، أو بسبب انقطاع الأعمال) الناشئة عن استخدام أو عدم القدرة على استخدام المواد الموجودة على موقعنا الإلكتروني، حتى لو تم إخطارنا أو ممثلنا المعتمد شفهياً أو كتابياً بإمكانية حدوث مثل هذا الضرر.`
      },
      {
        title: "دقة المواد",
        content: `قد تتضمن المواد التي تظهر على موقعنا الإلكتروني أخطاء تقنية أو مطبعية أو فوتوغرافية. نحن لا نضمن أن أي من المواد الموجودة على موقعنا الإلكتروني دقيقة أو كاملة أو حديثة. قد نقوم بإجراء تغييرات على المواد الموجودة على موقعنا الإلكتروني في أي وقت دون إشعار.`
      },
      {
        title: "القانون الحاكم",
        content: `تخضع هذه الشروط والأحكام وتُفسر وفقاً لقوانين ولايتنا القضائية وأنت تخضع بشكل لا رجعة فيه للولاية القضائية الحصرية للمحاكم في تلك الولاية أو الموقع.`
      }
    ]
  }

  const content = language === 'english' ? englishContent : arabicContent

  return (
    <div className="terms-conditions">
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

export default TermsConditions
