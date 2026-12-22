import { asset } from './asset.js'

// All the text and links of the site live here. Edit this file to change the content.
// Any text can be a plain string, or { en: '...', ar: '...' } to show a different text per language.

export const profile = {
  name: 'Rahma Mohamed',
  email: 'rahmamohammed3456@gmail.com',
  linkedin: 'https://linkedin.com/in/rahma-mohammad-18a5a3285',
  github: 'https://github.com/rahmamohammed-rgb',
  whatsapp: 'https://wa.me/201095091124',
  // Leave github, whatsapp or cv empty to hide its row in the Contact section.
  cv: asset('/Rahma_Mohamed_CV.pdf'),
}

export const marqueeWords = {
  en: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Git and GitHub', 'Responsive design', 'Flexbox and Grid', 'REST APIs', 'Python', 'Dark mode', 'RTL layouts', 'Accessible markup'],
  ar: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Git وGitHub', 'تصميم متجاوب', 'Flexbox وGrid', 'REST APIs', 'Python', 'الوضع الغامق', 'واجهات RTL', 'كود متاح للجميع'],
}

// Each project: key, name, type, accent colour `pa`, tags, three text blocks, links and one or more screenshots.
// Optional links: `live` (website), `repo` (GitHub), `video` (demo post), `cta` ({ href, label key }).
export const projects = [
  {
    key: 'clarity', pa: '#5FA391',
    name: 'Clarity Studio',
    type: { en: 'Accessible reading platform · DEPI final project', ar: 'منصة قراءة ميسّرة · مشروع DEPI النهائي' },
    tags: { en: 'React · Vite · Express · MongoDB · Gemini AI · English & Arabic (RTL)', ar: 'React · Vite · Express · MongoDB · Gemini AI · عربي وإنجليزي (RTL)' },
    blocks: [
      {
        en: 'Reading long PDFs and articles on a screen is tiring, and readers with different needs, eyesight and languages need a calm, adjustable space to read in, plus help understanding what they read.',
        ar: 'قراءة ملفات PDF والمقالات الطويلة على الشاشة متعبة، والقرّاء باختلاف احتياجاتهم ونظرهم ولغاتهم محتاجين مساحة هادئة قابلة للتعديل، ومساعدة في فهم اللي بيقروه.',
      },
      {
        en: 'React 18 and Vite with React Router, Context API, Formik and Yup, Axios and PDF.js on the front end; IndexedDB and localStorage for the guest library; a Node and Express 5 API with MongoDB, JWT login and Zod validation; and Google Gemini for the AI assistant. The interface works in English (LTR) and Arabic (RTL). I led the five-member team (React Team 2) and built the accessibility and visual design system: Light, Dark and High Contrast themes, colour-blindness modes, brightness settings and a Simplified UI, with responsive layouts and keyboard accessibility.',
        ar: 'React 18 وVite مع React Router وContext API وFormik وYup وAxios وPDF.js في الواجهة؛ وIndexedDB وlocalStorage لمكتبة الزائر؛ وAPI بـ Node وExpress 5 مع MongoDB وتسجيل دخول JWT والتحقق بـ Zod؛ وGoogle Gemini للمساعد الذكي. الواجهة بتشتغل بالإنجليزي (LTR) والعربي (RTL). وقدت الفريق المكوّن من خمسة أفراد (React Team 2) وبنيت نظام إتاحة الوصول والتصميم البصري: ثيمات فاتح وغامق وعالي التباين، ووضعيات لعمى الألوان، وإعدادات السطوع، وواجهة مبسّطة، مع تخطيطات متجاوبة وإتاحة الاستخدام بالكيبورد.',
      },
      {
        en: 'A bilingual reading studio: upload a PDF, text file or web article and read it with adjustable surface colours (including a calm night mode), text size, a focus line and a reading ruler, keep a personal library, and ask Clarity AI to summarize, clarify, extract key points or translate between Arabic and English. Guests can use it without an account. This is the final project of the DEPI program.',
        ar: 'استوديو قراءة ثنائي اللغة: ترفع ملف PDF أو نص أو مقال من الويب وتقرأه بألوان خلفية قابلة للتعديل (منها وضع ليلي هادئ)، وحجم نص، وخط تركيز ومسطرة قراءة، وتحتفظ بمكتبة شخصية، وتطلب من Clarity AI تلخيص أو توضيح أو استخراج النقاط الرئيسية أو الترجمة بين العربي والإنجليزي. والزائر يقدر يستخدمه من غير حساب. وهو المشروع النهائي لبرنامج DEPI.',
      },
    ],
    live: 'https://clarity-studio-nine.vercel.app/',
    repo: 'https://github.com/rahmamohammed-rgb/Depi-Projects-React-Team-2-/tree/main/final-project',
    ratio: '2 / 1',
    shots: [
      { src: asset('/images/cl-welcome.webp'), w: 1200, h: 600, caption: { en: 'Welcome page: explore on your own or guided by AI', ar: 'صفحة الترحيب: استكشف بنفسك أو بمساعدة الذكاء الاصطناعي' } },
      { src: asset('/images/cl-home.webp'), w: 1200, h: 600, caption: { en: 'Reading desk with upload, AI companion and comfort settings', ar: 'مكتب القراءة مع الرفع والمساعد الذكي وإعدادات الراحة' } },
      { src: asset('/images/cl-dashboard.webp'), w: 1200, h: 600, caption: { en: 'Studio home after signing in', ar: 'الصفحة الرئيسية بعد تسجيل الدخول' } },
      { src: asset('/images/cl-sand.webp'), w: 1200, h: 600, caption: { en: 'Soft Sand theme with recent documents', ar: 'ثيم Soft Sand مع آخر المستندات' } },
      { src: asset('/images/cl-contrast.webp'), w: 1200, h: 600, caption: { en: 'High Contrast theme', ar: 'ثيم التباين العالي' } },
      { src: asset('/images/cl-settings.webp'), w: 1200, h: 600, caption: { en: 'Text, spacing and accessibility settings', ar: 'إعدادات النص والمسافات وإتاحة الوصول' } },
      { src: asset('/images/cl-focus.webp'), w: 1200, h: 600, caption: { en: 'Paragraph focus and bionic reading', ar: 'التركيز على الفقرة والقراءة البيونية' } },
      { src: asset('/images/cl-ai.webp'), w: 1200, h: 600, caption: { en: 'Clarity AI helping with a selected passage', ar: 'Clarity AI بيساعد في فقرة محددة' } },
    ],
  },
  {
    key: 'glowcraft', pa: '#F472B6',
    name: 'GlowCraft',
    type: { en: 'Skincare store · ITI graduation project', ar: 'متجر عناية بالبشرة · مشروع تخرج ITI' },
    tags: { en: 'React · Vite · JSON Server · Arabic & English · Light & dark theme', ar: 'React · Vite · JSON Server · عربي وإنجليزي · ثيم فاتح وغامق' },
    blocks: [
      {
        en: 'Skincare shopping can feel confusing, so the store\'s mission is to make it simple, accessible and empowering for everyone.',
        ar: 'التسوق لمنتجات العناية بالبشرة ممكن يكون محيّر، فرسالة المتجر إنه يبقى بسيط وسهل الوصول ومُمكِّن للجميع.',
      },
      {
        en: 'A graduation project built with my ITI team of seven in React, Vite and a JSON Server API: product browsing with filters, a product page, cart and checkout, login and register with validation (guest and logged-in experiences) and an admin dashboard with full CRUD. Our three extra features are a Skin Routine Finder, an Ingredient & Expiry Tracker, and Product Comparison & Wishlist. My part was the About page, the dark and light mode and the Arabic and English support, built with React Context.',
        ar: 'مشروع تخرج بنيته مع فريقي في ITI (سبعة أفراد) باستخدام React وVite وJSON Server: تصفح المنتجات بفلاتر، صفحة المنتج، السلة والدفع، تسجيل الدخول وإنشاء حساب مع التحقق (تجربة الزائر والمستخدم المسجل)، ولوحة تحكم للأدمن بكل عمليات CRUD. المزايا الإضافية الثلاث: باحث روتين البشرة، متتبع المكونات والصلاحية، ومقارنة المنتجات مع قائمة الأمنيات. جزئي كان صفحة About، والوضع الفاتح والغامق، ودعم العربي والإنجليزي باستخدام React Context.',
      },
      {
        en: 'A fully responsive store in light and dark mode, in English and Arabic. Along the way I learned to split work across a team, manage branches and pull requests on GitHub, and review each other\'s work to deliver one consistent product from seven pieces.',
        ar: 'متجر متجاوب بالكامل بالوضع الفاتح والغامق وباللغتين العربية والإنجليزية. وخلال العمل تعلمت أقسّم الشغل على الفريق، وأدير الـ branches والـ pull requests على GitHub، ونراجع شغل بعض عشان نسلّم منتج واحد متناسق من سبع أجزاء.',
      },
    ],
    live: 'https://glow-craft-finally.vercel.app',
    repo: 'https://github.com/EmanOsman621/GlowCraft-finally-',
    video: 'https://www.linkedin.com/posts/eman-osman-7a023929b_iti-informationtechnologyinstitute-react-ugcPost-7512961512655994880-fOKy/',
    ratio: '2 / 1',
    shots: [
      { src: asset('/images/gc-home.webp'), w: 1200, h: 600, caption: { en: 'Home page · light mode', ar: 'الصفحة الرئيسية · الوضع الفاتح' } },
      { src: asset('/images/gc-products.webp'), w: 1200, h: 600, caption: { en: 'Products with filters, wishlist and cart', ar: 'المنتجات مع الفلاتر والمفضلة والسلة' } },
      { src: asset('/images/gc-home-ar.webp'), w: 1200, h: 600, caption: { en: 'Home page · Arabic, dark mode', ar: 'الصفحة الرئيسية · عربي، الوضع الغامق' } },
      { src: asset('/images/gc-about.webp'), w: 1200, h: 600, caption: { en: 'About page · light mode', ar: 'صفحة من نحن · الوضع الفاتح' } },
      { src: asset('/images/gc-about-ar.webp'), w: 1200, h: 600, caption: { en: 'About page · Arabic, dark mode', ar: 'صفحة من نحن · عربي، الوضع الغامق' } },
      { src: asset('/images/gc-routine.webp'), w: 1200, h: 600, caption: { en: 'Skin routine finder on mobile', ar: 'باحث روتين البشرة على الموبايل' } },
      { src: asset('/images/gc-register.webp'), w: 1200, h: 600, caption: { en: 'Create account page', ar: 'صفحة إنشاء حساب' } },
      { src: asset('/images/gc-login.webp'), w: 1200, h: 600, caption: { en: 'Login page in Arabic', ar: 'صفحة تسجيل الدخول بالعربي' } },
    ],
  },
  {
    key: 'freshcart', pa: '#34D399',
    name: 'FreshCart',
    type: { en: 'E-commerce store · DEPI React project', ar: 'متجر إلكتروني · مشروع React في DEPI' },
    tags: { en: 'React · Vite · React Router · Context API · Formik & Yup · Axios · Bootstrap', ar: 'React · Vite · React Router · Context API · Formik وYup · Axios · Bootstrap' },
    blocks: [
      {
        en: 'Online shoppers want to browse, choose and pay without friction, and they expect to stay signed in and keep their cart from page to page.',
        ar: 'المتسوق أونلاين عايز يتصفح ويختار ويدفع من غير تعقيد، ومتوقع يفضل مسجّل دخوله وسلته محفوظة من صفحة للتانية.',
      },
      {
        en: 'React 19 and Vite, React Router with protected routes, the Context API for the cart, Formik and Yup for validated login and register forms, Axios calls to a REST API, Swiper sliders for the categories, and Bootstrap for the layout.',
        ar: 'React 19 وVite، وReact Router مع صفحات محمية، وContext API للسلة، وFormik وYup لنماذج تسجيل الدخول وإنشاء الحساب مع التحقق، واستدعاءات Axios لـ REST API، وسلايدرز Swiper للتصنيفات، وBootstrap للتخطيط.',
      },
      {
        en: 'A working store connected to a live API: users register and log in, browse categories, brands and products, add items to the cart and change quantities, and check out through an address form that starts an online payment. Built during the DEPI program and deployed on Vercel.',
        ar: 'متجر شغال ومتوصل بـ API حقيقي: المستخدم بيسجّل ويدخل، ويتصفح التصنيفات والبراندز والمنتجات، ويضيف للسلة ويعدّل الكميات، ويكمل الطلب من نموذج عنوان بيبدأ عملية دفع أونلاين. اتبنى خلال برنامج DEPI واتنشر على Vercel.',
      },
    ],
    live: 'https://ecommerce-vert-psi.vercel.app',
    repo: 'https://github.com/rahmamohammed-rgb/Ecommerce',
    ratio: '2 / 1',
    shots: [
      { src: asset('/images/fc-home.webp'), w: 1200, h: 600, caption: { en: 'Home page with the hero banner', ar: 'الصفحة الرئيسية مع البانر' } },
      { src: asset('/images/fc-categories.webp'), w: 1200, h: 600, caption: { en: 'Category slider on the products page', ar: 'سلايدر التصنيفات في صفحة المنتجات' } },
      { src: asset('/images/fc-products.webp'), w: 1200, h: 600, caption: { en: 'Product grid with ratings and Add To Cart', ar: 'شبكة المنتجات مع التقييم وزر الإضافة للسلة' } },
      { src: asset('/images/fc-fashion.webp'), w: 1200, h: 600, caption: { en: 'Men\'s fashion products', ar: 'منتجات الأزياء الرجالية' } },
      { src: asset('/images/fc-electronics.webp'), w: 1200, h: 600, caption: { en: 'Electronics products and the app download footer', ar: 'منتجات الإلكترونيات وفوتر تحميل التطبيق' } },
      { src: asset('/images/fc-cart.webp'), w: 1200, h: 600, caption: { en: 'Cart with quantity controls and checkout', ar: 'السلة مع التحكم في الكمية والدفع' } },
      { src: asset('/images/fc-register.webp'), w: 1200, h: 600, caption: { en: 'Register page', ar: 'صفحة إنشاء الحساب' } },
    ],
  },
  {
    key: 'pawsy', pa: '#F59E5B',
    name: 'Pawsy',
    type: { en: 'Pet adoption landing page · DEPI mini project', ar: 'صفحة تبنّي حيوانات أليفة · مشروع DEPI المصغّر' },
    tags: { en: 'HTML5 · CSS3 · JavaScript · Bootstrap 5 · Figma · English & Arabic', ar: 'HTML5 · CSS3 · JavaScript · Bootstrap 5 · Figma · عربي وإنجليزي' },
    blocks: [
      {
        en: 'Visitors who want to adopt a pet need a friendly, searchable place to discover animals and start an adoption, on any device.',
        ar: 'الزوار اللي عايزين يتبنّوا حيوان أليف محتاجين مكان ودود وفيه بحث يكتشفوا فيه الحيوانات ويبدأوا التبنّي، على أي جهاز.',
      },
      {
        en: 'HTML5, CSS3, vanilla JavaScript and Bootstrap 5, with the UI designed in Figma. As team leader of a team of five, I designed the UI in Figma, built the Pets & Filters section, and wrote the shared CSS variables for colours and fonts that unify the whole site.',
        ar: 'HTML5 وCSS3 وJavaScript عادية وBootstrap 5، والتصميم بـ Figma. كقائدة لفريق من خمسة أفراد، صمّمت الواجهة في Figma، وبنيت قسم الحيوانات والفلاتر، وكتبت متغيرات CSS المشتركة للألوان والخطوط اللي بتوحّد الموقع كله.',
      },
      {
        en: 'A responsive landing page with a directory of 18 pets, search and filters by type, age, size and fur colour, a details window that fills in the adoption form, dark mode and Arabic support.',
        ar: 'صفحة هبوط متجاوبة فيها دليل لـ 18 حيوانًا، وبحث وفلاتر بالنوع والعمر والحجم ولون الفرو، ونافذة تفاصيل بتملأ نموذج التبنّي، ووضع غامق ودعم للعربي.',
      },
    ],
    live: 'https://rahmamohammed-rgb.github.io/Depi-Projects-React-Team-2-/mini-project/',
    repo: 'https://github.com/rahmamohammed-rgb/Depi-Projects-React-Team-2-/tree/main/mini-project',
    ratio: '2 / 1',
    shots: [
      { src: asset('/images/pw-home.webp'), w: 1200, h: 600, caption: { en: 'Home page of Pawsy', ar: 'الصفحة الرئيسية لـ Pawsy' } },
      { src: asset('/images/pw-home-ar.webp'), w: 1200, h: 600, caption: { en: 'Home page · Arabic, dark mode', ar: 'الصفحة الرئيسية · عربي، الوضع الغامق' } },
      { src: asset('/images/pw-pets.webp'), w: 1200, h: 600, caption: { en: 'Pet directory with search and filters', ar: 'دليل الحيوانات مع البحث والفلاتر' } },
      { src: asset('/images/pw-pets-dark.webp'), w: 1200, h: 600, caption: { en: 'Pet directory · dark mode', ar: 'دليل الحيوانات · الوضع الغامق' } },
      { src: asset('/images/pw-adopt.webp'), w: 1200, h: 600, caption: { en: 'Adoption form (demo only)', ar: 'نموذج التبني (تجريبي فقط)' } },
    ],
  },
  {
    key: 'portfolio', pa: '#A99BFF',
    name: { en: 'Personal Portfolio Website', ar: 'موقع البورتفوليو الشخصي' },
    type: { en: 'This website · React', ar: 'هذا الموقع · React' },
    tags: { en: 'React · Vite · CSS · English & Arabic (RTL) · Light & dark theme', ar: 'React · Vite · CSS · عربي وإنجليزي (RTL) · ثيم فاتح وغامق' },
    blocks: [
      {
        en: 'Templates make every developer\'s site look the same, and heavy page builders load slowly on a phone, which is where most clients first look. I wanted one site that shows my work, my skills and my CV clearly, in the language my visitor prefers.',
        ar: 'القوالب بتخلي موقع كل مطور شبه التاني، وبناة الصفحات التقيلة بتحمّل ببطء على الموبايل، وده المكان اللي أغلب العملاء بيبصوا منه أول مرة. كنت عايزة موقع واحد يعرض شغلي ومهاراتي وسيرتي الذاتية بوضوح، وباللغة اللي الزائر بيفضلها.',
      },
      {
        en: 'A React and Vite single-page site built from hand-written components, with all text, projects and links kept in one data file. It has English and Arabic with full RTL, a saved light and dark theme, an animated starfield background with a switch to turn animations off (and reduced-motion support), a scroll progress bar with a navigation that follows the section you are in, animated counters, screenshot sliders with keyboard arrows for each project, a services section, a resume preview with a PDF download, and a mobile-first responsive layout.',
        ar: 'موقع React وVite من صفحة واحدة ببناء مكونات مكتوبة بإيدي، وكل النصوص والمشاريع والروابط في ملف بيانات واحد. فيه عربي وإنجليزي مع RTL كامل، وثيم فاتح وغامق محفوظ، وخلفية نجوم متحركة مع زر لإيقاف الحركة (ودعم تقليل الحركة)، وشريط تقدّم للسكرول وتنقل بيتابع القسم اللي الزائر فيه، وعدّادات متحركة، وسلايدرز للقطات كل مشروع بأسهم الكيبورد، وقسم خدمات، ومعاينة للسيرة الذاتية مع تحميل PDF، وتخطيط متجاوب يبدأ من الموبايل.',
      },
      {
        en: 'A distinctive site that loads fast on mobile, is comfortable to read in any lighting, switches between English and Arabic in one click, and is easy for me to update (a new project is one entry in the data file). It currently showcases five projects.',
        ar: 'موقع مميز بيحمّل بسرعة على الموبايل، ومريح للقراءة في أي إضاءة، وبيتبدّل بين الإنجليزي والعربي بضغطة، وسهل عليّا أحدّثه (المشروع الجديد بيبقى مدخل واحد في ملف البيانات). وبيعرض حاليًا خمسة مشاريع.',
      },
    ],
    repo: 'https://github.com/rahmamohammed-rgb/My_protofilo_Rahma_mohamed',
    cta: { href: '#contact', key: 'hire' },
    shots: [{ src: asset('/images/portfolio.webp'), w: 1200, h: 588, caption: { en: 'Home page of this portfolio', ar: 'الصفحة الرئيسية لهذا البورتفوليو' } }],
  },
]

