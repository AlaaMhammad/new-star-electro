import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'residential-electric': return 'كهرباء منزلية';
      case 'commercial-electric': return 'كهرباء تجارية';
      case 'maintenance': return 'صيانة كهربائية';
      case 'installation': return 'تركيبات كهربائية';
      case 'emergency': return 'طوارئ كهرباء';
      default: return 'خدمة كهربائية';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'residential-electric': return '🏠';
      case 'commercial-electric': return '🏢';
      case 'maintenance': return '🔧';
      case 'installation': return '⚙️';
      case 'emergency': return '🚨';
      default: return '⚡';
    }
  };

  return (
    <div className="pb-24 bg-gray-50 min-h-screen" dir="rtl">
      {/* New Modern Header */}
      <div className="relative bg-white pt-6 pb-8 px-4 mb-4 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-gray-900 mb-1">مرحباً بك 👋</h1>
            <p className="text-sm text-gray-600">كيف يمكننا مساعدتك اليوم؟</p>
          </div>
          <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
            <span className="text-3xl">⚡</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-4 text-white shadow-md">
            <div className="text-2xl mb-1">{orders.length}</div>
            <div className="text-xs opacity-90">كل الطلبات</div>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-4 text-white shadow-md">
            <div className="text-2xl mb-1">{pendingOrders.length}</div>
            <div className="text-xs opacity-90">جاري التنفيذ</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-4 text-white shadow-md">
            <div className="text-2xl mb-1">{completedOrders.length}</div>
            <div className="text-xs opacity-90">مكتملة</div>
          </div>
        </div>
      </div>

      {/* Main CTA Button */}
      <div className="px-4 mb-6">
        <button
          onClick={onSelectService}
          className="w-full bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 hover:from-yellow-500 hover:via-amber-600 hover:to-orange-600 rounded-3xl p-6 shadow-2xl hover:shadow-3xl transition-all active:scale-98 transform"
        >
          <div className="flex items-center justify-between">
            <div className="text-right">
              <h3 className="text-white text-xl mb-1">اطلب كهربائي الآن</h3>
              <p className="text-white/90 text-sm">استجابة سريعة - خدمة احترافية</p>
            </div>
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <span className="text-4xl">⚡</span>
            </div>
          </div>
        </button>
      </div>

      {/* Services Grid */}
      <div className="px-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-900">الخدمات المتوفرة</h3>
          <span className="text-xs text-gray-500">اختر ما يناسبك</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {/* Residential */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all active:scale-95">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
              <span className="text-2xl">🏠</span>
            </div>
            <p className="text-gray-800 text-sm mb-1">كهرباء منزلية</p>
            <p className="text-xs text-gray-500">من 150 ر.س</p>
          </div>

          {/* Emergency */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all active:scale-95">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-3">
              <span className="text-2xl">🚨</span>
            </div>
            <p className="text-gray-800 text-sm mb-1">طوارئ 24/7</p>
            <p className="text-xs text-gray-500">من 350 ر.س</p>
          </div>

          {/* Maintenance */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all active:scale-95">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
              <span className="text-2xl">🔧</span>
            </div>
            <p className="text-gray-800 text-sm mb-1">صيانة دورية</p>
            <p className="text-xs text-gray-500">من 120 ر.س</p>
          </div>

          {/* Installation */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all active:scale-95">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
              <span className="text-2xl">⚙️</span>
            </div>
            <p className="text-gray-800 text-sm mb-1">تركيبات</p>
            <p className="text-xs text-gray-500">من 200 ر.س</p>
          </div>
        </div>
      </div>

      {/* Active Orders */}
      {pendingOrders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">الطلبات النشطة</h3>
            <button
              onClick={onViewHistory}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <span>عرض الكل</span>
              <span>←</span>
            </button>
          </div>
          <div className="space-y-3">
            {pendingOrders.slice(0, 2).map(order => (
              <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{getServiceIcon(order.serviceType)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-900 text-sm mb-1 truncate">{getServiceName(order.serviceType)}</p>
                        <p className="text-xs text-gray-600 truncate">{order.details}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs whitespace-nowrap ml-2 flex-shrink-0 ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status === 'pending' ? 'قيد المراجعة' : 'جاري التنفيذ'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>📅 {order.date}</span>
                      <span>⏰ {order.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Features */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-900 mb-4">لماذا New Star Elctro؟</h3>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 border border-blue-100">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">✓</span>
              </div>
              <span className="text-sm text-gray-700">كهربائيون معتمدون وذوي خبرة</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">✓</span>
              </div>
              <span className="text-sm text-gray-700">استجابة سريعة للطوارئ</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">✓</span>
              </div>
              <span className="text-sm text-gray-700">أسعار واضحة بدون رسوم خفية</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">✓</span>
              </div>
              <span className="text-sm text-gray-700">ضمان على جميع الأعمال</span>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-900 mb-4">آراء العملاء</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex gap-0.5 mb-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">⭐</span>
              ))}
            </div>
            <p className="text-sm text-gray-700 mb-2">خدمة ممتازة! الكهربائي كان محترف جداً وحل المشكلة بسرعة.</p>
            <p className="text-xs text-gray-500">محمد العتيبي</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex gap-0.5 mb-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">⭐</span>
              ))}
            </div>
            <p className="text-sm text-gray-700 mb-2">استجابوا لحالة الطوارئ بسرعة فائقة. ممتازين!</p>
            <p className="text-xs text-gray-500">فهد السعيد</p>
          </div>
        </div>
      </div>

      {/* Special Offer */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-3xl">🎁</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs">عرض خاص</span>
            </div>
            <h4 className="text-white text-lg mb-2">خصم 20% للعملاء الجدد!</h4>
            <p className="text-white/90 text-sm mb-4">احصل على خصم على أول طلب</p>
            <button
              onClick={onSelectService}
              className="bg-white text-purple-700 px-6 py-2.5 rounded-xl text-sm hover:bg-purple-50 transition-colors shadow-lg"
            >
              اطلب الآن واستفد
            </button>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-900 mb-4">كيف يعمل؟</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-md">
              <span className="text-white text-xl">1</span>
            </div>
            <p className="text-xs text-gray-700 mb-1">اختر الخدمة</p>
            <p className="text-xs text-gray-500">حدد نوع العمل</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-md">
              <span className="text-white text-xl">2</span>
            </div>
            <p className="text-xs text-gray-700 mb-1">احجز موعد</p>
            <p className="text-xs text-gray-500">حدد الوقت</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-md">
              <span className="text-white text-xl">3</span>
            </div>
            <p className="text-xs text-gray-700 mb-1">استلم الخدمة</p>
            <p className="text-xs text-gray-500">الكهربائي في الطريق</p>
          </div>
        </div>
      </div>

      {/* Contact Support */}
      <div className="px-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">💬</span>
              </div>
              <div>
                <p className="text-sm text-gray-900 mb-0.5">تحتاج مساعدة؟</p>
                <p className="text-xs text-gray-600">تواصل معنا الآن</p>
              </div>
            </div>
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm transition-colors">
              واتساب
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
