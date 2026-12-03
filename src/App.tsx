import { useEffect, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  useMotionValue,
  type Variants
} from 'framer-motion';
import {
  Code2, Terminal, Database, Globe, Cpu, Wrench, Layers, ExternalLink, Mail, Phone,
  MapPin, X, CheckCircle2, Clock, Briefcase, GraduationCap, Award, ArrowRight,
  Copy, Check, Send, MessageSquare, Sparkles, Server, Smartphone, Layout, ShoppingCart,
  Calendar, BarChart3, Utensils, ShieldCheck, FolderGit2, ImagePlus, Plus, Trash2, Save,
  Download, Upload, LogOut, Lock, User, Settings, Eye, EyeOff, Sun, Moon, LayoutDashboard,
  Rocket, Star, Loader2, ChevronRight
} from 'lucide-react';

/* Brand icons (removed from lucide-react v1+) as inline SVGs */
const Github = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
  </svg>
);
const Linkedin = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
  </svg>
);

/* Types */
type IconKey = 'layout' | 'server' | 'code' | 'database' | 'globe' | 'wrench' | 'cpu' | 'shopping' | 'calendar' | 'chart' | 'utensils' | 'smartphone' | 'shield' | 'folder' | 'rocket' | 'star';
interface Profile { name: string; monogram: string; title: string; shortRole: string; tagline: string; photo: string; intro: string; location: string; email: string; phone: string; linkedin: string; github: string; availabilityWeekdays: string; availabilityWeekends: string; availabilityStatus: string; }
interface AboutData { bio: string; objective: string; education: { degree: string; organization: string; period: string; location: string }; }
interface SkillCategory { id: string; title: string; icon: IconKey; accent: 'indigo' | 'violet' | 'emerald' | 'amber'; skills: string[]; }
interface Project { id: string; title: string; subtitle: string; status: string; statusType: 'completed' | 'in-progress' | 'exposure' | 'planned'; categories: string[]; previewType: string; image: string; summary: string; implementedFeatures: string[]; plannedFeatures: string[]; techStack: string[]; githubUrl: string; liveUrl: string; liveLabel: string; }
interface Service { id: string; title: string; description: string; tags: string[]; icon: IconKey; }
interface ExperienceItem { id: string; type: 'work' | 'education'; role: string; organization: string; location: string; period: string; highlights: string[]; }
interface Certification { id: string; title: string; issuer: string; focus: string; }
interface PortfolioData { profile: Profile; about: AboutData; skills: SkillCategory[]; projects: Project[]; services: Service[]; experience: ExperienceItem[]; certifications: Certification[]; account: { adminEmail: string; adminPassword: string }; web3formsKey: string; }

/* Default data */
const DEFAULT_DATA: PortfolioData = {
  profile: {
    name: 'Amuthan R N', monogram: 'ARN', title: 'Full-Stack Developer | Freelance Web Developer',
    shortRole: 'Full-Stack Developer | Freelance Web Developer',
    tagline: 'Building practical, scalable web applications & digital solutions.', photo: '',
    intro: 'B.Tech graduate in Artificial Intelligence & Data Science building practical, scalable web applications, enterprise ERP workflows, and custom digital solutions. Available on evenings and weekends to help businesses, restaurants, startups, and individuals launch reliable websites and web apps.',
    location: 'Bengaluru, Karnataka, India', email: 'amuthanrn.dev@gmail.com', phone: '+91 6379245886',
    linkedin: 'https://linkedin.com/in/amuthanrn', github: 'https://github.com/Amuthan1401',
    availabilityWeekdays: 'Mon – Fri: Evenings (After Office Hours)', availabilityWeekends: 'Sat – Sun: Full Day Availability',
    availabilityStatus: 'Available Evenings & Weekends'
  },
  about: {
    bio: "Hello! I’m Amuthan R N, a Software Developer based in Bengaluru, India, with a B.Tech in Artificial Intelligence and Data Science from Sethu Institute of Technology (CGPA: 7.8). Currently I work as a Software Engineer – Trainee at INZAxis Tech Services, building and maintaining enterprise ERP web applications, writing SQL across PostgreSQL and MySQL, and developing features with Java, PHP, CodeIgniter, React.js, and Node.js.",
    objective: 'To deliver clean, responsive, and reliable web solutions for businesses, restaurants, startups, and individuals—whether a fast WordPress website or a custom-coded full-stack web application.',
    education: { degree: 'B.Tech in Artificial Intelligence and Data Science', organization: 'Sethu Institute of Technology', period: '2022 – 2025', location: 'Virudhunagar, Tamil Nadu, India' }
  },
  skills: [
    { id: 'frontend', title: 'Frontend Development', icon: 'layout', accent: 'indigo', skills: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design'] },
    { id: 'backend', title: 'Backend Development', icon: 'server', accent: 'violet', skills: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'Hibernate', 'PHP', 'CodeIgniter', 'RESTful APIs'] },
    { id: 'languages', title: 'Programming Languages', icon: 'code', accent: 'emerald', skills: ['Java', 'JavaScript', 'PHP', 'Python', 'SQL', 'XML'] },
    { id: 'databases', title: 'Databases & Storage', icon: 'database', accent: 'amber', skills: ['PostgreSQL', 'MySQL', 'Firebase Realtime DB', 'SQL Query Optimization', 'Sequelize ORM'] },
    { id: 'cms', title: 'CMS & Web Solutions', icon: 'globe', accent: 'indigo', skills: ['WordPress', 'WordPress Theme Customization', 'WordPress Site Development', 'Website Content Management'] },
    { id: 'tools', title: 'Tools & Dev Environments', icon: 'wrench', accent: 'violet', skills: ['Git', 'GitHub', 'GitLab', 'VS Code', 'Postman', 'Vite', 'npm', 'XAMPP', 'Android Studio'] },
    { id: 'ai', title: 'AI & Modern Workflows', icon: 'cpu', accent: 'emerald', skills: ['DeepSeek API', 'Ollama (Local LLMs)', 'Google Gemini', 'ChatGPT', 'Prompt Engineering', 'AI-Assisted Coding'] }
  ],
  projects: [
    { id: 'hall-of-flavour', title: "Amuthan's Hall of Flavour", subtitle: 'Modern Restaurant & Interactive Food Ordering Web Application', status: 'Completed & Live', statusType: 'completed', categories: ['Frontend', 'Full Stack'], previewType: 'restaurant', image: '', summary: 'A responsive, modern restaurant website designed to showcase culinary offerings with intuitive category filtering, appetizing food cards, and real-time cart management.', implementedFeatures: ['Modern restaurant landing page with responsive grid & navigation', 'Categorized food menu with detailed dish cards, pricing, and descriptions', 'Interactive Add-to-Cart functionality with quantity controls & live cart summary', 'Git-based version control and deployed on free cloud hosting for live demonstration'], plannedFeatures: [], techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Git', 'Cloud Hosting'], githubUrl: 'https://github.com/Amuthan1401', liveUrl: 'https://github.com/Amuthan1401', liveLabel: 'Live Demo' },
    { id: 'ilearn-ai-validator', title: 'iLearn AI Question Validator', subtitle: 'Enterprise-Scale AI Quality Assurance System for 52,000+ Questions', status: 'In Development', statusType: 'in-progress', categories: ['AI Projects', 'Full Stack'], previewType: 'ai-validator', image: '', summary: 'An AI-powered question validation platform engineered to audit a massive educational question bank (52,000+ records) for technical accuracy, answer correctness, and curriculum alignment.', implementedFeatures: ['Responsive administrative dashboard built with React.js, Vite, and Tailwind CSS', 'RESTful backend APIs with Node.js, Express.js, and PostgreSQL / Sequelize schema', 'Dual AI validation pipelines integrating DeepSeek API and locally hosted LLMs via Ollama', 'Validation reports tracking question status, failed records, and review workflows'], plannedFeatures: ['Redis & BullMQ distributed job queues for high-throughput batch processing', 'Automated multi-pass re-screening and analytics export'], techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Sequelize', 'DeepSeek API', 'Ollama'], githubUrl: 'https://github.com/Amuthan1401', liveUrl: '', liveLabel: '' },
    { id: 'getinsights-auto', title: 'GetInsights Automobile News App', subtitle: 'Native Android Automotive News & Variant Comparison Platform', status: 'Completed & Live', statusType: 'completed', categories: ['Frontend'], previewType: 'mobile-auto', image: '', summary: 'An Android application built to eliminate fragmented, ad-heavy automotive browsing by delivering admin-verified car news and side-by-side variant comparisons.', implementedFeatures: ['Native Android UI crafted in Java and XML using Android Studio', 'Firebase Authentication for secure role-based user and admin access', 'Firebase Realtime Database for instant content sync across connected devices', 'Structured variant-based car specification comparisons'], plannedFeatures: [], techStack: ['Java', 'XML', 'Android Studio', 'Firebase Auth', 'Firebase Realtime DB', 'Gradle'], githubUrl: 'https://github.com/Amuthan1401', liveUrl: '', liveLabel: '' },
    { id: 'optraa-erp', title: 'OPTRAA 4.0 Education ERP', subtitle: 'Enterprise Education ERP — Admissions, Curriculum, Timetabling & Multi-Role QA', status: 'Professional Exposure', statusType: 'exposure', categories: ['Full Stack'], previewType: 'erp-system', image: '', summary: 'Hands-on professional exposure contributing to the development, maintenance, and enhancement of the OPTRAA 4.0 Education ERP platform used by educational institutions.', implementedFeatures: ['Admissions, curriculum setup, timetabling, and multi-role QA workflows', 'Backend & frontend work across Java, PHP, CodeIgniter, React.js, and Node.js', 'Database operations and relational data management with PostgreSQL and MySQL', 'Collaborative Git & GitLab workflows for debugging, testing, and issue resolution'], plannedFeatures: [], techStack: ['Java', 'PHP', 'CodeIgniter', 'React.js', 'Node.js', 'PostgreSQL', 'MySQL', 'GitLab'], githubUrl: '', liveUrl: '', liveLabel: '' },
    { id: 'planned-portfolio-roadmap', title: 'Planned Freelance Portfolio Suite (5 Builds)', subtitle: 'E-Commerce, Salon Booking, Local Business, Admin Dashboard & WordPress', status: 'Planned', statusType: 'planned', categories: ['Full Stack', 'Frontend', 'WordPress', 'Planned'], previewType: 'roadmap', image: '', summary: 'A structured roadmap of five commercial-grade builds currently queued to demonstrate end-to-end delivery across custom full-stack applications and WordPress CMS.', implementedFeatures: ['Architecture & UI wireframing initiated alongside active evening & weekend freelance availability'], plannedFeatures: ['E-Commerce Storefront: Product listing, shopping cart, auth, checkout, payment gateway & order management', 'Salon & Appointment Booking Website: Service catalog, time-slot scheduling & customer management', 'Local Business Website: Clean brand presence with enquiry forms & direct WhatsApp integration', 'Full-Stack Admin & Analytics Dashboard: Role authentication, CRUD operations, database integration & charts', 'Corporate WordPress Website: Custom theme setup, SEO structure & easy client content management'], techStack: ['React.js', 'Node.js', 'Java / Spring Boot', 'WordPress', 'PostgreSQL', 'Tailwind CSS'], githubUrl: 'https://github.com/Amuthan1401', liveUrl: '', liveLabel: '' }
  ],
  services: [
    { id: 'custom-webapps', title: 'Custom Web Apps & Admin Dashboards', description: 'Database-driven full-stack applications with role-based authentication, CRUD operations, reporting tables, and clean UI.', tags: ['React + Node/Java/PHP', 'PostgreSQL / MySQL', 'Role Auth'], icon: 'layout' },
    { id: 'business-websites', title: 'Business & Corporate Websites', description: 'Clean, fast-loading, mobile-responsive websites tailored for startups, retail shops, and local enterprises to build credibility and capture leads.', tags: ['Custom Code / WordPress', 'SEO Ready', 'WhatsApp Integration'], icon: 'globe' },
    { id: 'restaurant-websites', title: 'Restaurant & Cafe Websites', description: 'Appetizing digital storefronts featuring categorized menus, dish highlights, cart/order flows, and table or direct WhatsApp ordering.', tags: ['Digital Menu', 'Interactive Cart', 'Mobile-First'], icon: 'utensils' },
    { id: 'wordpress', title: 'WordPress Website Development', description: 'Professional WordPress setup, theme customization, and structured content management so you can easily update pages without touching code.', tags: ['Theme Customization', 'CMS Setup', 'Easy Handover'], icon: 'globe' },
    { id: 'ecommerce', title: 'E-Commerce Websites', description: 'Online storefronts with product catalogs, filtering, shopping cart management, secure authentication, and order workflows.', tags: ['Product Catalog', 'Cart & Checkout', 'Order Management'], icon: 'shopping' },
    { id: 'booking', title: 'Booking & Appointment Platforms', description: 'Streamlined service catalogs and appointment scheduling systems for salons, clinics, consultants, and local service providers.', tags: ['Slot Scheduling', 'Client Records', 'Notifications'], icon: 'calendar' },
    { id: 'api-maintenance', title: 'API Integration, Redesign & Maintenance', description: 'Modernizing outdated websites, fixing frontend/backend bugs, connecting third-party REST APIs, and ongoing technical support.', tags: ['REST APIs', 'Bug Fixing', 'UI Modernization'], icon: 'wrench' }
  ],
  experience: [
    { id: 'inzaxis', type: 'work', role: 'Software Engineer – Trainee (Software Developer)', organization: 'INZAxis Tech Services', location: 'Bengaluru, Karnataka, India', period: 'October 2026 – Present', highlights: ['Contributing to the development, maintenance, and enhancement of enterprise ERP web applications (OPTRAA 4.0 Education ERP: admissions, curriculum setup, timetabling, multi-role QA).', 'Working across backend and frontend stacks using Java, PHP, CodeIgniter, React.js, JavaScript, and Node.js.', 'Executing database operations, SQL queries, and relational data management with PostgreSQL and MySQL.', 'Collaborating in Git and GitLab workflows for version control, debugging, testing, and issue resolution.'] }
  ],
  certifications: [
    { id: 'qspiders', title: 'Full Stack Development in Java', issuer: 'QSpiders – Chennai', focus: 'Core Java, OOP, SQL, Spring Boot, Hibernate, REST APIs & Web Technologies' },
    { id: 'greatlearning', title: 'Java Programming', issuer: 'Great Learning', focus: 'Java Fundamentals, Problem Solving & Object-Oriented Design' }
  ],
  account: { adminEmail: 'amuthanrn.dev@gmail.com', adminPassword: 'Amuthan@2026' },
  web3formsKey: ''
};

/* Persistence */
const STORAGE_KEY = 'portfolio-cms-data-v1';
const AUTH_KEY = 'portfolio-cms-auth-v1';
const THEME_KEY = 'portfolio-theme';
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));
function loadData(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return clone(DEFAULT_DATA);
    const saved = JSON.parse(raw);
    const merged: PortfolioData = { ...clone(DEFAULT_DATA), ...saved, profile: { ...DEFAULT_DATA.profile, ...(saved.profile || {}) }, about: { ...DEFAULT_DATA.about, ...(saved.about || {}), education: { ...DEFAULT_DATA.about.education, ...(saved.about?.education || {}) } }, account: { ...DEFAULT_DATA.account, ...(saved.account || {}) } };
    // normalize legacy capital-A email to lowercase
    if (merged.profile.email === 'Amuthanrn.dev@gmail.com') merged.profile.email = 'amuthanrn.dev@gmail.com';
    if (merged.account.adminEmail === 'Amuthanrn.dev@gmail.com') merged.account.adminEmail = 'amuthanrn.dev@gmail.com';
    return merged;
  } catch { return clone(DEFAULT_DATA); }
}