export const value = [
  {
    t: { en: 'A site that earns trust on the first visit.', ar: 'موقع يكسب الثقة من أول زيارة.' },
    d: { en: 'It loads fast and looks right on every phone and browser, so visitors stay and contact you instead of leaving.', ar: 'بيحمّل بسرعة وبيظهر صح على كل موبايل ومتصفح، فالزائر بيفضل ويتواصل معاك بدل ما يمشي.' },
  },
  {
    t: { en: 'Work built to last.', ar: 'شغل مبني يستمر.' },
    d: { en: 'I plan the structure first, so your site is easy to extend and you never pay twice to fix a rushed build.', ar: 'بخطط للهيكل الأول، فموقعك سهل التوسعة ومش هتدفع مرتين عشان تصلّح شغل متسرع.' },
  },
  {
    t: { en: 'More than a pretty page.', ar: 'أكتر من صفحة حلوة.' },
    d: { en: 'I understand APIs, data and AI, so I can connect your site to real features like forms, dashboards and smart tools.', ar: 'بفهم الـ APIs والبيانات والذكاء الاصطناعي، فأقدر أربط موقعك بمزايا حقيقية زي النماذج ولوحات المعلومات والأدوات الذكية.' },
  },
  {
    t: { en: 'No guessing where the project stands.', ar: 'مفيش تخمين عن موقف المشروع.' },
    d: { en: 'You get regular updates, clear timelines and clean code that belongs to you.', ar: 'بتوصلك تحديثات منتظمة ومواعيد واضحة وكود نظيف ملكك.' },
  },
]

