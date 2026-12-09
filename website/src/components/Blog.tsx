interface BlogProps {
  onBack: () => void;
  onPostClick: (postId: number) => void;
}

export function Blog({ onBack, onPostClick }: BlogProps) {
  const posts = [
    {
      id: 1,
      title: 'كيف تبني تطبيق ويب احترافي مع React و TypeScript',
      excerpt: 'دليل شامل لبناء تطبيقات ويب حديثة باستخدام React و TypeScript مع أفضل الممارسات البرمجية من خبراء Hoska Dev',
      category: 'برمجة',
      categoryColor: 'blue',
      date: '15 ديسمبر 2024',
      readTime: '12 دقيقة',
      gradient: 'from-blue-500 to-cyan-500',
      icon: '💻'
    },
    {
      id: 2,
      title: 'تصميم واجهات مستخدم جذابة مع Tailwind CSS',
      excerpt: 'تعلم كيفية إنشاء تصاميم عصرية وجذابة باستخدام Tailwind CSS مع أمثلة عملية وتجارب حقيقية من مشاريع Hoska Dev',
      category: 'تصميم',
      categoryColor: 'purple',
      date: '14 ديسمبر 2024',
      readTime: '10 دقائق',
      gradient: 'from-purple-500 to-indigo-500',
      icon: '🎨'
    },
    {
      id: 3,
      title: 'أفضل الممارسات لتطوير تطبيقات الويب الحديثة',
      excerpt: 'نصائح وإرشادات من خبراء Hoska Dev لتطوير تطبيقات ويب سريعة وآمنة وقابلة للتطوير باستخدام أحدث التقنيات',
      category: 'تطوير',
      categoryColor: 'green',
      date: '13 ديسمبر 2024',
      readTime: '15 دقيقة',
      gradient: 'from-green-500 to-emerald-500',
      icon: '🚀'
    }
  ];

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
          <h1 className="text-5xl text-white mb-4">المدونة التقنية</h1>
          <p className="text-xl text-white/90">مقالات متخصصة في البرمجة وتطوير تطبيقات الويب</p>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div
              key={post.id}
              onClick={() => onPostClick(post.id)}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-2"
            >
              <div className={`h-56 bg-gradient-to-br ${post.gradient} flex items-center justify-center`}>
                <span className="text-8xl">{post.icon}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`bg-${post.categoryColor}-100 text-${post.categoryColor}-700 px-3 py-1 rounded-full text-xs`}>
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500">{post.date}</span>
                  <span className="text-xs text-gray-500">• {post.readTime}</span>
                </div>
                <h3 className="text-2xl text-gray-900 mb-4 leading-tight">{post.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-blue-600">
                  <span>اقرأ المقال الكامل</span>
                  <span>←</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* About Hoska Dev */}
        <div className="mt-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-12 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl mb-6">من نحن؟</h2>
            <p className="text-xl leading-relaxed mb-8 opacity-90">
              جميع مقالاتنا مكتوبة بخبرة فريق{' '}
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-yellow-300 transition-colors font-bold"
              >
                Hoska Dev
              </a>
              {' '}المتخصص في تطوير تطبيقات الويب والموبايل. نشارك معكم أفضل الممارسات والتقنيات الحديثة التي نستخدمها في مشاريعنا الحقيقية.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-blue-600 px-8 py-4 rounded-2xl hover:shadow-2xl transition-all flex items-center gap-2"
              >
                <span>زر موقعنا</span>
                <span>→</span>
              </a>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-2xl hover:bg-white/30 transition-all flex items-center gap-2"
              >
                <span>تواصل معنا</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            مدونة New Star Elctro - مدعومة بخبرة{' '}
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