/* Icon registry + style maps */
const ICON_MAP: Record<IconKey, any> = { layout: Layout, server: Server, code: Code2, database: Database, globe: Globe, wrench: Wrench, cpu: Cpu, shopping: ShoppingCart, calendar: Calendar, chart: BarChart3, utensils: Utensils, smartphone: Smartphone, shield: ShieldCheck, folder: FolderGit2, rocket: Rocket, star: Star };
const ICON_OPTIONS: { key: IconKey; label: string }[] = [
  { key: 'layout', label: 'Layout' }, { key: 'server', label: 'Server' }, { key: 'code', label: 'Code' }, { key: 'database', label: 'Database' }, { key: 'globe', label: 'Globe' }, { key: 'wrench', label: 'Wrench' }, { key: 'cpu', label: 'CPU / AI' }, { key: 'shopping', label: 'Shopping' }, { key: 'calendar', label: 'Calendar' }, { key: 'chart', label: 'Chart' }, { key: 'utensils', label: 'Utensils' }, { key: 'smartphone', label: 'Mobile' }, { key: 'shield', label: 'Shield' }, { key: 'folder', label: 'Folder' }, { key: 'rocket', label: 'Rocket' }, { key: 'star', label: 'Star' }
];
const ACCENT_CLASSES: Record<string, { chip: string; icon: string; ring: string; glow: string }> = {
  indigo: { chip: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30', icon: 'bg-indigo-100 text-indigo-600 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30', ring: 'hover:border-indigo-300 dark:hover:border-indigo-500/50', glow: 'group-hover:shadow-indigo-200/60 dark:group-hover:shadow-indigo-500/20' },
  violet: { chip: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30', icon: 'bg-violet-100 text-violet-600 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30', ring: 'hover:border-violet-300 dark:hover:border-violet-500/50', glow: 'group-hover:shadow-violet-200/60 dark:group-hover:shadow-violet-500/20' },
  emerald: { chip: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30', icon: 'bg-emerald-100 text-emerald-600 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30', ring: 'hover:border-emerald-300 dark:hover:border-emerald-500/50', glow: 'group-hover:shadow-emerald-200/60 dark:group-hover:shadow-emerald-500/20' },
  amber: { chip: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30', icon: 'bg-amber-100 text-amber-600 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30', ring: 'hover:border-amber-300 dark:hover:border-amber-500/50', glow: 'group-hover:shadow-amber-200/60 dark:group-hover:shadow-amber-500/20' }
};
const STATUS_STYLES: Record<string, string> = {
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  'in-progress': 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
  exposure: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  planned: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30'
};
const uid = () => Math.random().toString(36).slice(2, 9);
const EASE = [0.76, 0, 0.24, 1] as const;

/* Animated primitives */
function Preloader({ brand }: { brand: string }) {
  return (
    <motion.div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 via-violet-600 to-emerald-500 text-white" initial={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.65, ease: EASE }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="flex items-center gap-3 text-2xl font-extrabold font-mono">
        <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><Terminal className="w-5 h-5" /></span>{brand}
      </motion.div>
      <motion.div className="mt-4 h-1 w-40 rounded-full bg-white/30 overflow-hidden" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, ease: EASE }}><div className="h-full w-full bg-white origin-left" /></motion.div>
    </motion.div>
  );
}
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500" />;
}
function SectionHeading({ index, label, title, subtitle }: { index: string; label: string; title: string; subtitle?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className="max-w-2xl mb-12" initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, ease: 'easeOut' }}>
      <span className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">{index} // {label}</span>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2 text-slate-900 dark:text-slate-100">{title}</h2>
      {subtitle && <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed">{subtitle}</p>}
    </motion.div>
  );
}
function Avatar({ name, photo, size = 'w-32 h-32' }: { name: string; photo: string; size?: string }) {
  const initials = name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  if (photo) return <img src={photo} alt={name} className={`${size} rounded-3xl object-cover ring-4 ring-white dark:ring-slate-800 shadow-xl bg-slate-100`} />;
  return <div className={`${size} rounded-3xl flex items-center justify-center text-4xl font-extrabold text-white shadow-xl ring-4 ring-white dark:ring-slate-800 bg-gradient-to-br from-indigo-500 via-violet-500 to-emerald-500`}>{initials || 'ARN'}</div>;
}
function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0); const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 200, damping: 20 });
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const reset = () => { rx.set(0); ry.set(0); };
  return (
    <motion.div onMouseMove={onMove} onMouseLeave={reset} style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }} className={`group relative ${className}`}>
      {children}
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'radial-gradient(220px circle at 50% 0%, rgba(99,102,241,0.12), transparent 70%)' }} />
    </motion.div>
  );
}
function ProjectPreview({ project }: { project: Project }) {
  if (project.image) return <div className="h-44 w-full border-b border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-100 dark:bg-slate-800"><img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.07]" /></div>;
  const baseBg = 'bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-800 dark:to-slate-900 border-slate-200 dark:border-slate-700';
  if (project.previewType === 'restaurant') return (
    <div className={`h-44 w-full border-b ${baseBg} p-4 flex flex-col justify-between relative overflow-hidden`}>
      <div className="flex items-center justify-between text-xs"><span className="font-mono font-semibold text-amber-600 flex items-center gap-1.5"><Utensils className="w-3.5 h-3.5" /> HALL OF FLAVOUR</span><span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 font-mono text-[11px] dark:bg-emerald-500/15 dark:text-emerald-300">Cart (3) • ₹840</span></div>
      <div className="grid grid-cols-3 gap-2.5 my-auto pt-2">{['Starters', 'Main Course', 'Desserts'].map((cat, idx) => <div key={cat} className="rounded-lg p-2.5 border bg-white border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-700"><div className={`h-2 w-10 rounded mb-1.5 ${idx === 0 ? 'bg-amber-500' : 'bg-emerald-500/70'}`} /><div className="text-[11px] font-medium truncate text-slate-700 dark:text-slate-300">{cat}</div><div className="text-[10px] mt-1 text-slate-400">+ Add Item</div></div>)}</div>
    </div>
  );
  if (project.previewType === 'roadmap') return (
    <div className={`h-44 w-full border-b ${baseBg} p-4 flex flex-col justify-between relative overflow-hidden`}>
      <div className="flex items-center justify-between text-xs font-mono"><span className="text-violet-600 dark:text-violet-400 flex items-center gap-1.5"><FolderGit2 className="w-3.5 h-3.5" /> FREELANCE_SUITE.roadmap</span><span className="text-[11px] px-2 py-0.5 rounded bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">5 Builds Queued</span></div>
      <div className="grid grid-cols-2 gap-2 my-auto pt-2 text-[11px]">{[{ label: 'E-Commerce Store', icon: ShoppingCart }, { label: 'Salon Booking', icon: Calendar }, { label: 'WordPress Corporate', icon: Globe }, { label: 'Admin Analytics', icon: BarChart3 }].map((item) => { const I = item.icon; return <div key={item.label} className="px-2.5 py-2 rounded border flex items-center gap-1.5 bg-white border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300"><I className="w-3.5 h-3.5 text-violet-500 shrink-0" /><span className="truncate">{item.label}</span></div>; })}</div>
    </div>
  );
  return (
    <div className={`h-44 w-full border-b ${baseBg} p-4 flex flex-col justify-between relative overflow-hidden`}>
      <div className="flex items-center justify-between text-xs font-mono"><span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5"><Code2 className="w-3.5 h-3.5" /> PROJECT_BUILD // PREVIEW</span><span className="text-[11px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">Production Ready</span></div>
      <div className="my-auto p-3 rounded-xl border font-mono text-xs bg-white border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300"><div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-1"><Terminal className="w-3.5 h-3.5" /><span>git status --clean</span></div><div className="text-slate-500 text-[11px]">Responsive architecture, modular components & clean deployment pipeline.</div></div>
    </div>
  );
}