export const skills = [
  { title: { en: 'Markup & styling', ar: 'الهيكلة والتنسيق' }, items: ['HTML5', { en: 'Semantic markup', ar: 'HTML دلالي' }, 'CSS3', 'Flexbox', 'CSS Grid', 'Media queries', { en: 'Mobile-first design', ar: 'تصميم Mobile-first' }, { en: 'UI/UX implementation', ar: 'تنفيذ تصاميم UI/UX' }] },
  { title: { en: 'JavaScript & React', ar: 'JavaScript وReact' }, items: ['JavaScript (ES6+)', { en: 'DOM manipulation', ar: 'التعامل مع الـ DOM' }, 'React', { en: 'Components & props', ar: 'Components وProps' }, { en: 'Hooks & state', ar: 'Hooks وState' }, { en: 'Fetch & REST APIs', ar: 'Fetch وREST APIs' }] },
  { title: { en: 'Also comfortable with', ar: 'أتعامل معها كمان' }, items: ['Python', 'SQL', 'FastAPI', 'Pandas', 'Power BI', { en: 'Machine learning basics', ar: 'أساسيات تعلم الآلة' }] },
  { title: { en: 'Workflow', ar: 'أسلوب العمل التقني' }, items: ['Git', 'GitHub', 'GitHub Pages', 'Chrome DevTools', { en: 'Cross-browser testing', ar: 'اختبار على عدة متصفحات' }, { en: 'Accessible markup', ar: 'كود متاح للجميع' }] },
  { title: { en: 'How I work', ar: 'طريقتي في الشغل' }, items: [{ en: 'Clear communication', ar: 'تواصل واضح' }, { en: 'Deadline discipline', ar: 'الالتزام بالمواعيد' }, { en: 'Attention to detail', ar: 'الاهتمام بالتفاصيل' }, { en: 'Problem solving', ar: 'حل المشكلات' }, { en: 'Open to feedback', ar: 'تقبّل الملاحظات' }] },
]

