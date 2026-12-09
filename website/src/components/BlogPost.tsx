interface BlogPostProps {
  postId: number;
  onBack: () => void;
}

export function BlogPost({ postId, onBack }: BlogPostProps) {
  const posts = {
    1: {
      title: 'كيف تبني تطبيق ويب احترافي مع React و TypeScript',
      date: '15 ديسمبر 2024',
      readTime: '12 دقيقة',
      category: 'برمجة',
      gradient: 'from-blue-500 to-cyan-500',
      icon: '💻',
      content: `
        <h2>مقدمة</h2>
        <p>في عالم تطوير الويب الحديث، أصبح React و TypeScript من أقوى الأدوات التي يعتمد عليها المطورون حول العالم. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نستخدم هذه التقنيات يومياً في بناء تطبيقات ويب عالية الجودة لعملائنا. في هذا المقال، سنشارك معكم خبرتنا وأفضل الممارسات التي نتبعها.</p>

        <h2>لماذا React و TypeScript؟</h2>
        <p>عندما بدأنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a> باستخدام React مع TypeScript، لاحظنا فرقاً كبيراً في جودة الكود وسرعة التطوير. React يوفر لنا مكتبة قوية لبناء واجهات المستخدم التفاعلية، بينما TypeScript يضيف طبقة من الأمان والوضوح للكود من خلال نظام الأنواع القوي.</p>

        <p>TypeScript يساعدنا في اكتشاف الأخطاء في وقت مبكر أثناء التطوير، مما يقلل من الأخطاء في الإنتاج. كما أن استخدام الأنواع يجعل الكود أكثر وضوحاً وسهولة في الصيانة، خاصة عندما نعمل على مشاريع كبيرة مع فرق متعددة.</p>

        <h2>إعداد المشروع</h2>
        <p>في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نبدأ جميع مشاريعنا باستخدام Vite كأداة بناء. Vite أسرع بكثير من Create React App التقليدي ويوفر تجربة تطوير ممتازة. لإنشاء مشروع جديد، نستخدم الأمر التالي:</p>

        <pre><code>npm create vite@latest my-app -- --template react-ts</code></pre>

        <p>هذا الأمر ينشئ مشروع React جديد مع دعم TypeScript جاهز للاستخدام. بعد ذلك، ننتقل إلى مجلد المشروع ونثبت التبعيات:</p>

        <pre><code>cd my-app
npm install</code></pre>

        <h2>البنية الأساسية للمشروع</h2>
        <p>نحن في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a> نتبع بنية منظمة لمشاريعنا تساعد في سهولة الصيانة والتطوير. عادة ما نقسم المشروع إلى المجلدات التالية:</p>

        <ul>
          <li><strong>components/</strong>: لجميع مكونات React القابلة لإعادة الاستخدام</li>
          <li><strong>pages/</strong>: للصفحات الرئيسية في التطبيق</li>
          <li><strong>hooks/</strong>: للـ Custom Hooks التي نستخدمها</li>
          <li><strong>utils/</strong>: للدوال المساعدة</li>
          <li><strong>types/</strong>: لتعريفات TypeScript المشتركة</li>
          <li><strong>services/</strong>: للتعامل مع API والخدمات الخارجية</li>
          <li><strong>styles/</strong>: لملفات CSS أو Tailwind</li>
        </ul>

        <h2>كتابة مكونات React مع TypeScript</h2>
        <p>واحدة من أهم الأشياء التي تعلمناها في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a> هي كيفية كتابة مكونات React نظيفة وقابلة للصيانة باستخدام TypeScript. دائماً نبدأ بتعريف واجهة للـ Props:</p>

        <pre><code>interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export function Button({ label, onClick, variant = 'primary', disabled = false }: ButtonProps) {
  return (
    &lt;button
      onClick={onClick}
      disabled={disabled}
      className={\`btn btn-\${variant}\`}
    &gt;
      {label}
    &lt;/button&gt;
  );
}</code></pre>

        <p>هذا النهج يضمن أن كل من يستخدم المكون يعرف بالضبط ما هي الـ Props المطلوبة والاختيارية، ويحصل على مساعدة من محرر الأكواد (IntelliSense) عند استخدام المكون.</p>

        <h2>إدارة الحالة (State Management)</h2>
        <p>في مشاريعنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نستخدم عدة حلول لإدارة الحالة حسب حجم المشروع:</p>

        <ul>
          <li><strong>useState & useReducer</strong>: للحالات المحلية البسيطة</li>
          <li><strong>Context API</strong>: لمشاركة البيانات بين المكونات دون prop drilling</li>
          <li><strong>Zustand أو Redux Toolkit</strong>: للمشاريع الكبيرة التي تحتاج إدارة حالة معقدة</li>
        </ul>

        <p>مثال على استخدام Context API مع TypeScript:</p>

        <pre><code>interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise&lt;void&gt;;
  logout: () => void;
}

const AuthContext = createContext&lt;AuthContextType | undefined&gt;(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}</code></pre>

        <h2>التعامل مع API باستخدام TypeScript</h2>
        <p>واحدة من أقوى ميزات TypeScript هي القدرة على تعريف أنواع للبيانات القادمة من API. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، دائماً نعرف واجهات للبيانات:</p>

        <pre><code>interface ApiResponse&lt;T&gt; {
  data: T;
  message: string;
  success: boolean;
}

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
}

async function fetchProducts(): Promise&lt;ApiResponse&lt;Product[]&gt;&gt; {
  const response = await fetch('/api/products');
  return response.json();
}</code></pre>

        <h2>أفضل الممارسات من خبرتنا</h2>
        <p>بعد سنوات من العمل في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، جمعنا هذه النصائح الذهبية:</p>

        <ol>
          <li><strong>استخدم Strict Mode</strong>: فعّل strict mode في tsconfig.json للحصول على أقصى فائدة من TypeScript</li>
          <li><strong>تجنب any</strong>: استخدم unknown أو الأنواع المحددة بدلاً من any</li>
          <li><strong>استخدم Generics</strong>: للمكونات والدوال القابلة لإعادة الاستخدام</li>
          <li><strong>اختبر الكود</strong>: استخدم Jest و React Testing Library للاختبارات</li>
          <li><strong>استخدم ESLint و Prettier</strong>: للحفاظ على جودة الكود</li>
        </ol>

        <h2>Performance Optimization</h2>
        <p>الأداء أمر حاسم في تطبيقات الويب. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نستخدم عدة تقنيات لتحسين الأداء:</p>

        <ul>
          <li><strong>React.memo</strong>: لتجنب إعادة رسم المكونات غير الضرورية</li>
          <li><strong>useMemo & useCallback</strong>: لتحسين الحسابات الثقيلة</li>
          <li><strong>Code Splitting</strong>: باستخدام React.lazy و Suspense</li>
          <li><strong>Virtual Scrolling</strong>: للقوائم الطويلة</li>
        </ul>

        <h2>الخلاصة</h2>
        <p>بناء تطبيق ويب احترافي باستخدام React و TypeScript يتطلب فهماً جيداً لكلا التقنيتين، بالإضافة إلى اتباع أفضل الممارسات. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نحن نؤمن بأهمية التعلم المستمر ومشاركة الخبرات.</p>

        <p>إذا كنت تبحث عن فريق محترف لتطوير تطبيق ويب لمشروعك، <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">تواصل معنا في Hoska Dev</a> - نحن هنا لمساعدتك في تحويل أفكارك إلى واقع رقمي!</p>

        <div class="bg-blue-50 border-r-4 border-blue-500 p-6 my-8 rounded-lg">
          <p class="text-lg"><strong>💡 نصيحة من فريق Hoska Dev:</strong></p>
          <p>لا تخف من البدء بمشروع صغير! أفضل طريقة لتعلم React و TypeScript هي البدء في بناء تطبيق حقيقي. ابدأ بمشروع بسيط وطوره تدريجياً.</p>
        </div>

        <p>تابع <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a> على وسائل التواصل الاجتماعي للمزيد من المقالات والنصائح البرمجية!</p>
      `
    },
    2: {
      title: 'تصميم واجهات مستخدم جذابة مع Tailwind CSS',
      date: '14 ديسمبر 2024',
      readTime: '10 دقائق',
      category: 'تصميم',
      gradient: 'from-purple-500 to-indigo-500',
      icon: '🎨',
      content: `
        <h2>مقدمة</h2>
        <p>Tailwind CSS أحدث ثورة في طريقة تصميم واجهات المستخدم. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، اعتمدنا Tailwind CSS كأداة رئيسية في جميع مشاريعنا، ولاحظنا تحسناً كبيراً في سرعة التطوير وجودة التصميم. دعونا نشارككم خبرتنا!</p>

        <h2>ما هو Tailwind CSS؟</h2>
        <p>Tailwind CSS هو إطار عمل CSS يعتمد على مفهوم Utility-First، بمعنى أنك تستخدم Classes جاهزة لتطبيق الأنماط مباشرة في HTML. هذا النهج مختلف تماماً عن أطر العمل التقليدية مثل Bootstrap.</p>

        <p>في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نعتبر Tailwind CSS من أفضل الأدوات لعدة أسباب:</p>

        <ul>
          <li><strong>سرعة التطوير</strong>: لا حاجة للتنقل بين HTML و CSS</li>
          <li><strong>مرونة كاملة</strong>: تحكم كامل في كل تفصيلة</li>
          <li><strong>حجم صغير في الإنتاج</strong>: Tailwind يزيل جميع الأنماط غير المستخدمة</li>
          <li><strong>Design System مدمج</strong>: ألوان ومسافات متناسقة</li>
        </ul>

        <h2>البدء مع Tailwind CSS</h2>
        <p>في مشاريعنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نبدأ بتثبيت Tailwind CSS باستخدام npm:</p>

        <pre><code>npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p</code></pre>

        <p>بعد ذلك، نقوم بإعداد ملف tailwind.config.js لتخصيص الألوان والخطوط حسب هوية العميل:</p>

        <pre><code>export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        },
      },
    },
  },
}</code></pre>

        <h2>بناء المكونات بطريقة احترافية</h2>
        <p>واحدة من أهم الدروس التي تعلمناها في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a> هي كيفية بناء مكونات قابلة لإعادة الاستخدام مع Tailwind. إليك مثال على زر (Button) احترافي:</p>

        <pre><code>&lt;button className="
  px-6 py-3 
  bg-blue-600 hover:bg-blue-700 
  text-white 
  rounded-lg 
  shadow-lg hover:shadow-xl
  transition-all duration-300
  transform hover:-translate-y-1
  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
"&gt;
  اضغط هنا
&lt;/button&gt;</code></pre>

        <p>هذا الزر يحتوي على تأثيرات hover، shadow، و transform - كل هذا بدون كتابة سطر واحد من CSS!</p>

        <h2>نظام الألوان والتدرجات</h2>
        <p>في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نستخدم نظام الألوان في Tailwind بشكل مكثف. Tailwind يوفر مجموعة كبيرة من الألوان مع 10 درجات لكل لون (من 50 إلى 900).</p>

        <p>كما نستخدم التدرجات (Gradients) لإضافة عمق وجمال للتصميم:</p>

        <pre><code>&lt;div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500"&gt;
  تدرج جميل
&lt;/div&gt;</code></pre>

        <p>التدرجات تعطي مظهراً عصرياً وجذاباً، ونستخدمها في العناوين، الخلفيات، والأزرار المهمة.</p>

        <h2>Responsive Design</h2>
        <p>التصميم المتجاوب أساسي في جميع مشاريع <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>. Tailwind يجعل هذا سهلاً جداً باستخدام prefixes:</p>

        <pre><code>&lt;div className="
  w-full 
  md:w-1/2 
  lg:w-1/3 
  xl:w-1/4
  p-4 
  md:p-6 
  lg:p-8
"&gt;
  محتوى متجاوب
&lt;/div&gt;</code></pre>

        <p>هذا الـ div سيكون:</p>
        <ul>
          <li>كامل العرض على الموبايل</li>
          <li>نصف العرض على التابلت (md)</li>
          <li>ثلث العرض على الشاشات الكبيرة (lg)</li>
          <li>ربع العرض على الشاشات الضخمة (xl)</li>
        </ul>

        <h2>Dark Mode</h2>
        <p>الوضع الداكن أصبح ضرورياً في التطبيقات الحديثة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نضيف Dark Mode لجميع مشاريعنا باستخدام Tailwind:</p>

        <pre><code>&lt;div className="
  bg-white dark:bg-gray-900 
  text-gray-900 dark:text-white
"&gt;
  يتغير حسب الوضع
&lt;/div&gt;</code></pre>

        <p>لتفعيل Dark Mode، نضيف في tailwind.config.js:</p>

        <pre><code>export default {
  darkMode: 'class', // أو 'media'
  // ...
}</code></pre>

        <h2>الرسوم المتحركة والتحولات</h2>
        <p>التفاعلية مهمة لتجربة مستخدم رائعة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نستخدم classes الرسوم المتحركة في Tailwind:</p>

        <pre><code>&lt;div className="
  transition-all 
  duration-300 
  ease-in-out
  hover:scale-110 
  hover:rotate-3
  hover:shadow-2xl
"&gt;
  حرك الماوس علي!
&lt;/div&gt;</code></pre>

        <p>يمكنك أيضاً إنشاء animations مخصصة في tailwind.config.js:</p>

        <pre><code>theme: {
  extend: {
    animation: {
      'bounce-slow': 'bounce 3s infinite',
      'pulse-fast': 'pulse 1s infinite',
    },
  },
}</code></pre>

        <h2>Grid و Flexbox</h2>
        <p>في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نعتمد بشكل كبير على Grid و Flexbox لبناء التخطيطات. Tailwind يجعل استخدامهما سهلاً جداً:</p>

        <pre><code>/* Flexbox */
&lt;div className="flex items-center justify-between gap-4"&gt;
  &lt;div&gt;عنصر 1&lt;/div&gt;
  &lt;div&gt;عنصر 2&lt;/div&gt;
&lt;/div&gt;

/* Grid */
&lt;div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"&gt;
  &lt;div&gt;بطاقة 1&lt;/div&gt;
  &lt;div&gt;بطاقة 2&lt;/div&gt;
  &lt;div&gt;بطاقة 3&lt;/div&gt;
&lt;/div&gt;</code></pre>

        <h2>تخصيص Tailwind حسب المشروع</h2>
        <p>كل مشروع في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a> له هويته الخاصة. نستخدم tailwind.config.js لتخصيص كل شيء:</p>

        <pre><code>theme: {
  extend: {
    colors: {
      brand: {
        primary: '#1E40AF',
        secondary: '#7C3AED',
      },
    },
    fontFamily: {
      sans: ['Cairo', 'sans-serif'],
      heading: ['Tajawal', 'sans-serif'],
    },
    spacing: {
      '72': '18rem',
      '84': '21rem',
      '96': '24rem',
    },
    borderRadius: {
      '4xl': '2rem',
    },
  },
}</code></pre>

        <h2>أفضل الممارسات من تجربتنا</h2>
        <p>بعد استخدام Tailwind في عشرات المشاريع في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، إليك أهم نصائحنا:</p>

        <ol>
          <li><strong>استخدم @apply للأنماط المتكررة</strong>: إذا كنت تستخدم نفس Classes كثيراً، ضعها في class واحد</li>
          <li><strong>نظم Classes بترتيب منطقي</strong>: Layout، ثم Spacing، ثم Typography، ثم Colors، ثم Effects</li>
          <li><strong>استخدم JIT Mode</strong>: للحصول على جميع القيم الممكنة</li>
          <li><strong>استفد من المكونات</strong>: لا تكرر نفسك - أنشئ مكونات قابلة لإعادة الاستخدام</li>
          <li><strong>استخدم Plugins</strong>: مثل @tailwindcss/forms و @tailwindcss/typography</li>
        </ol>

        <h2>أمثلة واقعية من مشاريعنا</h2>
        <p>في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، استخدمنا Tailwind في بناء:</p>

        <ul>
          <li>منصات التجارة الإلكترونية</li>
          <li>تطبيقات إدارة المحتوى</li>
          <li>لوحات تحكم (Dashboards)</li>
          <li>مواقع الشركات</li>
          <li>تطبيقات الموبايل التقدمية (PWA)</li>
        </ul>

        <p>في كل هذه المشاريع، Tailwind ساعدنا في تقليل وقت التطوير بنسبة 40% مقارنة بـ CSS التقليدي!</p>

        <h2>الخلاصة</h2>
        <p>Tailwind CSS أداة قوية تجعل تصميم واجهات المستخدم أسرع وأسهل وأكثر متعة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نحن نستخدمه في جميع مشاريعنا ونوصي به بشدة.</p>

        <p>إذا كنت تريد تصميماً احترافياً لموقعك أو تطبيقك، فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a> جاهز لمساعدتك!</p>

        <div class="bg-purple-50 border-r-4 border-purple-500 p-6 my-8 rounded-lg">
          <p class="text-lg"><strong>🎨 نصيحة تصميمية من Hoska Dev:</strong></p>
          <p>لا تخف من استخدام الألوان الجريئة والتدرجات! التصميم الحديث يعتمد على الجرأة والإبداع. جرب، واختبر، وكن مبدعاً!</p>
        </div>

        <p>تابع مدونة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a> للمزيد من المقالات حول التصميم والبرمجة!</p>
      `
    },
    3: {
      title: 'أفضل الممارسات لتطوير تطبيقات الويب الحديثة',
      date: '13 ديسمبر 2024',
      readTime: '15 دقيقة',
      category: 'تطوير',
      gradient: 'from-green-500 to-emerald-500',
      icon: '🚀',
      content: `
        <h2>مقدمة</h2>
        <p>تطوير تطبيقات الويب الحديثة يتطلب أكثر من مجرد معرفة بلغات البرمجة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، عملنا على عشرات المشاريع وتعلمنا الكثير من الدروس القيمة. في هذا المقال، سنشارك معكم أهم الممارسات التي نتبعها لضمان بناء تطبيقات ويب عالية الجودة.</p>

        <h2>البنية المعمارية (Architecture)</h2>
        <p>البنية الجيدة هي أساس أي مشروع ناجح. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نتبع مبدأ Separation of Concerns - فصل الاهتمامات. هذا يعني:</p>

        <ul>
          <li><strong>فصل منطق العمل عن واجهة المستخدم</strong></li>
          <li><strong>استخدام طبقة خدمات للتعامل مع API</strong></li>
          <li><strong>عزل إدارة الحالة (State Management)</strong></li>
          <li><strong>تنظيم الملفات بطريقة منطقية وواضحة</strong></li>
        </ul>

        <p>مثال على بنية نموذجية نستخدمها في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>:</p>

        <pre><code>src/
├── components/     # مكونات React
├── pages/         # الصفحات الرئيسية
├── services/      # التعامل مع API
├── hooks/         # Custom Hooks
├── utils/         # دوال مساعدة
├── types/         # تعريفات TypeScript
├── context/       # Context API
├── store/         # State Management
└── styles/        # ملفات الأنماط</code></pre>

        <h2>الأمان (Security)</h2>
        <p>الأمان ليس خياراً، بل ضرورة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نطبق عدة ممارسات لضمان أمان تطبيقاتنا:</p>

        <ol>
          <li><strong>تشفير البيانات الحساسة</strong>: لا تخزن كلمات المرور أو معلومات حساسة بدون تشفير</li>
          <li><strong>استخدام HTTPS</strong>: دائماً وفي جميع المراحل</li>
          <li><strong>حماية من XSS</strong>: تنظيف جميع المدخلات من المستخدم</li>
          <li><strong>حماية من CSRF</strong>: استخدام Tokens للطلبات الحساسة</li>
          <li><strong>التحقق من الصلاحيات</strong>: على الـ Backend وليس فقط Frontend</li>
          <li><strong>تحديث التبعيات</strong>: بانتظام لإصلاح الثغرات الأمنية</li>
        </ol>

        <p>مثال على حماية من XSS في React:</p>

        <pre><code>// ❌ خطأ - عرضة للـ XSS
&lt;div dangerouslySetInnerHTML={{ __html: userInput }} /&gt;

// ✅ صحيح - آمن
&lt;div&gt;{sanitizeHtml(userInput)}&lt;/div&gt;</code></pre>

        <h2>الأداء (Performance)</h2>
        <p>المستخدمون يتوقعون تطبيقات سريعة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نستخدم عدة تقنيات لتحسين الأداء:</p>

        <h3>1. Code Splitting</h3>
        <p>تقسيم الكود يقلل حجم الملف الأولي ويسرع التحميل:</p>

        <pre><code>import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));

function App() {
  return (
    &lt;Suspense fallback={&lt;Loading /&gt;}&gt;
      &lt;Dashboard /&gt;
    &lt;/Suspense&gt;
  );
}</code></pre>

        <h3>2. Image Optimization</h3>
        <p>الصور غالباً ما تكون أكبر جزء من حجم الصفحة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نستخدم:</p>

        <ul>
          <li>صيغ حديثة مثل WebP</li>
          <li>Lazy Loading للصور</li>
          <li>Responsive Images (srcset)</li>
          <li>CDN للصور الكبيرة</li>
        </ul>

        <h3>3. Caching</h3>
        <p>الـ Caching يوفر وقت التحميل بشكل كبير:</p>

        <pre><code>// Cache API responses
const cache = new Map();

async function fetchWithCache(url: string) {
  if (cache.has(url)) {
    return cache.get(url);
  }
  
  const data = await fetch(url).then(r => r.json());
  cache.set(url, data);
  return data;
}</code></pre>

        <h2>إمكانية الوصول (Accessibility)</h2>
        <p>التطبيق الجيد يجب أن يكون متاحاً للجميع. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نتأكد من:</p>

        <ul>
          <li><strong>استخدام Semantic HTML</strong>: &lt;button&gt; بدلاً من &lt;div onClick&gt;</li>
          <li><strong>إضافة ARIA attributes</strong>: لتحسين تجربة قارئات الشاشة</li>
          <li><strong>Keyboard Navigation</strong>: التأكد من إمكانية التنقل بالكيبورد</li>
          <li><strong>تباين الألوان</strong>: نسبة تباين مناسبة للنصوص</li>
          <li><strong>Alt Text للصور</strong>: وصف واضح لكل صورة</li>
        </ul>

        <pre><code>&lt;button 
  aria-label="إغلاق النافذة"
  onClick={handleClose}
&gt;
  ✕
&lt;/button&gt;</code></pre>

        <h2>الاختبارات (Testing)</h2>
        <p>الكود بدون اختبارات هو كود هش. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نكتب ثلاثة أنواع من الاختبارات:</p>

        <h3>1. Unit Tests</h3>
        <p>لاختبار الدوال والمكونات بشكل منفصل:</p>

        <pre><code>import { render, screen } from '@testing-library/react';
import { Button } from './Button';

test('renders button with correct text', () => {
  render(&lt;Button&gt;اضغط هنا&lt;/Button&gt;);
  expect(screen.getByText('اضغط هنا')).toBeInTheDocument();
});</code></pre>

        <h3>2. Integration Tests</h3>
        <p>لاختبار تفاعل المكونات مع بعضها:</p>

        <pre><code>test('form submission works correctly', async () => {
  render(&lt;LoginForm /&gt;);
  
  const emailInput = screen.getByLabelText('البريد الإلكتروني');
  const passwordInput = screen.getByLabelText('كلمة المرور');
  const submitButton = screen.getByRole('button', { name: 'دخول' });
  
  await userEvent.type(emailInput, 'test@example.com');
  await userEvent.type(passwordInput, 'password123');
  await userEvent.click(submitButton);
  
  expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
});</code></pre>

        <h3>3. E2E Tests</h3>
        <p>لاختبار التطبيق بالكامل كما يستخدمه المستخدم. نستخدم Playwright أو Cypress.</p>

        <h2>التوثيق (Documentation)</h2>
        <p>الكود الجيد يوثق نفسه، لكن التوثيق الإضافي ضروري. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نوثق:</p>

        <ul>
          <li><strong>README شامل</strong>: شرح المشروع وكيفية تشغيله</li>
          <li><strong>تعليقات JSDoc</strong>: لشرح الدوال والمكونات المعقدة</li>
          <li><strong>Storybook</strong>: لتوثيق المكونات بصرياً</li>
          <li><strong>API Documentation</strong>: باستخدام Swagger أو مشابه</li>
        </ul>

        <pre><code>/**
 * يرسل طلب تسجيل دخول للـ API
 * @param {string} email - البريد الإلكتروني
 * @param {string} password - كلمة المرور
 * @returns {Promise&lt;User&gt;} بيانات المستخدم
 * @throws {AuthError} إذا فشل تسجيل الدخول
 */
async function login(email: string, password: string): Promise&lt;User&gt; {
  // ...
}</code></pre>

        <h2>Git Best Practices</h2>
        <p>في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نتبع ممارسات Git صارمة:</p>

        <ol>
          <li><strong>Commit Messages واضحة</strong>: استخدم Conventional Commits</li>
          <li><strong>Feature Branches</strong>: كل ميزة في فرع منفصل</li>
          <li><strong>Pull Requests</strong>: لا تدمج الكود مباشرة في main</li>
          <li><strong>Code Review</strong>: مراجعة كل كود من شخص آخر</li>
          <li><strong>.gitignore كامل</strong>: لا تحفظ ملفات حساسة أو غير ضرورية</li>
        </ol>

        <pre><code># مثال على Commit Message جيد
feat: add user authentication with JWT
fix: resolve memory leak in dashboard
docs: update API documentation
refactor: simplify payment processing logic</code></pre>

        <h2>CI/CD Pipeline</h2>
        <p>الأتمتة تقلل الأخطاء وتسرع التطوير. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، كل مشروع لديه Pipeline يقوم بـ:</p>

        <ul>
          <li>تشغيل الاختبارات تلقائياً</li>
          <li>فحص الكود (Linting)</li>
          <li>فحص الأمان (Security Scan)</li>
          <li>بناء التطبيق (Build)</li>
          <li>النشر التلقائي (Deploy)</li>
        </ul>

        <p>نستخدم GitHub Actions، GitLab CI، أو Jenkins حسب المشروع.</p>

        <h2>Monitoring & Error Tracking</h2>
        <p>بعد النشر، المراقبة ضرورية. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نستخدم:</p>

        <ul>
          <li><strong>Sentry</strong>: لتتبع الأخطاء في الإنتاج</li>
          <li><strong>Google Analytics</strong>: لتحليل سلوك المستخدمين</li>
          <li><strong>Lighthouse</strong>: لقياس الأداء</li>
          <li><strong>Uptime Monitoring</strong>: للتأكد من عمل الموقع</li>
        </ul>

        <h2>SEO للتطبيقات</h2>
        <p>حتى تطبيقات الويب تحتاج SEO. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نهتم بـ:</p>

        <ul>
          <li><strong>Meta Tags</strong>: عنوان ووصف واضح لكل صفحة</li>
          <li><strong>Open Graph</strong>: للمشاركة على وسائل التواصل</li>
          <li><strong>Sitemap</strong>: خريطة للموقع</li>
          <li><strong>Semantic HTML</strong>: استخدام Tags الصحيحة</li>
          <li><strong>Page Speed</strong>: سرعة التحميل مهمة للـ SEO</li>
        </ul>

        <pre><code>&lt;head&gt;
  &lt;title&gt;New Star Elctro - خدمات كهربائية احترافية&lt;/title&gt;
  &lt;meta name="description" content="احصل على خدمات كهربائية موثوقة..." /&gt;
  &lt;meta property="og:title" content="New Star Elctro" /&gt;
  &lt;meta property="og:description" content="..." /&gt;
  &lt;meta property="og:image" content="/og-image.jpg" /&gt;
&lt;/head&gt;</code></pre>

        <h2>Progressive Web App (PWA)</h2>
        <p>PWA تعطي تجربة تطبيق موبايل من المتصفح. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نحول معظم مشاريعنا إلى PWA للحصول على:</p>

        <ul>
          <li>العمل بدون إنترنت (Offline)</li>
          <li>التثبيت على الشاشة الرئيسية</li>
          <li>إشعارات Push</li>
          <li>تحميل سريع</li>
        </ul>

        <h2>Environment Variables</h2>
        <p>لا تحفظ أي معلومات حساسة في الكود! في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نستخدم ملفات .env:</p>

        <pre><code># .env.local
VITE_API_URL=https://api.example.com
VITE_API_KEY=your-secret-key

# في الكود
const apiUrl = import.meta.env.VITE_API_URL;</code></pre>

        <p>ولا ننسى إضافة .env في .gitignore!</p>

        <h2>الخلاصة</h2>
        <p>تطوير تطبيقات ويب احترافية يتطلب اتباع أفضل الممارسات في كل جانب من جوانب التطوير. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a>، نحن نطبق هذه الممارسات يومياً لضمان تسليم مشاريع عالية الجودة لعملائنا.</p>

        <p>تذكر: الكود النظيف والممارسات الجيدة ليست رفاهية، بل ضرورة لنجاح المشروع على المدى الطويل!</p>

        <div class="bg-green-50 border-r-4 border-green-500 p-6 my-8 rounded-lg">
          <p class="text-lg"><strong>🚀 نصيحة من فريق Hoska Dev:</strong></p>
          <p>ابدأ بتطبيق هذه الممارسات تدريجياً. لا تحاول تطبيق كل شيء دفعة واحدة. اختر ممارسة أو اثنتين، أتقنهما، ثم انتقل للتالية. التحسين المستمر هو المفتاح!</p>
        </div>

        <p>هل تحتاج مساعدة في تطوير مشروعك؟ فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a> جاهز لتحويل أفكارك إلى تطبيقات ويب احترافية. <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700 underline">تواصل معنا اليوم!</a></p>
      `
    }
  };

  const post = posts[postId as keyof typeof posts];

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-gray-900 mb-4">المقال غير موجود</h2>
          <button onClick={onBack} className="text-blue-600 hover:text-blue-700">
            العودة للمدونة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className={`bg-gradient-to-r ${post.gradient} pt-20 pb-16 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-full px-4 py-2 mb-6 transition-all flex items-center gap-2"
          >
            <span>→</span>
            <span>العودة للمدونة</span>
          </button>
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
              {post.category}
            </span>
            <span className="text-white/90 text-sm">{post.date}</span>
            <span className="text-white/90 text-sm">• {post.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-5xl text-white mb-6 leading-tight">{post.title}</h1>
          <div className="flex items-center gap-3 text-white/90">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <span className="text-2xl">👨‍💻</span>
            </div>
            <div>
              <p className="text-sm">كتبه فريق</p>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Hoska Dev
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <div
            className="prose prose-lg max-w-none"
            style={{
              fontSize: '1.125rem',
              lineHeight: '1.75',
              color: '#374151'
            }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

        {/* Share Section */}
        <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl text-gray-900 mb-6">شارك المقال</h3>
          <div className="flex gap-4">
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
              <span>📘</span>
              <span>فيسبوك</span>
            </button>
            <button className="flex-1 bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
              <span>🐦</span>
              <span>تويتر</span>
            </button>
            <button className="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
              <span>📱</span>
              <span>واتساب</span>
            </button>
          </div>
        </div>

        {/* About Hoska Dev */}
        <div className="mt-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-10 text-white">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
              <span className="text-4xl">💻</span>
            </div>
            <div>
              <h3 className="text-2xl mb-4">عن Hoska Dev</h3>
              <p className="text-lg leading-relaxed mb-6 opacity-90">
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-yellow-300 transition-colors font-bold"
                >
                  Hoska Dev
                </a>
                {' '}هي شركة متخصصة في تطوير تطبيقات الويب والموبايل بأحدث التقنيات. نساعد الشركات والأفراد في تحويل أفكارهم إلى منتجات رقمية ناجحة.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-blue-600 px-6 py-3 rounded-xl hover:shadow-2xl transition-all"
                >
                  زر موقعنا →
                </a>
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl hover:bg-white/30 transition-all"
                >
                  تواصل معنا →
                </a>
              </div>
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

      {/* Custom Styles for Blog Content */}
      <style>{`
        .prose h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
          margin-top: 2.5rem;
          margin-bottom: 1.5rem;
          line-height: 1.3;
        }

        .prose h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #374151;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }

        .prose p {
          margin-bottom: 1.5rem;
          line-height: 1.8;
        }

        .prose ul, .prose ol {
          margin: 1.5rem 0;
          padding-right: 2rem;
        }

        .prose li {
          margin-bottom: 0.75rem;
          line-height: 1.7;
        }

        .prose pre {
          background-color: #1f2937;
          color: #f3f4f6;
          padding: 1.5rem;
          border-radius: 1rem;
          overflow-x: auto;
          margin: 1.5rem 0;
          direction: ltr;
          text-align: left;
        }

        .prose code {
          font-family: 'Courier New', monospace;
          font-size: 0.9em;
        }

        .prose a {
          color: #2563eb;
          text-decoration: underline;
        }

        .prose a:hover {
          color: #1d4ed8;
        }

        .prose strong {
          font-weight: 600;
          color: #1f2937;
        }
      `}</style>
    </div>
  );
}
