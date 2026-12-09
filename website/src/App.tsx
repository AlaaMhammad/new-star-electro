import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';

export type ServiceType = 'residential-electric' | 'commercial-electric' | 'maintenance' | 'installation' | 'emergency';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  problemDescription?: string;
  urgencyLevel?: string;
  electricianName?: string;
  equipmentNeeded?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'residential-electric',
    date: '2024-12-16',
    time: '10:00',
    address: 'حي النرجس، الرياض',
    status: 'pending',
    price: 250,
    details: 'تركيب ثريا جديدة',
    problemDescription: 'تركيب ثريا في صالة الاستقبال',
    urgencyLevel: 'عادي',
    equipmentNeeded: 'ثريا، أسلاك، قواطع'
  },
  {
    id: '2',
    serviceType: 'emergency',
    date: '2024-12-15',
    time: '14:00',
    address: 'حي الملقا، الرياض',
    status: 'completed',
    price: 350,
    details: 'عطل كهربائي طارئ',
    problemDescription: 'انقطاع الكهرباء في المنزل بالكامل',
    urgencyLevel: 'عاجل',
    electricianName: 'م. خالد الأحمد'
  },
  {
    id: '3',
    serviceType: 'maintenance',
    date: '2024-12-18',
    time: '09:00',
    address: 'حي الياسمين، الرياض',
    status: 'pending',
    price: 180,
    details: 'صيانة دورية للوحة الكهرباء',
    problemDescription: 'فحص وصيانة اللوحة الكهربائية الرئيسية',
    urgencyLevel: 'عادي'
  },
  {
    id: '4',
    serviceType: 'commercial-electric',
    date: '2024-12-12',
    time: '08:00',
    address: 'حي العليا، الرياض',
    status: 'completed',
    price: 450,
    details: 'تركيب إضاءة محل تجاري',
    problemDescription: 'تركيب نظام إضاءة كامل لمحل جديد',
    urgencyLevel: 'عادي',
    electricianName: 'م. سعد المطيري'
  },
  {
    id: '5',
    serviceType: 'installation',
    date: '2024-12-20',
    time: '11:00',
    address: 'حي السليمانية، الرياض',
    status: 'in-progress',
    price: 320,
    details: 'تركيب مكيفات جديدة',
    problemDescription: 'تمديدات كهربائية لـ 3 مكيفات سبليت',
    urgencyLevel: 'عادي',
    equipmentNeeded: 'أسلاك، قواطع، علب توزيع'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@newstarelctro.shop';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setShowLanding(false); // إذا كان المستخدم مسجلاً، لا تعرض الموقع التعريفي
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  if (!isLoggedIn) {
    // عرض الموقع التعريفي كواجهة افتراضية
    if (showLanding) {
      return <LandingPage onGetStarted={() => setShowLanding(false)} />;
    }
    
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
        onBackToWebsite={() => setShowLanding(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-blue-600 to-cyan-500 sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-9 h-9 rounded-full border-2 border-white shadow-sm"
              />
            )}
            <div>
              <p className="text-white text-sm">{user?.name}</p>
              <p className="text-white/80 text-xs">⚡ New Star Elctro</p>
            </div>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg text-sm transition-colors"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 max-w-md mx-auto shadow-2xl">
        <div className="flex justify-around items-center py-2 px-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className="flex-1 flex flex-col items-center gap-1 py-2 transition-all"
          >
            <div className={`relative ${
              currentScreen === 'home' ? 'transform -translate-y-1' : ''
            }`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                currentScreen === 'home'
                  ? 'bg-blue-500 shadow-lg shadow-blue-200'
                  : 'bg-gray-100'
              }`}>
                <span className="text-xl">{currentScreen === 'home' ? '🏠' : '🏘️'}</span>
              </div>
              {currentScreen === 'home' && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <span className={`text-xs transition-all ${
              currentScreen === 'home'
                ? 'text-blue-600'
                : 'text-gray-500'
            }`}>
              الرئيسية
            </span>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="flex-1 flex flex-col items-center gap-1 py-2 transition-all"
          >
            <div className={`relative ${
              currentScreen === 'service' || currentScreen === 'order' ? 'transform -translate-y-1' : ''
            }`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-orange-200'
                  : 'bg-gray-100'
              }`}>
                <span className="text-xl">{currentScreen === 'service' || currentScreen === 'order' ? '⚡' : '🔌'}</span>
              </div>
              {(currentScreen === 'service' || currentScreen === 'order') && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <span className={`text-xs transition-all ${
              currentScreen === 'service' || currentScreen === 'order'
                ? 'text-orange-600'
                : 'text-gray-500'
            }`}>
              طلب
            </span>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="flex-1 flex flex-col items-center gap-1 py-2 transition-all"
          >
            <div className={`relative ${
              currentScreen === 'history' ? 'transform -translate-y-1' : ''
            }`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                currentScreen === 'history'
                  ? 'bg-green-500 shadow-lg shadow-green-200'
                  : 'bg-gray-100'
              }`}>
                <span className="text-xl">{currentScreen === 'history' ? '📋' : '📄'}</span>
              </div>
              {currentScreen === 'history' && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <span className={`text-xs transition-all ${
              currentScreen === 'history'
                ? 'text-green-600'
                : 'text-gray-500'
            }`}>
              طلباتي
            </span>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="flex-1 flex flex-col items-center gap-1 py-2 transition-all"
          >
            <div className={`relative ${
              currentScreen === 'profile' ? 'transform -translate-y-1' : ''
            }`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                currentScreen === 'profile'
                  ? 'bg-purple-500 shadow-lg shadow-purple-200'
                  : 'bg-gray-100'
              }`}>
                <span className="text-xl">{currentScreen === 'profile' ? '👤' : '👥'}</span>
              </div>
              {currentScreen === 'profile' && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <span className={`text-xs transition-all ${
              currentScreen === 'profile'
                ? 'text-purple-600'
                : 'text-gray-500'
            }`}>
              حسابي
            </span>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}