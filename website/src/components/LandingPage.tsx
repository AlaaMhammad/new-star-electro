import { useState } from 'react';
import { Blog } from './Blog';
import { BlogPost } from './BlogPost';
import { ContactForm } from './ContactForm';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [currentView, setCurrentView] = useState<'landing' | 'blog' | 'blog-post' | 'contact'>('landing');
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

  const handleBlogPostClick = (postId: number) => {
    setSelectedPostId(postId);
    setCurrentView('blog-post');
    window.scrollTo(0, 0);
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
    setSelectedPostId(null);
    window.scrollTo(0, 0);
  };

  const handleBackToBlog = () => {
    setCurrentView('blog');
    setSelectedPostId(null);
    window.scrollTo(0, 0);
  };

  if (currentView === 'blog') {
    return <Blog onBack={handleBackToLanding} onPostClick={handleBlogPostClick} />;
  }

  if (currentView === 'blog-post' && selectedPostId !== null) {
    return <BlogPost postId={selectedPostId} onBack={handleBackToBlog} />;
  }

  if (currentView === 'contact') {
    return <ContactForm onBack={handleBackToLanding} />;
  }

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <span className="text-xl text-gray-900">New Star Elctro</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">المميزات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 transition-colors">الآراء</a>
              <a href="#download" className="text-gray-700 hover:text-blue-600 transition-colors">التحميل</a>
              <button onClick={() => setCurrentView('blog')} className="text-gray-700 hover:text-blue-600 transition-colors">المدونة</button>
              <button onClick={() => setCurrentView('contact')} className="text-gray-700 hover:text-blue-600 transition-colors">تواصل معنا</button>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all"
              >
                تسجيل الدخول
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm mb-6">
                ⚡ خدمات كهربائية احترافية
              </div>
              <h1 className="text-5xl md:text-6xl mb-6 text-gray-900">
                أخصائي كهرباء في خدمتك <span className="text-blue-600">24/7</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احصل على خدمات كهربائية موثوقة وسريعة من كهربائيين معتمدين ومحترفين. خدمات منزلية، تجارية، وطوارئ على مدار الساعة.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 text-white px-8 py-4 rounded-2xl hover:shadow-2xl transition-all text-lg flex items-center gap-2"
                >
                  <span>ابدأ الآن</span>
                  <span>←</span>
                </button>
                <a
                  href="#download"
                  className="bg-white border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-2xl hover:bg-blue-50 transition-all text-lg"
                >
                  حمل التطبيق
                </a>
              </div>
              <div className="flex items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="text-green-600 text-xl">✓</span>
                  <span>كهربائيون معتمدون</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-600 text-xl">✓</span>
                  <span>استجابة سريعة</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-600 text-xl">✓</span>
                  <span>أسعار واضحة</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 mb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">🏠</span>
                    </div>
                    <div>
                      <h4 className="text-gray-900">كهرباء منزلية</h4>
                      <p className="text-sm text-gray-600">من 150 ر.س</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">🚨</span>
                    </div>
                    <div>
                      <h4 className="text-gray-900">طوارئ 24/7</h4>
                      <p className="text-sm text-gray-600">من 350 ر.س</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">🔧</span>
                    </div>
                    <div>
                      <h4 className="text-gray-900">صيانة دورية</h4>
                      <p className="text-sm text-gray-600">من 120 ر.س</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-4 text-white text-center">
                  <p className="text-sm mb-1">⭐⭐⭐⭐⭐</p>
                  <p className="text-2xl mb-1">+1000</p>
                  <p className="text-sm opacity-90">عميل راضٍ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">لماذا New Star Elctro؟</h2>
            <p className="text-xl text-gray-600">خدمات كهربائية متكاملة بأعلى معايير الجودة</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl text-white">⚡</span>
              </div>
              <h3 className="text-2xl text-gray-900 mb-4">استجابة سريعة</h3>
              <p className="text-gray-700 leading-relaxed">
                نضمن لك الوصول خلال 30-60 دقيقة في حالات الطوارئ، و2-4 ساعات للطلبات العادية. فريقنا جاهز دائماً.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl text-white">✓</span>
              </div>
              <h3 className="text-2xl text-gray-900 mb-4">كهربائيون معتمدون</h3>
              <p className="text-gray-700 leading-relaxed">
                جميع الكهربائيين لدينا معتمدون ومرخصون وذوي خبرة عالية. نتحقق من مؤهلاتهم قبل الانضمام لفريقنا.
              </p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-100 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl text-white">🛡️</span>
              </div>
              <h3 className="text-2xl text-gray-900 mb-4">ضمان 6 أشهر</h3>
              <p className="text-gray-700 leading-relaxed">
                جميع أعمالنا مضمونة لمدة 6 أشهر. نقف خلف عملنا ونضمن لك جودة الخدمة والقطع المستخدمة.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 border border-purple-100 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl text-white">💳</span>
              </div>
              <h3 className="text-2xl text-gray-900 mb-4">أسعار واضحة</h3>
              <p className="text-gray-700 leading-relaxed">
                لا رسوم خفية! أسعار واضحة ومحددة مسبقاً. تعرف على التكلفة قبل بدء العمل بدون مفاجآت.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 border border-pink-100 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-pink-500 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl text-white">📱</span>
              </div>
              <h3 className="text-2xl text-gray-900 mb-4">تطبيق سهل</h3>
              <p className="text-gray-700 leading-relaxed">
                واجهة بسيطة وسهلة الاستخدام. اطلب كهربائي بضغطة زر واحدة وتابع طلبك مباشرة من التطبيق.
              </p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border border-red-100 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl text-white">🔥</span>
              </div>
              <h3 className="text-2xl text-gray-900 mb-4">خدمة 24/7</h3>
              <p className="text-gray-700 leading-relaxed">
                متوفرون على مدار الساعة لحالات الطوارئ. لا تقلق إذا حدثت مشكلة كهربائية في أي وقت، نحن هنا.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">كيف يعمل التطبيق؟</h2>
            <p className="text-xl text-gray-600">ثلاث خطوات بسيطة للحصول على خدمة كهربائية احترافية</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-white text-4xl">1</span>
              </div>
              <h3 className="text-2xl text-gray-900 mb-4">اختر الخدمة</h3>
              <p className="text-gray-700 leading-relaxed">
                حدد نوع الخدمة الكهربائية التي تحتاجها من بين خياراتنا المتنوعة: منزلية، تجارية، صيانة، تركيبات، أو طوارئ.
              </p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-white text-4xl">2</span>
              </div>
              <h3 className="text-2xl text-gray-900 mb-4">احجز موعد</h3>
              <p className="text-gray-700 leading-relaxed">
                حدد الوقت والمكان المناسبين لك، وأضف تفاصيل المشكلة. سنرسل لك كهربائي محترف في الموعد المحدد.
              </p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-white text-4xl">3</span>
              </div>
              <h3 className="text-2xl text-gray-900 mb-4">استلم الخدمة</h3>
              <p className="text-gray-700 leading-relaxed">
                الكهربائي في الطريق! سيتم حل المشكلة بسرعة واحترافية. ادفع نقداً بعد اكتمال العمل وتأكد من رضاك.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">ماذا يقول عملاؤنا؟</h2>
            <p className="text-xl text-gray-600">آراء حقيقية من عملاء راضين عن خدماتنا</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">⭐</span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                "خدمة ممتازة جداً! الكهربائي وصل في الوقت المحدد وكان محترف للغاية. حل المشكلة بسرعة وبأسعار معقولة. أنصح بشدة!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">👨</span>
                </div>
                <div>
                  <p className="text-gray-900">محمد العتيبي</p>
                  <p className="text-sm text-gray-600">الرياض</p>
                </div>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">⭐</span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                "استجابوا لحالة الطوارئ بسرعة فائقة! كانت المشكلة خطيرة والكهربائي حلها خلال ساعة. شكراً New Star Elctro!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">👨</span>
                </div>
                <div>
                  <p className="text-gray-900">فهد السعيد</p>
                  <p className="text-sm text-gray-600">جدة</p>
                </div>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">⭐</span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                "تطبيق سهل جداً في الاستخدام والأسعار واضحة من البداية. الخدمة احترافية والضمان يعطي ثقة كبيرة. ممتازين!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">👨</span>
                </div>
                <div>
                  <p className="text-gray-900">عبدالله المطيري</p>
                  <p className="text-sm text-gray-600">الدمام</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-cyan-500">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl mb-6">حمل التطبيق الآن</h2>
          <p className="text-xl mb-12 opacity-90">متوفر على جميع المنصات - ابدأ الاستخدام اليوم</p>
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl hover:shadow-2xl transition-all flex items-center gap-3 text-lg">
              <span className="text-3xl">📱</span>
              <div className="text-right">
                <p className="text-xs text-gray-600">متوفر على</p>
                <p className="text-lg">App Store</p>
              </div>
            </button>
            <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl hover:shadow-2xl transition-all flex items-center gap-3 text-lg">
              <span className="text-3xl">🤖</span>
              <div className="text-right">
                <p className="text-xs text-gray-600">متوفر على</p>
                <p className="text-lg">Google Play</p>
              </div>
            </button>
            <button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 text-white px-8 py-4 rounded-2xl hover:shadow-2xl transition-all flex items-center gap-3 text-lg"
            >
              <span className="text-3xl">🌐</span>
              <div className="text-right">
                <p className="text-xs opacity-90">جرب الآن</p>
                <p className="text-lg">نسخة الويب</p>
              </div>
            </button>
          </div>
          <div className="flex justify-center gap-12 text-sm opacity-90">
            <div className="flex items-center gap-2">
              <span className="text-xl">⭐</span>
              <span>تقييم 4.9/5</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl">📥</span>
              <span>+10,000 تحميل</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl">👥</span>
              <span>+1,000 عميل</span>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl text-gray-900 mb-4">من المدونة</h2>
              <p className="text-xl text-gray-600">آخر المقالات التقنية والبرمجية</p>
            </div>
            <button
              onClick={() => setCurrentView('blog')}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
            >
              عرض كل المقالات ←
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div
              onClick={() => handleBlogPostClick(1)}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="h-48 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <span className="text-6xl">💻</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">برمجة</span>
                  <span className="text-xs text-gray-500">15 ديسمبر 2024</span>
                </div>
                <h3 className="text-xl text-gray-900 mb-3">كيف تبني تطبيق ويب احترافي مع React و TypeScript</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  دليل شامل لبناء تطبيقات ويب حديثة باستخدام React و TypeScript مع أفضل الممارسات...
                </p>
                <div className="flex items-center gap-2 text-blue-600 text-sm">
                  <span>اقرأ المزيد</span>
                  <span>←</span>
                </div>
              </div>
            </div>
            <div
              onClick={() => handleBlogPostClick(2)}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="h-48 bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
                <span className="text-6xl">🎨</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs">تصميم</span>
                  <span className="text-xs text-gray-500">14 ديسمبر 2024</span>
                </div>
                <h3 className="text-xl text-gray-900 mb-3">تصميم واجهات مستخدم جذابة مع Tailwind CSS</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  تعلم كيفية إنشاء تصاميم عصرية وجذابة باستخدام Tailwind CSS مع أمثلة عملية...
                </p>
                <div className="flex items-center gap-2 text-blue-600 text-sm">
                  <span>اقرأ المزيد</span>
                  <span>←</span>
                </div>
              </div>
            </div>
            <div
              onClick={() => handleBlogPostClick(3)}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="h-48 bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <span className="text-6xl">🚀</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">تطوير</span>
                  <span className="text-xs text-gray-500">13 ديسمبر 2024</span>
                </div>
                <h3 className="text-xl text-gray-900 mb-3">أفضل الممارسات لتطوير تطبيقات الويب الحديثة</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  نصائح وإرشادات من خبراء Hoska Dev لتطوير تطبيقات ويب سريعة وآمنة وقابلة للتطوير...
                </p>
                <div className="flex items-center gap-2 text-blue-600 text-sm">
                  <span>اقرأ المزيد</span>
                  <span>←</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
                <span className="text-xl">New Star Elctro</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                منصة رائدة لتقديم خدمات كهربائية احترافية في المملكة العربية السعودية.
              </p>
              <div className="flex gap-3">
                <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <span>🌐</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <span>📘</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <span>📸</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <span>🐦</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg mb-6">الخدمات</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">كهرباء منزلية</a></li>
                <li><a href="#" className="hover:text-white transition-colors">كهرباء تجارية</a></li>
                <li><a href="#" className="hover:text-white transition-colors">صيانة دورية</a></li>
                <li><a href="#" className="hover:text-white transition-colors">تركيبات كهربائية</a></li>
                <li><a href="#" className="hover:text-white transition-colors">طوارئ 24/7</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg mb-6">روابط سريعة</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">المميزات</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">آراء العملاء</a></li>
                <li><a href="#download" className="hover:text-white transition-colors">تحميل التطبيق</a></li>
                <li><button onClick={() => setCurrentView('blog')} className="hover:text-white transition-colors">المدونة</button></li>
                <li><button onClick={() => setCurrentView('contact')} className="hover:text-white transition-colors">تواصل معنا</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg mb-6">تواصل معنا</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <span>📧</span>
                  <span>support@newstarelctro.shop</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>📞</span>
                  <span>+966 50 123 4567</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>🌐</span>
                  <span>newstarelctro.shop</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>📍</span>
                  <span>الرياض، المملكة العربية السعودية</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
              <p>© 2024 New Star Elctro. جميع الحقوق محفوظة.</p>
              <div className="flex gap-6">
                <p>
                  طُوّر بواسطة{' '}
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
        </div>
      </footer>
    </div>
  );
}