/* Detect the secret /admin route via pathname or hash */
function detectAdminRoute(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return path === '/admin' || hash === 'admin';
}

export default function App() {
  const reduce = useReducedMotion();
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 650); return () => clearTimeout(t); }, []);

  const [data, setData] = useState<PortfolioData>(loadData);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => localStorage.getItem(AUTH_KEY) === 'true');
  const [adminRoute, setAdminRoute] = useState<boolean>(() => detectAdminRoute());
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSection, setActiveSection] = useState('top');
  const [scrolled, setScrolled] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toast, setToast] = useState<{ id: number; msg: string } | null>(null);
  const notify = (msg: string) => setToast({ id: Date.now(), msg });

  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [adminTab, setAdminTab] = useState<'profile' | 'projects' | 'skills' | 'services' | 'experience' | 'account'>('profile');

  const [contact, setContact] = useState({ name: '', phone: '', projectType: 'Business / Corporate Website', message: '' });
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [contactMsg, setContactMsg] = useState('');

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }, [data]);
  useEffect(() => { localStorage.setItem(AUTH_KEY, isAdmin ? 'true' : 'false'); }, [isAdmin]);
  useEffect(() => { const r = document.documentElement; if (darkMode) r.classList.add('dark'); else r.classList.remove('dark'); localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light'); }, [darkMode]);
  useEffect(() => { document.body.style.overflow = adminRoute || loginOpen || selectedProject ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [adminRoute, loginOpen, selectedProject]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2200); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const pos = window.scrollY + 120; let current = 'top';
      for (const l of ['top', 'about', 'skills', 'projects', 'services', 'experience', 'contact']) { const el = document.getElementById(l); if (el && el.offsetTop <= pos) current = l; }
      setActiveSection(current);
    };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* secret /admin route detection */
  useEffect(() => {
    const sync = () => setAdminRoute(detectAdminRoute());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => { window.removeEventListener('popstate', sync); window.removeEventListener('hashchange', sync); };
  }, []);

  const { profile, about } = data;
  const commit = (fn: (p: PortfolioData) => PortfolioData, msg = 'Saved') => { setData((p) => fn(p)); notify(msg); };
  const updateProfile = (patch: Partial<Profile>) => commit((p) => ({ ...p, profile: { ...p.profile, ...patch } }), 'Profile updated');

  const addProject = () => commit((p) => ({ ...p, projects: [{ id: uid(), title: 'New Project', subtitle: '', status: 'Planned', statusType: 'planned', categories: ['Full Stack'], previewType: 'default', image: '', summary: '', implementedFeatures: [], plannedFeatures: [], techStack: [], githubUrl: '', liveUrl: '', liveLabel: '' }, ...p.projects] }), 'Project added');
  const updateProject = (idx: number, patch: Partial<Project>) => commit((p) => ({ ...p, projects: p.projects.map((x, i) => (i === idx ? { ...x, ...patch } : x)) }), 'Project updated');
  const removeProject = (idx: number) => commit((p) => ({ ...p, projects: p.projects.filter((_, i) => i !== idx) }), 'Project deleted');
  const addSkillCategory = () => commit((p) => ({ ...p, skills: [...p.skills, { id: uid(), title: 'New Category', icon: 'code', accent: 'indigo', skills: [] }] }), 'Category added');
  const updateSkillCategory = (idx: number, patch: Partial<SkillCategory>) => commit((p) => ({ ...p, skills: p.skills.map((c, i) => (i === idx ? { ...c, ...patch } : c)) }), 'Category updated');
  const removeSkillCategory = (idx: number) => commit((p) => ({ ...p, skills: p.skills.filter((_, i) => i !== idx) }), 'Category deleted');
  const addService = () => commit((p) => ({ ...p, services: [...p.services, { id: uid(), title: 'New Service', description: '', tags: [], icon: 'globe' }] }), 'Service added');
  const updateService = (idx: number, patch: Partial<Service>) => commit((p) => ({ ...p, services: p.services.map((s, i) => (i === idx ? { ...s, ...patch } : s)) }), 'Service updated');
  const removeService = (idx: number) => commit((p) => ({ ...p, services: p.services.filter((_, i) => i !== idx) }), 'Service deleted');
  const addExperience = () => commit((p) => ({ ...p, experience: [...p.experience, { id: uid(), type: 'work', role: 'New Role', organization: '', location: '', period: '', highlights: [] }] }), 'Entry added');
  const updateExperience = (idx: number, patch: Partial<ExperienceItem>) => commit((p) => ({ ...p, experience: p.experience.map((e, i) => (i === idx ? { ...e, ...patch } : e)) }), 'Entry updated');
  const removeExperience = (idx: number) => commit((p) => ({ ...p, experience: p.experience.filter((_, i) => i !== idx) }), 'Entry deleted');
  const addCertification = () => commit((p) => ({ ...p, certifications: [...p.certifications, { id: uid(), title: 'New Certification', issuer: '', focus: '' }] }), 'Certification added');
  const updateCertification = (idx: number, patch: Partial<Certification>) => commit((p) => ({ ...p, certifications: p.certifications.map((c, i) => (i === idx ? { ...c, ...patch } : c)) }), 'Certification updated');
  const removeCertification = (idx: number) => commit((p) => ({ ...p, certifications: p.certifications.filter((_, i) => i !== idx) }), 'Certification deleted');

  const exportBackup = () => { const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'portfolio-backup.json'; a.click(); URL.revokeObjectURL(url); notify('Backup exported'); };
  const resetData = () => { if (confirm('Reset all portfolio content to default? This cannot be undone.')) commit(() => clone(DEFAULT_DATA), 'Reset to default'); };

  const scrollToSection = (e: MouseEvent, href: string) => { e.preventDefault(); setMobileMenuOpen(false); const t = document.querySelector(href); if (t) { setActiveSection(href.replace('#', '')); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); } };
  const handleCopyText = (text: string, fieldKey: string) => { navigator.clipboard?.writeText(text); setCopiedField(fieldKey); setTimeout(() => setCopiedField(null), 2000); notify('Copied to clipboard'); };
  const handleLogin = (e: FormEvent) => { e.preventDefault(); if (loginEmail.trim().toLowerCase() === data.account.adminEmail.trim().toLowerCase() && loginPassword === data.account.adminPassword) { setIsAdmin(true); setLoginOpen(false); setLoginError(''); setLoginEmail(''); setLoginPassword(''); setAdminTab('profile'); notify('Welcome back!'); } else setLoginError('Incorrect email or password.'); };
  const goHome = () => { window.history.pushState({}, '', '/'); setAdminRoute(false); setLoginOpen(false); setMobileMenuOpen(false); };
  const openPanel = () => { window.history.pushState({}, '', '/admin'); setAdminRoute(true); setLoginOpen(false); };
  const handleLogout = () => { setIsAdmin(false); goHome(); notify('Logged out'); };

  const showLogin = (adminRoute && !isAdmin) || loginOpen;
  const showDashboard = adminRoute && isAdmin;

  const phoneDigits = (profile.phone || '').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${phoneDigits}`;
  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!data.web3formsKey) { setContactStatus('error'); setContactMsg('Email delivery is not configured yet. Use the WhatsApp button below to reach Amuthan instantly.'); return; }
    setContactStatus('sending'); setContactMsg('');
    const subject = `New Portfolio Inquiry from ${contact.name} (${contact.projectType})`;
    try {
      const fd = new FormData();
      fd.append('access_key', data.web3formsKey);
      fd.append('subject', subject);
      fd.append('from_name', 'Amuthan Portfolio');
      fd.append('name', contact.name);
      fd.append('phone', contact.phone);
      fd.append('service', contact.projectType);
      fd.append('message', contact.message);
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
      const json = await res.json();
      if (json.success) { setContactStatus('sent'); setContactMsg(''); setContact({ name: '', phone: '', projectType: 'Business / Corporate Website', message: '' }); notify('Inquiry sent!'); return; }
      throw new Error('fail');
    } catch {
      setContactStatus('error'); setContactMsg('Something went wrong sending your inquiry. Please try again or use WhatsApp below.');
    }
  };

  const filterCategories = ['All', 'Full Stack', 'AI Projects', 'Frontend', 'WordPress', 'Planned'];
  const filteredProjects = activeFilter === 'All' ? data.projects : data.projects.filter((p) => p.categories.includes(activeFilter));
  const navLinks = [{ id: 'top', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'skills', label: 'Skills' }, { id: 'projects', label: 'Projects' }, { id: 'services', label: 'Services' }, { id: 'experience', label: 'Experience' }, { id: 'contact', label: 'Contact' }];

  const { scrollY } = useScroll();
  const orbY1 = useTransform(scrollY, [0, 600], [0, 120]);
  const orbY2 = useTransform(scrollY, [0, 600], [0, -90]);
  const fadeUp: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } };
  const timeline = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };

  const adminNavItems: { key: typeof adminTab; label: string; icon: any }[] = [
    { key: 'profile', label: 'Profile & Contact', icon: User }, { key: 'projects', label: 'Projects', icon: FolderGit2 },
    { key: 'skills', label: 'Skills', icon: Sparkles }, { key: 'services', label: 'Services', icon: Layers },
    { key: 'experience', label: 'Experience & Education', icon: Briefcase }, { key: 'account', label: 'Account & Backup', icon: Settings }
  ];

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-6 space-y-5">
        <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2"><ImagePlus className="w-5 h-5 text-indigo-500" /> Profile Photo</h3>
        <div className="flex items-center gap-5">
          <Avatar name={profile.name} photo={profile.photo} size="w-24 h-24" />
          <div className="space-y-2">
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer transition-colors"><Upload className="w-4 h-4" /> Upload Photo<input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => updateProfile({ photo: r.result as string }); r.readAsDataURL(f); }} /></label>
            {profile.photo && <button onClick={() => updateProfile({ photo: '' })} className="text-xs text-rose-600 hover:underline block">Remove photo</button>}
            <input type="text" placeholder="or paste image URL" value={profile.photo.startsWith('http') ? profile.photo : ''} onChange={(e) => updateProfile({ photo: e.target.value })} className="block w-72 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-indigo-500 text-slate-800 dark:text-slate-200" />
          </div>
        </div>
      </div>
      <div className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <AdminField label="Name"><input className={adminInput} value={profile.name} onChange={(e) => updateProfile({ name: e.target.value })} /></AdminField>
        <AdminField label="Monogram / Initials"><input className={adminInput} value={profile.monogram} onChange={(e) => updateProfile({ monogram: e.target.value })} /></AdminField>
        <AdminField label="Title"><input className={adminInput} value={profile.title} onChange={(e) => updateProfile({ title: e.target.value })} /></AdminField>
        <AdminField label="Short Role (hero)"><input className={adminInput} value={profile.shortRole} onChange={(e) => updateProfile({ shortRole: e.target.value })} /></AdminField>
        <div className="md:col-span-2"><AdminField label="Tagline"><input className={adminInput} value={profile.tagline} onChange={(e) => updateProfile({ tagline: e.target.value })} /></AdminField></div>
        <div className="md:col-span-2"><AdminField label="Short Intro (hero)"><textarea rows={3} className={adminInput} value={profile.intro} onChange={(e) => updateProfile({ intro: e.target.value })} /></AdminField></div>
        <AdminField label="Availability Badge Text"><input className={adminInput} value={profile.availabilityStatus} onChange={(e) => updateProfile({ availabilityStatus: e.target.value })} /></AdminField>
        <AdminField label="Location"><input className={adminInput} value={profile.location} onChange={(e) => updateProfile({ location: e.target.value })} /></AdminField>
      </div>
      <div className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <AdminField label="Email"><input className={adminInput} value={profile.email} onChange={(e) => updateProfile({ email: e.target.value })} /></AdminField>
        <AdminField label="Phone / WhatsApp"><input className={adminInput} value={profile.phone} onChange={(e) => updateProfile({ phone: e.target.value })} /></AdminField>
        <AdminField label="LinkedIn URL"><input className={adminInput} value={profile.linkedin} onChange={(e) => updateProfile({ linkedin: e.target.value })} /></AdminField>
        <AdminField label="GitHub URL"><input className={adminInput} value={profile.github} onChange={(e) => updateProfile({ github: e.target.value })} /></AdminField>
        <AdminField label="Weekday Availability"><input className={adminInput} value={profile.availabilityWeekdays} onChange={(e) => updateProfile({ availabilityWeekdays: e.target.value })} /></AdminField>
        <AdminField label="Weekend Availability"><input className={adminInput} value={profile.availabilityWeekends} onChange={(e) => updateProfile({ availabilityWeekends: e.target.value })} /></AdminField>
        <div className="md:col-span-2">
          <AdminField label="Web3Forms Access Key (for contact form email delivery)"><input className={adminInput} value={data.web3formsKey} onChange={(e) => commit((p) => ({ ...p, web3formsKey: e.target.value }), 'Web3Forms key updated')} placeholder="Get a free key at web3forms.com" /></AdminField>
          {!data.web3formsKey && (
            <div className="mt-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs">
              <strong>Setup needed:</strong> Paste your free Web3Forms access key above so the contact form can email inquiries directly to {profile.email}. Without it, visitors see a “Send via WhatsApp Instead” option. Get a key instantly at <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" className="underline font-semibold">web3forms.com</a>.
            </div>
          )}
        </div>
      </div>
      <div className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-6 space-y-4">
        <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">About & Education</h3>
        <AdminField label="Bio"><textarea rows={4} className={adminInput} value={about.bio} onChange={(e) => commit((p) => ({ ...p, about: { ...p.about, bio: e.target.value } }), 'Bio updated')} /></AdminField>
        <AdminField label="Career Objective"><textarea rows={2} className={adminInput} value={about.objective} onChange={(e) => commit((p) => ({ ...p, about: { ...p.about, objective: e.target.value } }), 'Objective updated')} /></AdminField>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AdminField label="Degree"><input className={adminInput} value={about.education.degree} onChange={(e) => commit((p) => ({ ...p, about: { ...p.about, education: { ...p.about.education, degree: e.target.value } } }), 'Updated')} /></AdminField>
          <AdminField label="Institution"><input className={adminInput} value={about.education.organization} onChange={(e) => commit((p) => ({ ...p, about: { ...p.about, education: { ...p.about.education, organization: e.target.value } } }), 'Updated')} /></AdminField>
          <AdminField label="Period / CGPA"><input className={adminInput} value={about.education.period} onChange={(e) => commit((p) => ({ ...p, about: { ...p.about, education: { ...p.about.education, period: e.target.value } } }), 'Updated')} /></AdminField>
          <AdminField label="Education Location"><input className={adminInput} value={about.education.location} onChange={(e) => commit((p) => ({ ...p, about: { ...p.about, education: { ...p.about.education, location: e.target.value } } }), 'Updated')} /></AdminField>
        </div>
      </div>
    </div>
  );

  const renderProjectsTab = () => (
    <div className="space-y-4">
      <div className="flex justify-end"><button onClick={addProject} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Add Project</button></div>
      {data.projects.map((project, idx) => (
        <div key={project.id} className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-xl overflow-hidden border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-slate-100 dark:bg-slate-800 shrink-0">{project.image ? <img src={project.image} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-slate-400"><ImagePlus className="w-5 h-5" /></div>}</div>
              <div><div className="font-semibold text-slate-900 dark:text-slate-100">{project.title || 'Untitled Project'}</div><div className="text-xs text-slate-500">#{idx + 1} • {project.status}</div></div>
            </div>
            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-medium cursor-pointer hover:border-indigo-400"><Upload className="w-3.5 h-3.5" /> Image<input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => updateProject(idx, { image: r.result as string }); r.readAsDataURL(f); }} /></label>
              <button onClick={() => removeProject(idx)} className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <AdminField label="Title"><input className={adminInput} value={project.title} onChange={(e) => updateProject(idx, { title: e.target.value })} /></AdminField>
            <AdminField label="Subtitle"><input className={adminInput} value={project.subtitle} onChange={(e) => updateProject(idx, { subtitle: e.target.value })} /></AdminField>
            <AdminField label="Status"><select className={adminInput} value={project.statusType} onChange={(e) => updateProject(idx, { statusType: e.target.value as Project['statusType'], status: statusLabel(e.target.value) })}><option value="completed">Completed & Live</option><option value="in-progress">In Development</option><option value="exposure">Professional Exposure</option><option value="planned">Planned</option></select></AdminField>
            <AdminField label="Categories (comma separated)"><input className={adminInput} value={project.categories.join(', ')} onChange={(e) => updateProject(idx, { categories: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} /></AdminField>
            <AdminField label="Tech Stack (comma separated)"><input className={adminInput} value={project.techStack.join(', ')} onChange={(e) => updateProject(idx, { techStack: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} /></AdminField>
            <AdminField label="Live URL"><input className={adminInput} value={project.liveUrl} onChange={(e) => updateProject(idx, { liveUrl: e.target.value })} /></AdminField>
            <AdminField label="GitHub URL"><input className={adminInput} value={project.githubUrl} onChange={(e) => updateProject(idx, { githubUrl: e.target.value })} /></AdminField>
            <AdminField label="Live Label"><input className={adminInput} value={project.liveLabel} onChange={(e) => updateProject(idx, { liveLabel: e.target.value })} /></AdminField>
          </div>
          <AdminField label="Summary"><textarea rows={2} className={adminInput} value={project.summary} onChange={(e) => updateProject(idx, { summary: e.target.value })} /></AdminField>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <AdminField label="Implemented Features (one per line)"><textarea rows={4} className={adminInput} value={project.implementedFeatures.join('\n')} onChange={(e) => updateProject(idx, { implementedFeatures: e.target.value.split('\n') })} /></AdminField>
            <AdminField label="Planned Features (one per line)"><textarea rows={4} className={adminInput} value={project.plannedFeatures.join('\n')} onChange={(e) => updateProject(idx, { plannedFeatures: e.target.value.split('\n') })} /></AdminField>
          </div>
        </div>
      ))}
    </div>
  );

  const renderSkillsTab = () => (
    <div className="space-y-4">
      <div className="flex justify-end"><button onClick={addSkillCategory} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Add Category</button></div>
      {data.skills.map((cat, idx) => { const I = ICON_MAP[cat.icon] || Code2; return (
        <div key={cat.id} className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-5 space-y-4">
          <div className="flex items-center justify-between"><div className="flex items-center gap-3"><div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${ACCENT_CLASSES[cat.accent].icon}`}><I className="w-5 h-5" /></div><div className="font-semibold text-slate-900 dark:text-slate-100">{cat.title || 'New Category'}</div></div><button onClick={() => removeSkillCategory(idx)} className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"><Trash2 className="w-4 h-4" /></button></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <AdminField label="Title"><input className={adminInput} value={cat.title} onChange={(e) => updateSkillCategory(idx, { title: e.target.value })} /></AdminField>
            <AdminField label="Icon"><select className={adminInput} value={cat.icon} onChange={(e) => updateSkillCategory(idx, { icon: e.target.value as IconKey })}>{ICON_OPTIONS.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}</select></AdminField>
            <AdminField label="Accent"><select className={adminInput} value={cat.accent} onChange={(e) => updateSkillCategory(idx, { accent: e.target.value as SkillCategory['accent'] })}><option value="indigo">Indigo</option><option value="violet">Violet</option><option value="emerald">Emerald</option><option value="amber">Amber</option></select></AdminField>
          </div>
          <AdminField label="Skills (comma separated)"><textarea rows={2} className={adminInput} value={cat.skills.join(', ')} onChange={(e) => updateSkillCategory(idx, { skills: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} /></AdminField>
        </div>
      ); })}
    </div>
  );

  const renderServicesTab = () => (
    <div className="space-y-4">
      <div className="flex justify-end"><button onClick={addService} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Add Service</button></div>
      {data.services.map((service, idx) => { const I = ICON_MAP[service.icon] || Globe; return (
        <div key={service.id} className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-5 space-y-4">
          <div className="flex items-center justify-between"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl flex items-center justify-center bg-emerald-100 text-emerald-600 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30"><I className="w-5 h-5" /></div><div className="font-semibold text-slate-900 dark:text-slate-100">{service.title || 'New Service'}</div></div><button onClick={() => removeService(idx)} className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"><Trash2 className="w-4 h-4" /></button></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <AdminField label="Title"><input className={adminInput} value={service.title} onChange={(e) => updateService(idx, { title: e.target.value })} /></AdminField>
            <AdminField label="Icon"><select className={adminInput} value={service.icon} onChange={(e) => updateService(idx, { icon: e.target.value as IconKey })}>{ICON_OPTIONS.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}</select></AdminField>
          </div>
          <AdminField label="Description"><textarea rows={2} className={adminInput} value={service.description} onChange={(e) => updateService(idx, { description: e.target.value })} /></AdminField>
          <AdminField label="Tags (comma separated)"><input className={adminInput} value={service.tags.join(', ')} onChange={(e) => updateService(idx, { tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} /></AdminField>
        </div>
      ); })}
    </div>
  );

  const renderExperienceTab = () => (
    <div className="space-y-6">
      <div className="flex justify-end"><button onClick={addExperience} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Add Experience / Education</button></div>
      {data.experience.map((item, idx) => (
        <div key={item.id} className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-5 space-y-4">
          <div className="flex items-center justify-between"><div className="font-semibold text-slate-900 dark:text-slate-100">{item.role || 'New Entry'}</div><button onClick={() => removeExperience(idx)} className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"><Trash2 className="w-4 h-4" /></button></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <AdminField label="Type"><select className={adminInput} value={item.type} onChange={(e) => updateExperience(idx, { type: e.target.value as 'work' | 'education' })}><option value="work">Work</option><option value="education">Education</option></select></AdminField>
            <AdminField label="Role / Degree"><input className={adminInput} value={item.role} onChange={(e) => updateExperience(idx, { role: e.target.value })} /></AdminField>
            <AdminField label="Organization"><input className={adminInput} value={item.organization} onChange={(e) => updateExperience(idx, { organization: e.target.value })} /></AdminField>
            <AdminField label="Location"><input className={adminInput} value={item.location} onChange={(e) => updateExperience(idx, { location: e.target.value })} /></AdminField>
            <AdminField label="Period"><input className={adminInput} value={item.period} onChange={(e) => updateExperience(idx, { period: e.target.value })} /></AdminField>
          </div>
          <AdminField label="Highlights (one per line)"><textarea rows={4} className={adminInput} value={item.highlights.join('\n')} onChange={(e) => updateExperience(idx, { highlights: e.target.value.split('\n') })} /></AdminField>
        </div>
      ))}
      <div className="flex justify-end pt-2"><button onClick={addCertification} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Add Certification</button></div>
      {data.certifications.map((cert, idx) => (
        <div key={cert.id} className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-5 space-y-4">
          <div className="flex items-center justify-between"><div className="font-semibold text-slate-900 dark:text-slate-100">{cert.title || 'New Certification'}</div><button onClick={() => removeCertification(idx)} className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"><Trash2 className="w-4 h-4" /></button></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <AdminField label="Title"><input className={adminInput} value={cert.title} onChange={(e) => updateCertification(idx, { title: e.target.value })} /></AdminField>
            <AdminField label="Issuer"><input className={adminInput} value={cert.issuer} onChange={(e) => updateCertification(idx, { issuer: e.target.value })} /></AdminField>
          </div>
          <AdminField label="Focus"><input className={adminInput} value={cert.focus} onChange={(e) => updateCertification(idx, { focus: e.target.value })} /></AdminField>
        </div>
      ))}
    </div>
  );

  const renderAccountTab = () => (
    <div className="space-y-6 max-w-2xl">
      <div className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-6 space-y-4">
        <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2"><Lock className="w-5 h-5 text-indigo-500" /> Login Credentials</h3>
        <AdminField label="Admin Email"><input className={adminInput} value={data.account.adminEmail} onChange={(e) => commit((p) => ({ ...p, account: { ...p.account, adminEmail: e.target.value } }), 'Admin email updated')} /></AdminField>
        <AdminField label="Admin Password"><input className={adminInput} value={data.account.adminPassword} onChange={(e) => commit((p) => ({ ...p, account: { ...p.account, adminPassword: e.target.value } }), 'Admin password updated')} /></AdminField>
        <p className="text-xs text-slate-500">These credentials are stored locally in your browser and used for the Admin Login.</p>
      </div>
      <div className="bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-6 space-y-4">
        <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2"><Save className="w-5 h-5 text-indigo-500" /> Backup & Restore</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={exportBackup} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"><Download className="w-4 h-4" /> Export JSON</button>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold cursor-pointer border border-slate-300 dark:border-slate-600"><Upload className="w-4 h-4" /> Import JSON<input type="file" accept="application/json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const parsed = JSON.parse(r.result as string); commit(() => ({ ...clone(DEFAULT_DATA), ...parsed }), 'Backup imported'); } catch { alert('Invalid JSON file'); } }; r.readAsText(f); }} /></label>
          <button onClick={resetData} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold"><Trash2 className="w-4 h-4" /> Reset to Default</button>
        </div>
      </div>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader brand={`${profile.name.split(' ')[0]}.dev`} />}</AnimatePresence>
      <ScrollProgress />
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50/70 to-amber-50/60 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-slate-800 dark:text-slate-200 font-sans selection:bg-indigo-200 selection:text-indigo-900">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <motion.div style={{ y: orbY1 }} className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-violet-400/30 dark:bg-violet-600/10 blur-3xl" />
          <motion.div style={{ y: orbY2 }} className="absolute top-1/4 -right-20 w-96 h-96 rounded-full bg-sky-400/30 dark:bg-sky-600/10 blur-3xl" />
          <motion.div style={{ y: orbY1 }} className="absolute top-1/2 left-1/3 w-80 h-80 rounded-full bg-rose-400/25 dark:bg-rose-600/10 blur-3xl" />
          <motion.div style={{ y: orbY2 }} className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-emerald-400/25 dark:bg-emerald-600/10 blur-3xl" />
          <motion.div style={{ y: orbY1 }} className="absolute bottom-0 left-10 w-72 h-72 rounded-full bg-amber-400/25 dark:bg-amber-600/10 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(#818cf8 1px, transparent 1px)', backgroundSize: '30px 30px', maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)' }} />
        </div>

        <motion.header initial={reduce ? false : { y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: 'easeOut' }} className={`sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-300 ${scrolled ? 'py-2.5 bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-700 shadow-sm' : 'py-4 bg-white/85 dark:bg-slate-900/85 border-slate-200/80 dark:border-slate-700/80'}`}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <a href="#top" onClick={(e) => scrollToSection(e, '#top')} className="flex items-center gap-2.5 font-mono font-bold text-base sm:text-lg tracking-tight group">
              <motion.span whileHover={{ rotate: -8, scale: 1.05 }} className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white"><Terminal className="w-4 h-4" /></motion.span>
              <span className="text-slate-900 dark:text-slate-100">{profile.name.split(' ')[0]}<span className="text-indigo-500">.dev</span></span>
            </a>
            <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
              {navLinks.map((link) => { const active = activeSection === link.id; return (
                <a key={link.id} href={`#${link.id}`} onClick={(e) => scrollToSection(e, `#${link.id}`)} className="relative px-3 py-2 rounded-lg transition-colors">
                  {active && <motion.span layoutId="navActivePill" className="absolute inset-0 rounded-lg bg-indigo-50 dark:bg-indigo-500/15" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                  <span className={`relative z-10 ${active ? 'text-indigo-600 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-400 hover:text-indigo-600'}`}>{link.label}</span>
                </a>
              ); })}
            </nav>
            <div className="flex items-center gap-2">
              <motion.button onClick={() => setDarkMode(!darkMode)} aria-label="Toggle color theme" whileTap={{ scale: 0.9 }} className="p-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/80 backdrop-blur-md dark:bg-slate-900 text-slate-700 dark:text-amber-300 hover:border-indigo-400 transition-colors">
                <AnimatePresence mode="wait" initial={false}><motion.span key={darkMode ? 'moon' : 'sun'} initial={{ rotate: -90, opacity: 0, scale: 0.6 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0.6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="block">{darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}</motion.span></AnimatePresence>
              </motion.button>
              {/* Admin access is hidden — available only via the secret /admin route */}
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu" className="lg:hidden p-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300">
                <motion.svg animate={{ rotate: mobileMenuOpen ? 180 : 0 }} transition={{ duration: 0.3 }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{mobileMenuOpen ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></> : <><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>}</motion.svg>
              </button>
            </div>
          </div>
        </motion.header>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 30 }} className="fixed inset-0 z-50 lg:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl">
              <div className="flex flex-col h-full p-6">
                <div className="flex items-center justify-between mb-8"><span className="font-mono font-bold text-lg text-slate-900 dark:text-slate-100">{profile.name.split(' ')[0]}<span className="text-indigo-500">.dev</span></span><button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg border border-slate-300 dark:border-slate-600"><X className="w-5 h-5 text-slate-700 dark:text-slate-300" /></button></div>
                <motion.nav variants={timeline} initial="hidden" animate="show" className="flex flex-col gap-1">{navLinks.map((link) => <motion.a key={link.id} variants={fadeUp} href={`#${link.id}`} onClick={(e) => scrollToSection(e, `#${link.id}`)} className="py-3 px-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">{link.label}</motion.a>)}</motion.nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main id="top" className="relative z-10">
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 md:pt-24 md:pb-28 bg-gradient-to-br from-indigo-50/40 via-violet-50/20 to-cyan-50/30 dark:bg-none">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <motion.div initial={reduce ? false : { y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 0.1 }} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300">
                  <motion.span animate={reduce ? {} : { scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }} transition={{ duration: 1.8, repeat: Infinity }} className="w-2 h-2 rounded-full bg-emerald-500" /><span>{profile.availabilityStatus}</span>
                </motion.div>
                <div className="space-y-3">
                  <motion.h1 initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 0.7, delay: 0.2, ease: EASE }} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-slate-100"><span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-500 bg-clip-text text-transparent animate-shimmer bg-[length:200%_auto]">{profile.name}</span></motion.h1>
                  <motion.p initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="text-xl sm:text-2xl font-semibold text-indigo-600 dark:text-indigo-400">{profile.shortRole}</motion.p>
                  <motion.p initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="text-base font-medium text-slate-500 dark:text-slate-400">{profile.tagline}</motion.p>
                </div>
                <motion.p initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.55 }} className="text-base sm:text-lg leading-relaxed max-w-2xl text-slate-600 dark:text-slate-400">{profile.intro}</motion.p>
                <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.65 }} className="flex flex-wrap items-center gap-4 pt-2">
                  <motion.a href="#projects" onClick={(e) => scrollToSection(e, '#projects')} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-sm hover:shadow-md">View Projects <ArrowRight className="w-4 h-4" /></motion.a>
                  <motion.a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border border-slate-300 dark:border-slate-600 bg-white/80 backdrop-blur-md dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-indigo-400 transition-all">Hire Me / Contact</motion.a>
                </motion.div>
                <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.75 }} className="flex flex-wrap items-center gap-2.5 pt-3">
                  <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 hover:border-indigo-300 transition-colors"><Mail className="w-3.5 h-3.5 text-amber-500" /><span className="text-slate-700 dark:text-slate-300">{profile.email}</span></a>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 hover:border-emerald-300 transition-colors"><Phone className="w-3.5 h-3.5 text-emerald-500" /><span className="text-slate-700 dark:text-slate-300">{profile.phone}</span></a>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 hover:border-indigo-300 transition-colors"><Linkedin className="w-3.5 h-3.5 text-indigo-500" /><span className="text-slate-700 dark:text-slate-300">LinkedIn</span></a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 hover:border-slate-400 transition-colors"><Github className="w-3.5 h-3.5 text-slate-800 dark:text-slate-200" /><span className="text-slate-700 dark:text-slate-300">GitHub</span></a>
                </motion.div>
              </div>
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <motion.div initial={reduce ? false : { scale: 0.88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 180, damping: 20, delay: 0.3 }} className="relative">
                  <motion.div aria-hidden animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} className="absolute -inset-6 rounded-[2.8rem] bg-[conic-gradient(from_0deg,#6366f1,#8b5cf6,#10b981,#6366f1)] blur-2xl opacity-50" />
                  <Avatar name={profile.name} photo={profile.photo} size="w-48 h-48 sm:w-56 sm:h-56" />
                  {[{ label: 'React', cls: 'top-2 -left-4 text-indigo-600 dark:text-indigo-300', d: 0 }, { label: 'Java / Spring', cls: 'top-1/2 -right-6 text-emerald-600 dark:text-emerald-300', d: 0.6 }, { label: 'Node.js', cls: '-bottom-3 left-6 text-violet-600 dark:text-violet-300', d: 1.2 }, { label: 'AI', cls: 'bottom-10 -left-6 text-amber-600 dark:text-amber-300', d: 1.8 }].map((b) => <motion.div key={b.label} animate={reduce ? {} : { y: [-6, 6, -6] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: b.d }} className={`absolute ${b.cls} px-3 py-1.5 rounded-xl bg-white/70 dark:bg-slate-800/70 backdrop-blur border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 text-xs font-mono font-semibold shadow-sm`}>{b.label}</motion.div>)}
                </motion.div>
              </div>
            </div>
          </section>

          <section id="about" className="py-20 border-t border-slate-200/80 dark:border-slate-700/80 bg-sky-50/60 dark:bg-slate-900/40">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading index="01" label="About Me" title="Engineering Practical Digital Solutions" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} className="lg:col-span-7 space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  <p>{about.bio}</p>
                  <p><strong className="text-slate-900 dark:text-slate-100">Career Objective: </strong>{about.objective}</p>
                  <motion.div whileHover={{ x: 4 }} className="group relative rounded-2xl border border-indigo-100 dark:border-indigo-500/30 bg-indigo-50/60 dark:bg-indigo-500/10 p-5 overflow-hidden">
                    <motion.span aria-hidden className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 origin-top" initial={{ scaleY: 0 }} whileHover={{ scaleY: 1 }} transition={{ duration: 0.3 }} />
                    <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100 mb-1"><GraduationCap className="w-5 h-5 text-indigo-500" />{about.education.degree}</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">{about.education.organization} • {about.education.period} • CGPA: 7.8</div>
                    <div className="text-xs text-slate-500 mt-0.5">{about.education.location}</div>
                  </motion.div>
                </motion.div>
                <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} transition={{ delay: 0.1 }} className="lg:col-span-5">
                  <motion.div whileHover={{ y: -4 }} className="group relative rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-6 space-y-5 shadow-sm overflow-hidden">
                    <motion.span aria-hidden className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 origin-top" initial={{ scaleY: 0 }} whileHover={{ scaleY: 1 }} transition={{ duration: 0.3 }} />
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg flex items-center gap-2 text-slate-900 dark:text-slate-100"><Clock className="w-5 h-5 text-emerald-500" /> Freelance Availability</h3>
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">Active</span>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="p-3.5 rounded-xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-slate-50 dark:bg-slate-800"><div className="font-semibold text-indigo-600 dark:text-indigo-400">Monday – Friday</div><div className="text-slate-600 dark:text-slate-400">{profile.availabilityWeekdays}</div></div>
                      <div className="p-3.5 rounded-xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-slate-50 dark:bg-slate-800"><div className="font-semibold text-violet-600 dark:text-violet-400">Saturday & Sunday</div><div className="text-slate-600 dark:text-slate-400">{profile.availabilityWeekends}</div></div>
                    </div>
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-xs space-y-2 text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /><span>Dual capability: Custom Full-Stack Apps & WordPress CMS</span></div>
                      <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /><span>Ideal for restaurants, startups, shops & local businesses</span></div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </section>
          <section id="skills" className="py-20 border-t border-slate-200/80 dark:border-slate-700/80 bg-gradient-to-b from-amber-50/50 via-rose-50/40 to-transparent dark:bg-none">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading index="02" label="Technical Stack" title="Technologies & Tools I Work With" subtitle="A practical, continuously growing toolkit spanning frontend interfaces, backend services, relational databases, WordPress CMS, and AI-assisted development workflows." />
              <motion.div variants={timeline} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.skills.map((category) => {
                  const IconComponent = ICON_MAP[category.icon] || Code2;
                  const accent = ACCENT_CLASSES[category.accent] || ACCENT_CLASSES.indigo;
                  return (
                    <motion.div key={category.id} variants={fadeUp} whileHover={reduce ? {} : { y: -4 }} style={{ transformPerspective: 800 }} className={`group rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-6 transition-shadow hover:shadow-lg ${accent.ring} ${accent.glow}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <motion.div whileHover={reduce ? {} : { rotate: -6 }} className={`w-10 h-10 rounded-xl flex items-center justify-center border ${accent.icon}`}><IconComponent className="w-5 h-5" /></motion.div>
                        <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">{category.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill, i) => (
                          <motion.span key={skill} initial={reduce ? false : { scale: 0.85, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03, type: 'spring', stiffness: 300, damping: 18 }} whileHover={reduce ? {} : { y: -4, scale: 1.06 }} whileTap={{ scale: 0.95 }} className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-default ${accent.chip}`}>{skill}</motion.span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </section>

          <section id="projects" className="py-20 border-t border-slate-200/80 dark:border-slate-700/80 bg-violet-50/60 dark:bg-slate-900/40">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading index="03" label="Projects & Exposure" title="Featured Projects" />
              <div className="flex flex-wrap items-center gap-2 mb-10">
                {filterCategories.map((category) => {
                  const isActive = activeFilter === category;
                  const count = category === 'All' ? data.projects.length : data.projects.filter((p) => p.categories.includes(category)).length;
                  return (
                    <button key={category} onClick={() => setActiveFilter(category)} className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors border ${isActive ? 'text-white border-transparent' : 'bg-white/80 backdrop-blur-md dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900'}`}>
                      {isActive && <motion.span layoutId="projectFilterBubble" className="absolute inset-0 rounded-xl bg-indigo-600" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                      <span className="relative z-10">{category}</span>
                      <span className={`relative z-10 px-1.5 py-0.5 rounded-md text-[11px] font-mono ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>{count}</span>
                    </button>
                  );
                })}
              </div>
              <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => (
                    <motion.article layout key={project.id} initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }} className="rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 overflow-hidden flex flex-col justify-between hover:shadow-lg">
                      <TiltCard className="flex flex-col justify-between h-full">
                        <div onClick={() => setSelectedProject(project)} className="cursor-pointer">
                          <ProjectPreview project={project} />
                          <div className="p-6 space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${STATUS_STYLES[project.statusType] || STATUS_STYLES.planned}`}><span className="w-1.5 h-1.5 rounded-full bg-current" />{project.status}</span>
                              <div className="flex flex-wrap gap-1.5">{project.categories.map((cat) => <span key={cat} className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">{cat}</span>)}</div>
                            </div>
                            <div><h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">{project.title}</h3><p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">{project.subtitle}</p></div>
                            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.summary}</p>
                            {project.implementedFeatures?.filter(Boolean).length > 0 && (
                              <div className="space-y-2 pt-1">
                                <div className="text-xs font-mono uppercase tracking-wider font-semibold text-emerald-600 dark:text-emerald-400">{project.statusType === 'exposure' ? 'Key Responsibilities & Exposure' : project.statusType === 'planned' ? 'Current Progress' : 'Implemented Features'}</div>
                                <ul className="space-y-1.5">{project.implementedFeatures.filter(Boolean).map((feat, i) => <li key={i} className="text-xs sm:text-[13px] flex items-start gap-2 text-slate-600 dark:text-slate-400"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" /><span>{feat}</span></li>)}</ul>
                              </div>
                            )}
                            {project.plannedFeatures?.filter(Boolean).length > 0 && (
                              <div className="space-y-2 pt-2">
                                <div className="text-xs font-mono uppercase tracking-wider font-semibold text-amber-600 dark:text-amber-400">Planned / Roadmap</div>
                                <ul className="space-y-1.5">{project.plannedFeatures.filter(Boolean).map((feat, i) => <li key={i} className="text-xs sm:text-[13px] flex items-start gap-2 text-slate-600 dark:text-slate-400"><Clock className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" /><span>{feat}</span></li>)}</ul>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 space-y-4">
                          <div className="flex flex-wrap gap-1.5">{project.techStack.map((tech) => <span key={tech} className="px-2.5 py-1 rounded-md text-[11px] font-mono border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 text-slate-600 dark:text-slate-400">{tech}</span>)}</div>
                          <div className="flex items-center justify-between pt-1">
                            <div className="flex items-center gap-3">
                              {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 transition-colors"><Github className="w-4 h-4" /><span>Source / GitHub</span></a>}
                              {project.liveUrl && <motion.a href={project.liveUrl} target="_blank" rel="noopener noreferrer" whileHover="hover" initial="rest" animate="rest" className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 transition-colors"><ExternalLink className="w-4 h-4" /><span>{project.liveLabel || 'Live Demo'}</span><motion.span variants={{ hover: { x: 2, y: -2 } }}><ArrowRight className="w-3.5 h-3.5 -rotate-45" /></motion.span></motion.a>}
                            </div>
                            <button onClick={() => setSelectedProject(project)} className="text-xs font-medium text-indigo-600 hover:text-indigo-500 inline-flex items-center gap-1">Details <ChevronRight className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>
          <section id="services" className="py-20 border-t border-slate-200/80 dark:border-slate-700/80 bg-gradient-to-b from-rose-50/50 via-violet-50/40 to-transparent dark:bg-none">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading index="04" label="Freelance Services" title="Web Development Services for Clients" subtitle="Tailored solutions for restaurants, retail shops, startups, educators, and professionals—supporting both WordPress CMS websites and custom-coded full-stack web applications." />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.services.map((service, index) => {
                  const IconComp = ICON_MAP[service.icon] || Globe;
                  return (
                    <motion.div key={service.id} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.45, delay: index * 0.07 }} whileHover={reduce ? {} : { y: -6 }} className="group relative rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-6 flex flex-col justify-between overflow-hidden hover:shadow-lg">
                      <div className="space-y-4">
                        <motion.div whileHover={reduce ? {} : { scale: 1.1, rotate: 4 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }} className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-300"><IconComp className="w-5 h-5" /></motion.div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">{service.title}</h3>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{service.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-5 mt-5 border-t border-slate-100 dark:border-slate-800">{service.tags.map((tag) => <span key={tag} className="px-2.5 py-1 rounded-md text-[11px] font-medium border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400">{tag}</span>)}</div>
                      <motion.span aria-hidden className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 origin-center" initial={{ scaleX: 0 }} whileHover={{ scaleX: 1 }} transition={{ duration: 0.35 }} />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="experience" className="py-20 border-t border-slate-200/80 dark:border-slate-700/80 bg-cyan-50/50 dark:bg-slate-900/40">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading index="05" label="Background & Credentials" title="Experience, Education & Certifications" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6 relative">
                  <motion.div aria-hidden initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1.2, ease: 'easeOut' }} className="absolute left-[19px] top-2 bottom-2 w-0.5 origin-top bg-gradient-to-b from-emerald-500 to-indigo-500 hidden sm:block" />
                  {data.experience.map((item, i) => (
                    <motion.div key={item.id} initial={reduce ? false : { opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5, delay: i * 0.1 }} className="rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-6 sm:p-7 shadow-sm">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <div className="flex items-start gap-3.5">
                          <motion.div whileInView={{ boxShadow: ['0 0 0 0 rgba(16,185,129,0.4)', '0 0 0 10px rgba(16,185,129,0)'] }} viewport={{ once: true }} transition={{ duration: 1.4 }} className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 mt-0.5 ${item.type === 'work' ? 'bg-emerald-100 border-emerald-200 text-emerald-600 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300' : 'bg-indigo-100 border-indigo-200 text-indigo-600 dark:bg-indigo-500/15 dark:border-indigo-500/30 dark:text-indigo-300'}`}>
                            {item.type === 'work' ? <Briefcase className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
                          </motion.div>
                          <div><h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">{item.role}</h3><p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{item.organization}</p><p className="text-xs mt-0.5 text-slate-500">{item.location}</p></div>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-mono border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400">{item.period}</span>
                      </div>
                      <ul className="space-y-2 pt-2">
                        {item.highlights.filter(Boolean).map((point, idx) => (
                          <motion.li key={idx} whileHover={{ x: 4 }} className="group/li text-sm flex items-start gap-2.5 text-slate-600 dark:text-slate-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                            <span>{point}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
                <div className="lg:col-span-4 space-y-6">
                  <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 mb-5"><Award className="w-5 h-5 text-amber-500" /><h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">Certifications</h3></div>
                    <div className="space-y-4">
                      {data.certifications.map((cert, i) => (
                        <motion.div key={cert.id} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} whileHover={reduce ? {} : { y: -3 }} className="group/cert relative p-4 rounded-xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-slate-50 dark:bg-slate-800 overflow-hidden">
                          <motion.span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full group-hover/cert:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/60 dark:via-white/10 to-transparent" />
                          <div className="font-bold text-sm text-slate-900 dark:text-slate-100">{cert.title}</div>
                          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-1">{cert.issuer}</div>
                          <p className="text-xs mt-2 leading-relaxed text-slate-600 dark:text-slate-400">{cert.focus}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
          <section id="contact" className="py-20 border-t border-slate-200/80 dark:border-slate-700/80 bg-gradient-to-br from-indigo-50/60 via-violet-50/50 to-cyan-50/50 dark:bg-none">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading index="06" label="Contact & Project Inquiry" title="Let’s Build Your Website or Web Application" subtitle="Looking for a developer for your business website, restaurant ordering menu, WordPress site, or custom full-stack project? Reach out directly or send an inquiry below." />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 space-y-4">
                  <motion.div whileHover={{ y: -3 }} className="rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-5 flex items-center justify-between gap-3 shadow-sm">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <motion.div whileHover={reduce ? {} : { y: [0, -3, 0], rotate: [0, -8, 0] }} transition={{ duration: 0.6 }} className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-300 shrink-0"><Mail className="w-5 h-5" /></motion.div>
                      <div className="min-w-0"><div className="text-xs font-mono text-slate-500">Email ID</div><a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-indigo-600 truncate block">{profile.email}</a></div>
                    </div>
                    <button onClick={() => handleCopyText(profile.email, 'email')} className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-slate-50 dark:bg-slate-800 hover:border-emerald-400 text-xs font-medium text-slate-700 dark:text-slate-300 shrink-0 transition-colors">{copiedField === 'email' ? <><Check className="w-3.5 h-3.5 text-emerald-500" /><span className="text-emerald-600">Copied</span></> : <><Copy className="w-3.5 h-3.5" /> <span>Copy</span></>}</button>
                  </motion.div>

                  <motion.div whileHover={{ y: -3 }} className="rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-5 space-y-3.5 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <motion.div whileHover={reduce ? {} : { rotate: [0, -12, 12, -8, 0] }} transition={{ duration: 0.5 }} className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-300 shrink-0"><Phone className="w-5 h-5" /></motion.div>
                        <div><div className="text-xs font-mono text-slate-500">Phone & WhatsApp</div><a href={`tel:${phoneDigits}`} className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-indigo-600 transition-colors">{profile.phone}</a></div>
                      </div>
                      <button onClick={() => handleCopyText(profile.phone, 'phone')} className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-slate-50 dark:bg-slate-800 hover:border-emerald-400 text-xs font-medium text-slate-700 dark:text-slate-300 shrink-0 transition-colors">{copiedField === 'phone' ? <><Check className="w-3.5 h-3.5 text-emerald-500" /><span className="text-emerald-600">Copied</span></> : <><Copy className="w-3.5 h-3.5" /> <span>Copy</span></>}</button>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} href={`tel:${phoneDigits}`} className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-emerald-400 text-xs font-semibold transition-colors"><Phone className="w-3.5 h-3.5 text-emerald-500" /> Call Direct</motion.a>
                      <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-semibold transition-colors"><MessageSquare className="w-3.5 h-3.5" /> WhatsApp Chat</motion.a>
                    </div>
                  </motion.div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <motion.a whileHover={{ y: -3 }} href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-4 flex items-center gap-3 transition-all hover:shadow-md"><Linkedin className="w-5 h-5 text-indigo-500 shrink-0" /><div className="min-w-0"><div className="text-sm font-bold text-slate-900 dark:text-slate-100">LinkedIn</div><div className="text-xs truncate text-slate-500">{profile.linkedin.replace('https://', '')}</div></div></motion.a>
                    <motion.a whileHover={{ y: -3 }} href={profile.github} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-4 flex items-center gap-3 transition-all hover:shadow-md"><Github className="w-5 h-5 text-slate-800 dark:text-slate-200 shrink-0" /><div className="min-w-0"><div className="text-sm font-bold text-slate-900 dark:text-slate-100">GitHub</div><div className="text-xs truncate text-slate-500">{profile.github.replace('https://', '')}</div></div></motion.a>
                  </div>

                  <motion.div whileHover={{ y: -3 }} className="rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-5 flex items-center gap-3.5 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center text-indigo-600 dark:text-indigo-300 shrink-0"><MapPin className="w-5 h-5" /></div>
                    <div><div className="text-xs font-mono text-slate-500">Location & Working Hours</div><div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{profile.location}</div><div className="text-xs mt-0.5 text-slate-600 dark:text-slate-400">Freelance: Weekday Evenings & Full Weekends</div></div>
                  </motion.div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-white/80 backdrop-blur-md dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
                    <form onSubmit={handleContactSubmit} className="space-y-5">
                      <div className="flex items-center justify-between"><h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">Send a Project Inquiry</h3><span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">Replies within 24 hrs</span></div>
                      {contactMsg && <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-medium">{contactMsg}</div>}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5"><label className="text-xs font-medium block text-slate-700 dark:text-slate-300">Full Name *</label><input required type="text" placeholder="e.g., Rahul Sharma" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-sm outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-500/30 text-slate-800 dark:text-slate-200" /></div>
                        <div className="space-y-1.5"><label className="text-xs font-medium block text-slate-700 dark:text-slate-300">Phone / WhatsApp Number *</label><input required type="tel" placeholder="e.g., +91 98765 43210" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-sm outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-500/30 text-slate-800 dark:text-slate-200" /></div>
                      </div>
                      <div className="space-y-1.5"><label className="text-xs font-medium block text-slate-700 dark:text-slate-300">Project / Service Type</label>
                        <select value={contact.projectType} onChange={(e) => setContact({ ...contact, projectType: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-sm outline-none transition-colors focus:border-indigo-500 text-slate-800 dark:text-slate-200">
                          <option>Business / Corporate Website</option>
                          <option>Restaurant / Cafe Website</option>
                          <option>WordPress Website & Customization</option>
                          <option>E-Commerce Website</option>
                          <option>Custom Full-Stack Web Application</option>
                          <option>Booking / Appointment Website</option>
                          <option>Website Redesign / Maintenance / API</option>
                        </select>
                      </div>
                      <div className="space-y-1.5"><label className="text-xs font-medium block text-slate-700 dark:text-slate-300">Project Details / Message *</label><textarea required rows={4} placeholder="Tell me briefly about your business, pages/features needed, or reference websites..." value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-sm outline-none transition-colors resize-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-500/30 text-slate-800 dark:text-slate-200" /></div>
                      <div className="flex flex-wrap gap-3">
                        <motion.button type="submit" disabled={contactStatus === 'sending'} whileHover={reduce ? {} : { y: -2 }} whileTap={{ scale: 0.97 }} className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm transition-all shadow-sm">
                          {contactStatus === 'sending' ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Inquiry</>}
                          <span className="pointer-events-none absolute inset-0 -translate-x-full hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                        </motion.button>
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-emerald-300 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold text-sm hover:bg-emerald-100 transition-all"><MessageSquare className="w-4 h-4" /> Send via WhatsApp Instead</a>
                      </div>
                      <AnimatePresence>
                        {contactStatus === 'sent' && (
                          <motion.div initial={{ scale: 0.9, opacity: 0, y: 10 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }} className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <div><div className="font-semibold text-emerald-700 dark:text-emerald-300">Inquiry Sent!</div><div className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">Amuthan will contact you shortly on Phone/WhatsApp.</div></div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-indigo-800/40 dark:border-slate-700 bg-gradient-to-r from-indigo-900 via-violet-900 to-slate-900 dark:bg-slate-900 py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-indigo-700/40 dark:border-slate-800">
              <div>
                <div className="font-mono font-bold text-lg flex items-center gap-2 text-indigo-50 dark:text-slate-100"><Terminal className="w-4 h-4 text-indigo-400" /><span>{profile.name} <span className="text-emerald-400">//</span></span></div>
                <p className="text-sm mt-1 text-indigo-200 dark:text-slate-400">{profile.title}</p>
                <p className="text-xs mt-1 text-indigo-300 dark:text-slate-500">{profile.location} • {profile.email} • {profile.phone}</p>
              </div>
              <div className="flex flex-wrap gap-5 text-sm">{navLinks.map((link) => <a key={link.id} href={`#${link.id}`} onClick={(e) => scrollToSection(e, `#${link.id}`)} className="text-indigo-200 dark:text-slate-400 hover:text-white dark:hover:text-indigo-400 transition-colors">{link.label}</a>)}</div>
            </div>
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <p className="text-indigo-300 dark:text-slate-500">© 2025 {profile.name}. All rights reserved.</p>
              <div className="flex items-center gap-4">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-indigo-200 dark:text-slate-400 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-indigo-200 dark:text-slate-400 hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-indigo-200 dark:text-slate-400 hover:text-emerald-400 transition-colors"><MessageSquare className="w-4 h-4" /></a>
                <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`} target="_blank" rel="noopener noreferrer" aria-label="Email" className="text-indigo-200 dark:text-slate-400 hover:text-white transition-colors"><Mail className="w-4 h-4" /></a>
              </div>
            </div>
          </div>
        </footer>
        <AnimatePresence>
          {showLogin && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/50 dark:bg-black/60 backdrop-blur-sm">
              <motion.div initial={{ scale: 0.94, opacity: 0, y: 12 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.94, opacity: 0, y: 12 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }} className="w-full max-w-md bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-3xl shadow-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 p-8 relative">
                <button onClick={goHome} className="absolute top-4 left-4 inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-indigo-600"><ArrowRight className="w-3.5 h-3.5 rotate-180" /> Back to Portfolio</button>
                <button onClick={goHome} className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"><X className="w-5 h-5" /></button>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white mx-auto mb-5"><Lock className="w-7 h-7" /></div>
                <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-slate-100">Admin Login</h2>
                <p className="text-sm text-center text-slate-500 mt-1 mb-6">Sign in to manage your portfolio content</p>
                <form onSubmit={handleLogin} className="space-y-4">
                  {loginError && <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-medium">{loginError}</div>}
                  <div className="space-y-1.5"><label className="text-xs font-medium text-slate-700 dark:text-slate-300">Email</label><input autoFocus type="email" required value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} placeholder="admin@example.com" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-indigo-500 text-slate-800 dark:text-slate-200" /></div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Password</label>
                    <div className="relative">
                      <input type={showPassword ? 'text' : 'password'} required value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="••••••••" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-indigo-500 pr-10 text-slate-800 dark:text-slate-200" />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute top-1/2 -translate-y-1/2 right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"><AnimatePresence mode="wait" initial={false}><motion.span key={showPassword ? 'off' : 'on'} initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} transition={{ duration: 0.15 }} className="block">{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</motion.span></AnimatePresence></button>
                    </div>
                  </div>
                  <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-sm"><LogOut className="w-4 h-4 rotate-180" /> Login</motion.button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedProject && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)} className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/70 backdrop-blur-sm">
              <motion.div initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.94, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white/80 backdrop-blur-md dark:bg-slate-900 rounded-3xl shadow-2xl border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5">
                <div className="relative">
                  <ProjectPreview project={selectedProject} />
                  <button onClick={() => setSelectedProject(null)} className="absolute top-3 right-3 p-2 rounded-lg bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200"><X className="w-5 h-5" /></button>
                </div>
                <div className="p-6 space-y-4">
                  <div><h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{selectedProject.title}</h3><p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{selectedProject.subtitle}</p></div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{selectedProject.summary}</p>
                  <div className="flex flex-wrap gap-1.5">{selectedProject.techStack.map((t) => <span key={t} className="px-2.5 py-1 rounded-md text-[11px] font-mono border border-indigo-100/80 dark:border-slate-700 shadow-lg shadow-indigo-500/5 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400">{t}</span>)}</div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {selectedProject.liveUrl && <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold"><ExternalLink className="w-4 h-4" /> {selectedProject.liveLabel || 'Live Demo'}</a>}
                    {selectedProject.githubUrl && <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 text-sm font-semibold"><Github className="w-4 h-4" /> GitHub</a>}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {showDashboard && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-slate-100 dark:bg-slate-950 flex flex-col">
            <div className="h-16 bg-white/80 backdrop-blur-md dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 sm:px-6 shrink-0">
              <div className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-slate-100"><span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white"><LayoutDashboard className="w-4 h-4" /></span><span>Admin Dashboard</span></div>
              <div className="flex items-center gap-3">
                <button onClick={goHome} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-slate-900 dark:bg-white hover:bg-slate-700 dark:hover:bg-slate-200 text-white dark:text-slate-900"><ArrowRight className="w-4 h-4 rotate-180" /> Back to Portfolio</button>
                <button onClick={handleLogout} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-rose-400 hover:text-rose-600"><LogOut className="w-4 h-4" /> Logout</button>
              </div>
            </div>
            <div className="flex flex-1 min-h-0">
              <aside className="w-60 bg-white/80 backdrop-blur-md dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 p-3 space-y-1 overflow-y-auto shrink-0">
                {adminNavItems.map((item) => { const I = item.icon; const active = adminTab === item.key; return (
                  <button key={item.key} onClick={() => setAdminTab(item.key)} className={`relative w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-colors ${active ? 'text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                    {active && <motion.span layoutId="adminTabIndicator" className="absolute inset-0 rounded-xl bg-indigo-600" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                    <I className="w-4 h-4 shrink-0 relative z-10" /><span className="relative z-10">{item.label}</span>
                  </button>
                ); })}
                <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 px-3 text-[11px] text-slate-400">Changes save automatically to this browser.</div>
              </aside>
              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <div className="max-w-4xl mx-auto">
                  <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">{adminNavItems.find((i) => i.key === adminTab)?.label}</h1>
                  {adminTab === 'profile' && renderProfileTab()}
                  {adminTab === 'projects' && renderProjectsTab()}
                  {adminTab === 'skills' && renderSkillsTab()}
                  {adminTab === 'services' && renderServicesTab()}
                  {adminTab === 'experience' && renderExperienceTab()}
                  {adminTab === 'account' && renderAccountTab()}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <AnimatePresence>
          {isAdmin && !adminRoute && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="fixed bottom-6 left-6 z-[60] flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/90 dark:bg-white/90 text-white dark:text-slate-900 text-xs font-medium shadow-lg backdrop-blur">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Admin Mode</span>
              <button onClick={openPanel} className="ml-1 px-2 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-semibold">Open Panel</button>
              <button onClick={handleLogout} className="px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-600 text-[11px] font-semibold">Exit</button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && (
            <motion.div key={toast.id} initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} transition={{ type: 'spring', stiffness: 320, damping: 24 }} className="fixed bottom-6 right-6 z-[90] flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-medium shadow-xl">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-500" /> {toast.msg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

/* Admin form primitives */
const adminInput = 'w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-sm outline-none transition-colors focus:border-indigo-500 text-slate-800 dark:text-slate-200';
function AdminField({ label, children }: { label: string; children: ReactNode }) {
  return <div className="space-y-1.5"><label className="text-xs font-medium text-slate-700 dark:text-slate-300 block">{label}</label>{children}</div>;
}
function statusLabel(type: string) {
  switch (type) {
    case 'completed': return 'Completed & Live';
    case 'in-progress': return 'In Development';
    case 'exposure': return 'Professional Exposure';
    default: return 'Planned';
  }
}