export const services = [
  { title: { en: 'Responsive websites', ar: 'مواقع متجاوبة' }, text: { en: 'Business, landing and portfolio pages built mobile-first, so the layout holds up from a 375px phone to a wide desktop screen.', ar: 'صفحات أعمال وLanding وبورتفوليو مبنية بأسلوب Mobile-first، فالتصميم يثبت من موبايل 375 بكسل لحد شاشة ديسكتوب عريضة.' } },
  { title: { en: 'Design to code', ar: 'من التصميم إلى كود' }, text: { en: 'Your Figma file, PSD or reference site turned into pixel-accurate HTML and CSS, with real semantic markup instead of stacked divs.', ar: 'ملف Figma أو PSD أو موقع مرجعي بتحوّله لـ HTML وCSS مطابق للبكسل، بهيكلة دلالية حقيقية بدل divs مكدّسة.' } },
  { title: { en: 'JavaScript interactions', ar: 'تفاعلات JavaScript' }, text: { en: 'Menus, sliders, tabs, form validation, scroll effects and theme toggles added on top of your existing design, in clean JavaScript that keeps the look you chose.', ar: 'قوائم وسلايدرز وتابات والتحقق من النماذج وتأثيرات السكرول وتبديل الثيم، مضافة فوق تصميمك الحالي بكود JavaScript نظيف يحافظ على شكلك.' } },
  { title: { en: 'React interfaces', ar: 'واجهات React' }, text: { en: 'Reusable components, props and state wired up properly: forms, filters, tabs, galleries and dynamic sections that stay maintainable.', ar: 'مكونات قابلة لإعادة الاستخدام وprops وstate مربوطة صح: نماذج وفلاتر وتابات ومعارض وأقسام ديناميكية سهلة الصيانة.' } },
  { title: { en: 'API integration', ar: 'ربط الـ APIs' }, text: { en: 'Your page connected to REST APIs and back-end services with fetch, so it shows live data instead of hard-coded content.', ar: 'صفحتك متوصلة بـ REST APIs وخدمات الـ back-end عن طريق fetch، فتعرض بيانات حية بدل محتوى ثابت.' } },
  { title: { en: 'AI-powered features', ar: 'مزايا بالذكاء الاصطناعي' }, text: { en: 'Generative AI added to a website, such as a smart assistant or content helper, with an interface your visitors can actually use.', ar: 'ذكاء اصطناعي توليدي مضاف للموقع، زي مساعد ذكي أو أداة كتابة محتوى، بواجهة يقدر زوارك يستخدموها فعلًا.' } },
  { title: { en: 'Data dashboards', ar: 'لوحات بيانات' }, text: { en: 'Numbers cleaned with Python and Pandas, then shown as clear charts and reports so decisions are easier to make.', ar: 'أرقام منظّفة بـ Python وPandas ومعروضة في رسوم وتقارير واضحة، عشان القرارات تبقى أسهل.' } },
  { title: { en: 'Responsive fixes', ar: 'إصلاح التجاوب' }, text: { en: 'If your site isn\'t responsive yet, I fix it in the code: broken mobile layouts, overlapping sections, oversized images or a page that looks wrong in one browser.', ar: 'لو موقعك مش متجاوب لسه، بصلّحه في الكود: تخطيطات موبايل بايظة، أقسام متداخلة، صور كبيرة زيادة، أو صفحة بتظهر غلط في متصفح معين.' } },
  { title: { en: 'Deployment', ar: 'النشر' }, text: { en: 'Your site version-controlled on GitHub and published live, so updates are one commit away rather than a manual file upload.', ar: 'موقعك على GitHub بإدارة إصدارات ومنشور أونلاين، فالتحديث بيبقى commit واحد بدل رفع ملفات يدوي.' } },
]

