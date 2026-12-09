import { useState } from 'react';

interface ContactFormProps {
  onBack: () => void;
}

export function ContactForm({ onBack }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا يمكن إضافة منطق إرسال البيانات للـ API
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-full px-4 py-2 mb-6 transition-all flex items-center gap-2"
          >
            <span>→</span>
            <span>العودة للرئيسية</span>
          </button>
          <h1 className="text-5xl text-white mb-4">تواصل معنا</h1>
          <p className="text-xl text-white/90">نحن هنا للإجابة على جميع استفساراتك</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl text-gray-900 mb-8">معلومات الاتصال</h2>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📍</span>
                </div>
                <div>
                  <h3 className="text-lg text-gray-900 mb-2">العنوان</h3>
                  <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📞</span>
                </div>
                <div>
                  <h3 className="text-lg text-gray-900 mb-2">الهاتف</h3>
                  <p className="text-gray-600">+966 50 123 4567</p>
                  <p className="text-sm text-gray-500 mt-1">متاح 24/7</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">✉️</span>
                </div>
                <div>
                  <h3 className="text-lg text-gray-900 mb-2">البريد الإلكتروني</h3>
                  <p className="text-gray-600">support@newstarelctro.shop</p>
                  <p className="text-sm text-gray-500 mt-1">نرد خلال 24 ساعة</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🌐</span>
                </div>
                <div>
                  <h3 className="text-lg text-gray-900 mb-2">الموقع الإلكتروني</h3>
                  <p className="text-gray-600">newstarelctro.shop</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xl text-gray-900 mb-4">تابعنا على</h3>
              <div className="flex gap-3">
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-xl flex items-center justify-center text-white transition-colors"
                >
                  <span className="text-xl">🌐</span>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-xl flex items-center justify-center text-white transition-colors"
                >
                  <span className="text-xl">📘</span>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-pink-600 hover:bg-pink-700 rounded-xl flex items-center justify-center text-white transition-colors"
                >
                  <span className="text-xl">📸</span>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-sky-500 hover:bg-sky-600 rounded-xl flex items-center justify-center text-white transition-colors"
                >
                  <span className="text-xl">🐦</span>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-red-600 hover:bg-red-700 rounded-xl flex items-center justify-center text-white transition-colors"
                >
                  <span className="text-xl">📺</span>
                </a>
              </div>
            </div>

            {/* Working Hours */}
            <div className="mt-12 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="text-xl text-gray-900 mb-4">ساعات العمل</h3>
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between items-center pb-2 border-b border-blue-200">
                  <span>السبت - الخميس</span>
                  <span className="text-blue-600">8:00 ص - 10:00 م</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-blue-200">
                  <span>الجمعة</span>
                  <span className="text-blue-600">مغلق</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>خدمة الطوارئ</span>
                  <span className="text-red-600 flex items-center gap-1">
                    <span className="animate-pulse">⚡</span>
                    <span>24/7</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-3xl text-gray-900 mb-6">أرسل رسالة</h2>
              
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl text-white">✓</span>
                  </div>
                  <h3 className="text-2xl text-gray-900 mb-3">تم إرسال رسالتك بنجاح!</h3>
                  <p className="text-gray-600">سنتواصل معك في أقرب وقت ممكن</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2">
                      الاسم الكامل *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-gray-700 mb-2">
                      البريد الإلكتروني *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="example@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-gray-700 mb-2">
                      رقم الهاتف
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+966 50 123 4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-gray-700 mb-2">
                      الموضوع *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">اختر الموضوع</option>
                      <option value="service">استفسار عن الخدمات</option>
                      <option value="pricing">استفسار عن الأسعار</option>
                      <option value="support">دعم فني</option>
                      <option value="complaint">شكوى</option>
                      <option value="partnership">شراكة</option>
                      <option value="other">أخرى</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-700 mb-2">
                      الرسالة *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-4 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    إرسال الرسالة
                  </button>

                  <p className="text-sm text-gray-600 text-center">
                    بإرسالك لهذا النموذج، أنت توافق على{' '}
                    <button type="button" className="text-blue-600 hover:text-blue-700 underline">
                      سياسة الخصوصية
                    </button>
                  </p>
                </form>
              )}
            </div>

            {/* Powered by */}
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                طُوّر بواسطة{' '}
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 underline"
                >
                  Hoska Dev
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl text-gray-900 mb-8 text-center">أسئلة شائعة</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg text-gray-900 mb-3">كم المدة المتوقعة للرد؟</h3>
              <p className="text-gray-600 leading-relaxed">
                نحن نرد على جميع الاستفسارات خلال 24 ساعة في أيام العمل. للطوارئ، يمكنك الاتصال بنا مباشرة على الرقم الساخن.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg text-gray-900 mb-3">هل الاستشارة مجانية؟</h3>
              <p className="text-gray-600 leading-relaxed">
                نعم! الاستشارة الأولية مجانية تماماً. سنناقش احتياجاتك ونقدم لك عرض سعر واضح قبل البدء.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg text-gray-900 mb-3">هل تغطون جميع مناطق المملكة؟</h3>
              <p className="text-gray-600 leading-relaxed">
                نعم، نقدم خدماتنا في جميع مدن المملكة الرئيسية. للمناطق البعيدة، قد تكون هناك رسوم انتقال إضافية.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg text-gray-900 mb-3">كيف يمكنني حجز موعد؟</h3>
              <p className="text-gray-600 leading-relaxed">
                يمكنك حجز موعد من خلال التطبيق، أو بالاتصال المباشر، أو عبر إرسال رسالة من نموذج التواصل أعلاه.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 New Star Elctro - مدعوم بخبرة{' '}
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