export const experience = [
  {
    role: { en: 'Front-End Development Trainee (React)', ar: 'متدربة تطوير واجهات أمامية (React)' },
    org: { en: 'Digital Egypt Pioneers Initiative (DEPI)', ar: 'مبادرة رواد مصر الرقمية (DEPI)' },
    period: { en: 'Jul 2026 – Dec 2026', ar: 'يوليو 2026 – ديسمبر 2026' },
    bullets: [
      { en: 'Hands-on training in building responsive, accessible interfaces with HTML, CSS, JavaScript and React.', ar: 'تدريب عملي على بناء واجهات متجاوبة ومتاحة للجميع باستخدام HTML وCSS وJavaScript وReact.' },
      { en: 'I turn each concept into a real project, like the websites in my Work section.', ar: 'بحوّل كل مفهوم أتعلمه لمشروع حقيقي، زي المواقع في قسم أعمالي.' },
    ],
  },
  {
    role: { en: 'Front-End Development Trainee (React)', ar: 'متدربة تطوير واجهات أمامية (React)' },
    org: { en: 'Information Technology Institute (ITI)', ar: 'معهد تكنولوجيا المعلومات (ITI)' },
    period: { en: '2026', ar: '2026' },
    bullets: [
      { en: 'Completed a React front-end training program and finished it with a graduation project.', ar: 'أنهيت برنامج تدريب React للواجهات الأمامية وختمته بمشروع تخرج.' },
    ],
  },
]

// Client reviews. A section appears only when this list has items.
export const reviews = [
  {
    quote: { en: 'Beautiful projects and respectable work.', ar: 'مشاريع جميلة وشغل محترم.' },
    author: { en: 'Instructor, ITI React training', ar: 'مدرّس تدريب React في ITI' },
    role: { en: 'Feedback on the graduation projects (translated from Arabic)', ar: 'تعليق على مشاريع التخرج' },
  },
]
