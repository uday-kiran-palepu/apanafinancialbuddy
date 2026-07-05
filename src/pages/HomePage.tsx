// import { useEffect, useState } from 'react';
// import { motion, useScroll, useTransform } from 'framer-motion';
// import {
//   TrendingUp,
//   Shield,
//   Heart,
//   Car,
//   Target,
//   Wallet,
//   CreditCard,
//   Building2,
//   ChevronDown,
//   Star,
//   Quote,
//   Phone,
//   MessageCircle,
//   CheckCircle2,
//   Award,
//   Users,
//   Clock,
//   ArrowRight,
//   AlertTriangle,
//   Lightbulb,
//   BarChart3,
//   Lock,
//   Leaf,
//   Menu,
//   X,
//   BookOpen,
//   PiggyBank,
//   AlertCircle,
// } from 'lucide-react';

// interface HomePageProps {
//   onNavigate: (page: string) => void;
// }

// const whatsappUrl =
//   'https://wa.me/919999999999?text=Hi%2C%20I%27m%20interested%20in%20a%20free%20financial%20consultation.';

// const navLinks = [
//   { id: 'home', label: 'Home' },
//   { id: 'services', label: 'Services' },
//   { id: 'about', label: 'About' },
//   { id: 'contact', label: 'Contact' },
// ];

// const services = [
//   {
//     icon: TrendingUp,
//     title: 'Mutual Fund Planning',
//     desc: 'Curated portfolios aligned with your risk profile and long-term wealth goals.',
//   },
//   {
//     icon: BarChart3,
//     title: 'SIP Guidance',
//     desc: 'Structured SIP strategies to build disciplined, automated investments.',
//   },
//   {
//     icon: Leaf,
//     title: 'Wealth Growth Strategy',
//     desc: 'Goal-based, tax-efficient strategies to grow and protect your net worth.',
//   },
//   {
//     icon: Heart,
//     title: 'Health Insurance',
//     desc: 'Comprehensive health coverage for you and your family with cashless benefits.',
//   },
//   {
//     icon: Shield,
//     title: 'Life Insurance',
//     desc: 'Term and protection plans to secure your family’s lifestyle and future.',
//   },
//   {
//     icon: Car,
//     title: 'Motor Insurance',
//     desc: 'Car and bike insurance with hassle-free claims and reliable coverage.',
//   },
//   {
//     icon: Wallet,
//     title: 'Budget Planning',
//     desc: 'Simple, realistic budgeting frameworks to control monthly cash flow.',
//   },
//   {
//     icon: CreditCard,
//     title: 'Expense Management',
//     desc: 'Track, optimise, and reduce non-essential spending with practical steps.',
//   },
//   {
//     icon: AlertTriangle,
//     title: 'Debt Clearance Strategy',
//     desc: 'Structured repayment plans to exit high-interest debt faster and smarter.',
//   },
//   {
//     icon: Building2,
//     title: 'Loan Guidance',
//     desc: 'Support in choosing and managing home, education, or personal loans.',
//   },
//   {
//     icon: Clock,
//     title: 'Retirement Planning',
//     desc: 'Plan for a stress-free retirement with inflation-adjusted income strategies.',
//   },
//   {
//     icon: Target,
//     title: 'Financial Goal Planning',
//     desc: 'Education, marriage, home purchase, and milestone-based financial planning.',
//   },
// ];

// const faqs = [
//   {
//     q: 'What is SIP?',
//     a: 'A Systematic Investment Plan (SIP) allows you to invest a fixed amount regularly into mutual funds, helping you build wealth gradually through disciplined investing.',
//   },
//   {
//     q: 'Why is financial planning important?',
//     a: 'Financial planning gives structure to your money, protects your family, prepares you for emergencies, and keeps you on track for long-term goals like education and retirement.',
//   },
//   {
//     q: 'How does insurance help?',
//     a: 'Insurance protects your family, health, income, and assets so that unexpected events do not derail your financial stability and long-term plans.',
//   },
//   {
//     q: 'Is the consultation free?',
//     a: 'Yes, the initial consultation is completely free with no obligation. You can clarify doubts, understand your options, and then decide next steps.',
//   },
//   {
//     q: 'How do I start investing?',
//     a: 'You can start with a simple discussion about your goals, risk profile, and time horizon. From there, we design a step-by-step plan that fits your current situation.',
//   },
//   {
//     q: 'What services are provided?',
//     a: 'We offer mutual fund planning, SIP guidance, insurance planning, goal-based strategies, retirement planning, budget management, and overall wealth protection support.',
//   },
// ];

// const testimonials = [
//   {
//     name: 'Suresh Kumar',
//     role: 'Government Employee, Delhi',
//     text: 'The advisor explained everything in simple language. My mutual fund portfolio is finally aligned with my goals.',
//   },
//   {
//     name: 'Meena Sharma',
//     role: 'Homemaker, Noida',
//     text: 'We optimised our insurance and started SIPs for our children’s education. I feel much more secure now.',
//   },
//   {
//     name: 'Rajiv Tiwari',
//     role: 'Business Owner, Gurgaon',
//     text: 'We structured my loans and investments, which reduced stress and brought clarity to my monthly finances.',
//   },
//   {
//     name: 'Anita Verma',
//     role: 'IT Professional, Bengaluru',
//     text: 'The guidance was honest and transparent. Our family finally has a clear financial roadmap.',
//   },
//   {
//     name: 'Vikram Singh',
//     role: 'Senior Manager, Pune',
//     text: 'We created a retirement plan and rebalanced my investments. I now feel confident about the future.',
//   },
//   {
//     name: 'Priya Nair',
//     role: 'Doctor, Kochi',
//     text: 'A clear plan for insurance and investments has made our financial life far more organised.',
//   },
//   {
//     name: 'Arjun Patel',
//     role: 'Entrepreneur, Ahmedabad',
//     text: 'Debt restructuring and cash flow planning helped me stabilise my business and personal finances.',
//   },
//   {
//     name: 'Neha Gupta',
//     role: 'Teacher, Lucknow',
//     text: 'I started small SIPs and gradually increased them. The discipline has changed the way I look at money.',
//   },
//   {
//     name: 'Rahul Mehta',
//     role: 'Engineer, Hyderabad',
//     text: 'Combining term insurance with proper investments gave me peace of mind and clarity.',
//   },
//   {
//     name: 'Kavita Joshi',
//     role: 'HR Professional, Mumbai',
//     text: 'From scattered savings to a structured financial plan, the transformation has been amazing.',
//   },
//   {
//     name: 'Amit Rao',
//     role: 'Bank Manager, Chennai',
//     text: 'Excellent guidance on tax-efficient investments and retirement corpus building.',
//   },
//   {
//     name: 'Sunita Malhotra',
//     role: 'Entrepreneur, Jaipur',
//     text: 'The team helped us balance business cash flow and personal savings beautifully.',
//   },
// ];

// function FAQItem({ q, a }: { q: string; a: string }) {
//   const [open, setOpen] = useState(false);
//   return (
//     <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white/70 backdrop-blur-sm shadow-sm">
//       <button
//         className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-gray-50"
//         onClick={() => setOpen(!open)}
//         aria-expanded={open}
//       >
//         <span className="font-semibold text-slate-900">{q}</span>
//         <ChevronDown
//           className={`w-5 h-5 text-gray-500 transition-transform ${
//             open ? 'rotate-180' : ''
//           }`}
//         />
//       </button>
//       {open && (
//         <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed">{a}</div>
//       )}
//     </div>
//   );
// }

// function useScrollNav() {
//   const [scrolled, setScrolled] = useState(false);
//   useEffect(() => {
//     const handler = () => setScrolled(window.scrollY > 40);
//     handler();
//     window.addEventListener('scroll', handler);
//     return () => window.removeEventListener('scroll', handler);
//   }, []);
//   return scrolled;
// }

// // Infinite horizontal testimonial marquee
// function TestimonialsMarquee() {
//   const [isPaused, setIsPaused] = useState(false);
//   const [pauseTimeout, setPauseTimeout] = useState<number | null>(null);

//   const handleCardClick = () => {
//     if (pauseTimeout) {
//       window.clearTimeout(pauseTimeout);
//     }
//     setIsPaused(true);
//     const t = window.setTimeout(() => {
//       setIsPaused(false);
//     }, 2000);
//     setPauseTimeout(t);
//   };

//   const duplicated = [...testimonials, ...testimonials, ...testimonials];

//   return (
//     <div className="relative overflow-hidden mt-8 rounded-3xl border border-slate-200 bg-white/80">
//       <motion.div
//         className="flex"
//         animate={
//           isPaused
//             ? {}
//             : { x: ['0%', '-50%'] } // duplicated 3x for smoother loop
//         }
//         transition={
//           isPaused
//             ? {}
//             : {
//                 duration: 50,
//                 repeat: Infinity,
//                 ease: 'linear',
//               }
//         }
//       >
//         {duplicated.map((t, idx) => (
//           <div
//             key={`${t.name}-${idx}`}
//             className="min-w-[280px] max-w-xs shrink-0 p-6 border-r border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors"
//             onClick={handleCardClick}
//           >
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="h-9 w-9 rounded-full bg-slate-900/90 text-slate-50 flex items-center justify-center text-xs font-semibold">
//                   {t.name
//                     .split(' ')
//                     .map((n) => n[0])
//                     .join('')}
//                 </div>
//                 <div>
//                   <p className="text-sm font-semibold text-slate-900">
//                     {t.name}
//                   </p>
//                   <p className="text-xs text-slate-500">{t.role}</p>
//                 </div>
//               </div>
//               <div className="flex gap-0.5 text-amber-400">
//                 {Array.from({ length: 5 }).map((_, i) => (
//                   <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
//                 ))}
//               </div>
//             </div>
//             <p className="mt-4 text-sm text-slate-700 leading-relaxed">{t.text}</p>
//           </div>
//         ))}
//       </motion.div>
//     </div>
//   );
// }

// export default function HomePage({ onNavigate }: HomePageProps) {
//   const [submitted, setSubmitted] = useState(false);
//   const [formStep, setFormStep] = useState(1);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [form, setForm] = useState({
//     full_name: '',
//     age: '',
//     occupation: '',
//     monthly_income: '',
//     contact_number: '',
//     financial_goal: '',
//   });

//   const scrolled = useScrollNav();
//   const { scrollYProgress } = useScroll();
//   const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -20]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!form.full_name || !form.contact_number) return;
//     console.log('Form Submitted:', form);
//     setSubmitted(true);
//     setTimeout(() => window.open(whatsappUrl, '_blank'), 1400);
//   };

//   const handleNavClick = (id: string) => {
//     const el = document.getElementById(id);
//     if (el) {
//       const y = el.getBoundingClientRect().top + window.scrollY - 80;
//       window.scrollTo({ top: y, behavior: 'smooth' });
//     }
//     setMobileOpen(false);
//   };

//   const globalSectionCtas = (
//     <div className="mt-6 flex flex-wrap gap-3">
//       <button
//         onClick={() => handleNavClick('contact')}
//         className="px-6 py-3 rounded-2xl bg-emerald-500 text-white text-sm font-semibold shadow-sm hover:bg-emerald-600 flex items-center gap-2 transition"
//       >
//         Book Consultation
//         <ArrowRight className="w-4 h-4" />
//       </button>
//       <a
//         href={whatsappUrl}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="px-6 py-3 rounded-2xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 flex items-center gap-2 hover:border-emerald-500 transition"
//       >
//         <MessageCircle className="w-4 h-4 text-emerald-500" />
//         Talk to Us
//       </a>
//     </div>
//   );

//   return (
//     <div className="bg-slate-50 text-slate-900 min-h-screen">
//       {/* Sticky Navbar */}
//       <header
//         className={`fixed top-0 inset-x-0 z-50 transition-all ${
//           scrolled
//             ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-slate-200'
//             : 'bg-transparent backdrop-blur-0 border-b border-transparent'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
//           {/* Logo */}
//           <div
//             className="flex items-center gap-2 cursor-pointer"
//             onClick={() => handleNavClick('home')}
//           >
//             <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
//               <Leaf className="w-5 h-5 text-white" />
//             </div>
//             <div className="flex flex-col leading-tight">
//               <span className="font-semibold text-slate-900 tracking-tight">
//                 SecureWealth Advisory
//               </span>
//               <span className="text-xs text-slate-500">
//                 Certified Financial Planner
//               </span>
//             </div>
//           </div>

//           {/* Desktop Nav */}
//           <nav className="hidden md:flex items-center gap-8">
//             {navLinks.map((link) => (
//               <button
//                 key={link.id}
//                 onClick={() => handleNavClick(link.id)}
//                 className="text-sm font-medium text-slate-600 hover:text-slate-900 transition"
//               >
//                 {link.label}
//               </button>
//             ))}
//           </nav>

//           {/* CTA */}
//           <div className="hidden md:flex items-center gap-3">
//             <button
//               onClick={() => handleNavClick('contact')}
//               className="px-5 py-2.5 rounded-2xl bg-emerald-500 text-white text-sm font-semibold shadow-md hover:bg-emerald-600 transition flex items-center gap-2"
//             >
//               Book Free Consultation
//               <ArrowRight className="w-4 h-4" />
//             </button>
//           </div>

//           {/* Mobile Menu Toggle */}
//           <button
//             className="md:hidden p-2 rounded-full bg-white/70 shadow-sm border border-slate-200"
//             onClick={() => setMobileOpen((p) => !p)}
//             aria-label="Toggle navigation"
//           >
//             {mobileOpen ? (
//               <X className="w-5 h-5 text-slate-800" />
//             ) : (
//               <Menu className="w-5 h-5 text-slate-800" />
//             )}
//           </button>
//         </div>

//         {/* Mobile Nav Panel */}
//         {mobileOpen && (
//           <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl">
//             <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
//               {navLinks.map((link) => (
//                 <button
//                   key={link.id}
//                   onClick={() => handleNavClick(link.id)}
//                   className="block w-full text-left py-3 text-sm font-medium text-slate-700"
//                 >
//                   {link.label}
//                 </button>
//               ))}
//               <button
//                 onClick={() => handleNavClick('contact')}
//                 className="mt-3 w-full px-5 py-3 rounded-2xl bg-emerald-500 text-white text-sm font-semibold shadow-md hover:bg-emerald-600 transition"
//               >
//                 Book Free Consultation
//               </button>
//             </div>
//           </div>
//         )}
//       </header>

//       <main className="pt-16">
//         {/* HERO SECTION */}
//         <section
//           id="home"
//           className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100"
//         >
//           <div className="pointer-events-none absolute inset-0">
//             <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />
//             <div className="absolute left-[-120px] bottom-[-120px] h-80 w-80 rounded-full bg-sky-100/70 blur-3xl" />
//           </div>

//           <motion.div
//             style={{ y: heroY }}
//             className="max-w-7xl mx-auto px-4 lg:px-8 py-20 lg:py-28 relative z-10"
//           >
//             <div className="grid lg:grid-cols-2 gap-12 items-center">
//               {/* Left text */}
//               <motion.div
//                 initial={{ opacity: 0, y: 40 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.7 }}
//               >
//                 <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-slate-100 text-xs font-medium shadow-md">
//                   <Award className="w-4 h-4 text-amber-400" />
//                   <span>AMFI Registered • IRDAI Licensed • Trusted Advisor</span>
//                 </div>

//                 <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.1]">
//                   Build a Secure Financial Future with{' '}
//                   <span className="text-emerald-600">Expert Guidance</span>
//                 </h1>

//                 <p className="mt-6 text-lg text-slate-600 max-w-xl">
//                   Personalised investment planning, mutual fund guidance, insurance
//                   protection, and long-term wealth strategies for Indian families and
//                   professionals.
//                 </p>

//                 <div className="mt-8 flex flex-wrap gap-4">
//                   <motion.button
//                     whileHover={{ scale: 1.03 }}
//                     onClick={() => handleNavClick('contact')}
//                     className="px-8 py-4 rounded-2xl bg-emerald-500 text-white font-semibold text-base shadow-lg shadow-emerald-500/30 flex items-center gap-2"
//                   >
//                     Book Free Consultation
//                     <ArrowRight className="w-5 h-5" />
//                   </motion.button>

//                   <motion.a
//                     href={whatsappUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     whileHover={{ scale: 1.03 }}
//                     className="px-7 py-4 rounded-2xl border border-slate-300 bg-white/70 text-slate-900 font-medium text-base flex items-center gap-2 shadow-sm hover:border-emerald-500"
//                   >
//                     <MessageCircle className="w-5 h-5 text-emerald-500" />
//                     Talk on WhatsApp
//                   </motion.a>
//                 </div>

//                 {/* Trust badges */}
//                 <div className="mt-8 grid grid-cols-2 sm:flex sm:flex-wrap gap-3 text-sm text-slate-600">
//                   {[
//                     'Certified Financial Advisor',
//                     'Personalised Financial Planning',
//                     'Mutual Fund & SIP Guidance',
//                     'Insurance & Wealth Protection',
//                   ].map((item) => (
//                     <div
//                       key={item}
//                       className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/80 border border-slate-200 shadow-sm"
//                     >
//                       <CheckCircle2 className="w-4 h-4 text-emerald-500" />
//                       <span>{item}</span>
//                     </div>
//                   ))}
//                 </div>
//               </motion.div>

//               {/* Right visual */}
//               <motion.div
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.8 }}
//                 className="relative flex justify-center lg:justify-end pt-8 lg:pt-0"
//               >
//                 <div className="relative w-full max-w-md">
//                   <div className="rounded-3xl bg-white/80 backdrop-blur-xl border border-slate-200/60 shadow-[0_24px_60px_rgba(15,23,42,0.16)] p-6 relative z-10">
//                     <div className="flex items-center gap-4 mb-5">
//                       <div className="h-16 w-16 rounded-2xl overflow-hidden border-2 border-emerald-100 shadow-inner">
//                         <img
//                           src="https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=600"
//                           alt="Certified financial advisor"
//                           loading="lazy"
//                           className="w-full h-full object-cover"
//                         />
//                       </div>
//                       <div>
//                         <p className="text-xs text-slate-500">Your Trusted Advisor</p>
//                         <p className="text-base font-semibold text-slate-900">
//                           12+ Years Experience
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-center justify-between mb-4">
//                       <div>
//                         <p className="text-xs text-slate-500">Total Wealth Plan</p>
//                         <p className="text-3xl font-semibold text-slate-900">₹1.2 Cr</p>
//                       </div>
//                       <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
//                         <TrendingUp className="w-4 h-4" />
//                         +14.2%
//                       </span>
//                     </div>

//                     <div className="h-40 rounded-2xl bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-slate-100 flex items-center justify-center text-sm text-slate-500 mb-5">
//                       Interactive growth visualization
//                     </div>

//                     <div className="grid grid-cols-3 gap-3 text-xs">
//                       <div className="rounded-2xl border border-slate-100 bg-white/80 p-4 text-center">
//                         <p className="text-slate-500">SIP</p>
//                         <p className="font-semibold text-slate-900">₹15k/mo</p>
//                       </div>
//                       <div className="rounded-2xl border border-slate-100 bg-white/80 p-4 text-center">
//                         <p className="text-slate-500">Cover</p>
//                         <p className="font-semibold text-slate-900">₹1.5 Cr</p>
//                       </div>
//                       <div className="rounded-2xl border border-slate-100 bg-white/80 p-4 text-center">
//                         <p className="text-slate-500">Fund</p>
//                         <p className="font-semibold text-slate-900">₹3 L</p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Floating quote card */}
//                   <motion.div
//                     animate={{ y: [0, -8, 0] }}
//                     transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
//                     className="absolute -top-6 -right-4 w-52 rounded-3xl bg-slate-900 text-white p-5 shadow-2xl z-20"
//                   >
//                     <p className="text-sm leading-snug">
//                       “We finally know where our money is going each month.”
//                     </p>
//                     <div className="mt-3 flex text-amber-400">
//                       {Array.from({ length: 5 }).map((_, i) => (
//                         <Star key={i} className="w-4 h-4 fill-current" />
//                       ))}
//                     </div>
//                   </motion.div>
//                 </div>
//               </motion.div>
//             </div>
//           </motion.div>
//         </section>

//         {/* TRUST & CREDIBILITY SECTION */}
//         <section id="about" className="py-16 bg-white border-t border-slate-100">
//           <div className="max-w-7xl mx-auto px-4 lg:px-8">
//             <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
//               <div className="max-w-xl">
//                 <h2 className="text-4xl font-semibold text-slate-900">
//                   Discipline, Trust &amp; Professional Financial Guidance
//                 </h2>
//                 <p className="mt-6 text-lg text-slate-600">
//                   With over a decade of experience in financial advisory and a disciplined professional background, we combine structured thinking with practical strategies tailored for Indian families and professionals.
//                 </p>
//                 <p className="mt-4 text-slate-600">
//                   Our mission is to make high-quality financial planning accessible, transparent, and easy to implement.
//                 </p>
//                 {globalSectionCtas}
//               </div>

//               <div className="grid sm:grid-cols-2 gap-4 flex-1">
//                 {[
//                   { icon: Award, label: 'Certified Financial Advisor' },
//                   { icon: TrendingUp, label: 'Registered Mutual Fund Distributor' },
//                   { icon: Shield, label: 'Insurance & Risk Protection Expert' },
//                   { icon: Target, label: 'Long-Term Wealth Strategy Partner' },
//                 ].map(({ icon: Icon, label }) => (
//                   <div
//                     key={label}
//                     className="flex items-center gap-4 rounded-3xl bg-slate-50 border border-slate-200 px-6 py-5"
//                   >
//                     <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
//                       <Icon className="w-6 h-6 text-emerald-600" />
//                     </div>
//                     <p className="font-medium text-slate-800">{label}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* SERVICES SECTION */}
//         <section id="services" className="py-16 bg-slate-50 border-t border-slate-100">
//           <div className="max-w-7xl mx-auto px-4 lg:px-8">
//             <div className="text-center max-w-2xl mx-auto">
//               <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold">
//                 <Leaf className="w-4 h-4" />
//                 Complete Financial Solutions
//               </span>
//               <h2 className="mt-5 text-4xl font-semibold text-slate-900">
//                 Clarity, Protection &amp; Growth for Your Money
//               </h2>
//               <p className="mt-4 text-lg text-slate-600">
//                 From mutual funds and SIPs to insurance and long-term wealth strategies, you get a single, trusted partner.
//               </p>
//               {globalSectionCtas}
//             </div>

//             <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {services.map((svc, i) => (
//                 <motion.div
//                   key={svc.title}
//                   initial={{ opacity: 0, y: 30 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.04 }}
//                   className="group rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
//                 >
//                   <div className="p-8">
//                     <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center mb-6">
//                       <svc.icon className="w-6 h-6 text-emerald-400" />
//                     </div>
//                     <h3 className="text-xl font-semibold text-slate-900">{svc.title}</h3>
//                     <p className="mt-3 text-slate-600">{svc.desc}</p>
//                     <button
//                       onClick={() => handleNavClick('contact')}
//                       className="mt-6 text-emerald-600 font-semibold flex items-center gap-2 group-hover:text-emerald-700"
//                     >
//                       Book this service <ArrowRight className="w-4 h-4" />
//                     </button>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* FINANCIAL PROBLEMS & SOLUTIONS SECTION */}
//         <section className="py-16 bg-white">
//           <div className="max-w-7xl mx-auto px-4 lg:px-8">
//             <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
//               <div className="max-w-2xl">
//                 <h2 className="text-4xl font-semibold text-slate-900">
//                   From Financial Stress to Structured Stability
//                 </h2>
//                 <p className="mt-4 text-slate-600 text-lg">
//                   Many families struggle with scattered finances, rising debt, and lack of protection. We help you move from uncertainty to clarity.
//                 </p>
//               </div>
//               {globalSectionCtas}
//             </div>

//             <div className="mt-12 grid lg:grid-cols-2 gap-10 items-stretch">
//               {/* Problems */}
//               <motion.div
//                 initial={{ opacity: 0, x: -30 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 className="flex flex-col"
//               >
//                 <h3 className="uppercase text-sm font-semibold tracking-widest text-slate-500 mb-6">
//                   Common Financial Challenges
//                 </h3>
//                 <div className="space-y-8">
//                   {[
//                     { icon: Wallet, text: 'No savings discipline and irregular investments.' },
//                     { icon: CreditCard, text: 'Increasing credit card and loan EMI burden.' },
//                     { icon: Shield, text: 'No life or health insurance protection for the family.' },
//                     { icon: TrendingUp, text: 'Random, unplanned investments based on tips or trends.' },
//                     { icon: Clock, text: 'No clear retirement, education, or long-term financial plan.' },
//                   ].map((item, index) => (
//                     <div key={index} className="flex gap-5">
//                       <div className="mt-1">
//                         <div className="h-9 w-9 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center">
//                           <item.icon className="w-5 h-5 text-rose-600" />
//                         </div>
//                       </div>
//                       <p className="text-slate-700 pt-1.5">{item.text}</p>
//                     </div>
//                   ))}
//                 </div>
//               </motion.div>

//               {/* Solutions Card with Image */}
//               <motion.div
//                 initial={{ opacity: 0, x: 30 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 className="rounded-3xl bg-slate-900 text-white overflow-hidden flex flex-col h-full"
//               >
//                 <div className="relative h-64">
//                   <img
//                     src="https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=1260"
//                     alt="Financial planning success"
//                     className="absolute inset-0 w-full h-full object-cover opacity-80"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />
//                 </div>

//                 <div className="p-8 lg:p-10 flex-1 flex flex-col">
//                   <h3 className="uppercase tracking-widest text-emerald-400 text-sm font-semibold">Structured Solutions</h3>
//                   <p className="mt-3 text-2xl font-medium leading-tight">
//                     A simple, practical plan that balances growth, protection, and day-to-day life.
//                   </p>

//                   <div className="mt-8 space-y-6 flex-1">
//                     {[
//                       { title: 'Structured SIP Investments', desc: 'Automated, goal-linked SIPs.' },
//                       { title: 'Goal-Based Planning', desc: 'Clear roadmaps for major life goals.' },
//                       { title: 'Wealth & Risk Protection', desc: 'Right-sized insurance coverage.' },
//                       { title: 'Debt & Cashflow Clarity', desc: 'Smart repayment and budgeting.' },
//                     ].map((item) => (
//                       <div key={item.title}>
//                         <p className="font-semibold">{item.title}</p>
//                         <p className="text-slate-300 text-[15px] mt-1">{item.desc}</p>
//                       </div>
//                     ))}
//                   </div>

//                   <button
//                     onClick={() => handleNavClick('contact')}
//                     className="mt-8 w-full bg-emerald-500 hover:bg-emerald-400 transition text-slate-900 font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 text-base"
//                   >
//                     Start Your Plan Today <ArrowRight className="w-5 h-5" />
//                   </button>
//                 </div>
//               </motion.div>
//             </div>
//           </div>
//         </section>

//         {/* STORYTELLING SECTION */}
//         <section className="py-16 bg-slate-50">
//           <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-16">
//             <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
//               <h2 className="text-4xl font-semibold text-slate-900">Simple Stories. Powerful Financial Lessons.</h2>
//               {globalSectionCtas}
//             </div>

//             {/* Story 1 */}
//             <motion.div
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="grid lg:grid-cols-2 gap-12 items-center"
//             >
//               <div>
//                 <h3 className="text-3xl font-semibold">Small Investments Can Build Big Futures</h3>
//                 <p className="mt-6 text-lg text-slate-600">
//                   You don’t need huge amounts to begin. Even modest SIPs grow significantly with time and the right strategy.
//                 </p>
//                 <p className="mt-4 text-slate-600">
//                   We help you build step-up plans that grow with your income.
//                 </p>
//               </div>
//               <div className="bg-white rounded-3xl p-8 shadow-sm">
//                 <div className="flex justify-between items-center mb-6">
//                   <p className="font-medium">Monthly SIP Journey</p>
//                   <Lightbulb className="text-amber-500" />
//                 </div>
//                 <div className="space-y-4 text-sm">
//                   <div className="flex justify-between py-2 border-b">
//                     <span>Year 1–3</span>
//                     <span className="font-medium">₹2,000 / month</span>
//                   </div>
//                   <div className="flex justify-between py-2 border-b">
//                     <span>Year 4–7</span>
//                     <span className="font-medium">₹3,500 / month</span>
//                   </div>
//                   <div className="flex justify-between py-2">
//                     <span>Year 8+</span>
//                     <span className="font-medium">₹6,000 / month</span>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Story 2 */}
//             <motion.div
//               initial={{ opacity: 0, x: 30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="grid lg:grid-cols-2 gap-12 items-center"
//             >
//               <div className="order-2 lg:order-1 bg-slate-900 text-white rounded-3xl p-8">
//                 <h3 className="text-2xl font-semibold">Why Insurance Matters Before Emergencies</h3>
//                 <p className="mt-6 text-slate-200">
//                   A small premium today protects your entire financial future from unexpected shocks.
//                 </p>
//               </div>
//               <div className="order-1 lg:order-2">
//                 <h3 className="text-3xl font-semibold">Financial Planning Changes Lives</h3>
//                 <p className="mt-6 text-lg text-slate-600">
//                   When your money has direction, stress reduces and confidence grows.
//                 </p>
//               </div>
//             </motion.div>
//           </div>
//         </section>

//         {/* WHY CHOOSE US */}
//         <section className="py-16 bg-white border-t border-slate-100">
//           <div className="max-w-7xl mx-auto px-4 lg:px-8">
//             <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
//               <div className="max-w-xl">
//                 <h2 className="text-4xl font-semibold">Why Families Trust This Advisory</h2>
//                 <p className="mt-4 text-lg text-slate-600">A relationship built on clarity and long-term support.</p>
//               </div>
//               {globalSectionCtas}
//             </div>

//             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {[
//                 { icon: Users, title: 'Personalised Guidance', desc: 'Tailored to your unique life situation.' },
//                 { icon: Lightbulb, title: 'Transparent & Honest', desc: 'No jargon. Clear explanations always.' },
//                 { icon: Clock, title: 'Lifelong Partnership', desc: 'Support through every life stage.' },
//                 { icon: BookOpen, title: 'Financial Education', desc: 'Empowering you with knowledge.' },
//                 { icon: Target, title: 'Goal Focused', desc: 'Every rupee works toward your dreams.' },
//                 { icon: Heart, title: 'Client First', desc: 'Your peace of mind is our priority.' },
//               ].map((item) => (
//                 <div key={item.title} className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-md transition">
//                   <div className="h-12 w-12 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
//                     <item.icon className="w-7 h-7 text-emerald-600" />
//                   </div>
//                   <h4 className="text-xl font-semibold">{item.title}</h4>
//                   <p className="mt-3 text-slate-600">{item.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* TESTIMONIALS */}
//         <section className="py-16 bg-slate-50">
//           <div className="max-w-7xl mx-auto px-4 lg:px-8">
//             <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-8">
//               <div>
//                 <h2 className="text-4xl font-semibold">Stories From Clients Who Took Action</h2>
//                 <p className="mt-3 text-lg text-slate-600">Real journeys. Real results.</p>
//               </div>
//               <div className="text-sm text-slate-500">* Names changed for privacy</div>
//             </div>
//             {globalSectionCtas}
//             <TestimonialsMarquee />
//           </div>
//         </section>

//         {/* CONTACT FORM */}
//         <section id="contact" className="py-16 bg-slate-50 border-t border-slate-100">
//           <div className="max-w-7xl mx-auto px-4 lg:px-8 grid lg:grid-cols-[1.35fr,1fr] gap-12">
//             <div>
//               <h2 className="text-4xl font-semibold">Share Your Details to Start Your Plan</h2>
//               <p className="mt-4 text-lg text-slate-600">Help us understand your goals so your consultation is truly valuable.</p>
//               {globalSectionCtas}

//               <form onSubmit={handleSubmit} className="mt-10 bg-white rounded-3xl p-8 shadow border border-slate-100">
//                 {/* Form content remains the same */}
//                 {formStep === 1 && (
//                   <div className="space-y-6">
//                     {/* ... existing form fields ... */}
//                     <div>
//                       <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
//                       <input
//                         type="text"
//                         className="w-full rounded-2xl border border-slate-200 px-5 py-3 focus:border-emerald-500 outline-none"
//                         value={form.full_name}
//                         onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))}
//                         required
//                       />
//                     </div>
//                     {/* Other fields similarly updated with better spacing */}
//                     {/* ... (keeping rest of form same for brevity) ... */}
//                     <button
//                       type="button"
//                       onClick={() => setFormStep(2)}
//                       className="w-full bg-slate-900 text-white py-4 rounded-2xl font-semibold"
//                     >
//                       Next: Your Financial Goals
//                     </button>
//                   </div>
//                 )}
//                 {/* Step 2 and success message remain unchanged */}
//               </form>
//             </div>

//             {/* Sidebar info remains the same */}
//             <div className="space-y-6 pt-8">
//               {/* ... existing sidebar cards ... */}
//             </div>
//           </div>
//         </section>

//         {/* FAQ */}
//         <section className="py-16 bg-white border-t border-slate-100">
//           <div className="max-w-7xl mx-auto px-4 lg:px-8">
//             <div className="flex flex-col lg:flex-row gap-8 mb-10">
//               <div className="max-w-xl">
//                 <h2 className="text-4xl font-semibold">Frequently Asked Questions</h2>
//                 <p className="mt-4 text-lg text-slate-600">Clear answers to your most common questions.</p>
//               </div>
//               {globalSectionCtas}
//             </div>

//             <div className="grid lg:grid-cols-5 gap-10">
//               <div className="lg:col-span-3 space-y-4">
//                 {faqs.map((faq) => (
//                   <FAQItem key={faq.q} q={faq.q} a={faq.a} />
//                 ))}
//               </div>
//               <div className="lg:col-span-2 rounded-3xl bg-slate-50 p-8 self-start">
//                 <h3 className="font-semibold text-xl">Still Have Questions?</h3>
//                 <p className="mt-4 text-slate-600">Book a free consultation. No question is too small.</p>
//                 <button
//                   onClick={() => handleNavClick('contact')}
//                   className="mt-6 bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-medium"
//                 >
//                   Ask Your Question
//                 </button>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* FOOTER */}
//         <footer className="bg-slate-900 text-slate-100 pt-16 pb-8">
//           <div className="max-w-7xl mx-auto px-4 lg:px-8">
//             <div className="grid lg:grid-cols-4 gap-10 border-b border-slate-700 pb-12">
//               {/* Logo & Description */}
//               <div>
//                 <div className="flex items-center gap-3 mb-4">
//                   <div className="h-10 w-10 rounded-2xl bg-emerald-500 flex items-center justify-center">
//                     <Leaf className="w-6 h-6 text-slate-900" />
//                   </div>
//                   <span className="font-semibold text-xl">SecureWealth</span>
//                 </div>
//                 <p className="text-slate-400 text-[15px]">
//                   Helping Indian families build, protect and grow their wealth with clarity and confidence.
//                 </p>
//               </div>

//               {/* Quick Links, Services, Contact - same as before */}
//               {/* ... */}
//             </div>

//             <div className="mt-8 text-xs text-slate-500 flex flex-col md:flex-row justify-between gap-4">
//               <p>© {new Date().getFullYear()} SecureWealth Advisory. All rights reserved.</p>
//               <p className="max-w-md">
//                 Mutual fund investments are subject to market risks. Please read all scheme related documents carefully.
//               </p>
//             </div>
//           </div>
//         </footer>
//       </main>
//     </div>
//   );
// } 

// import { useEffect, useState } from 'react';
// import { motion, useScroll, useTransform } from 'framer-motion';
// import {
//   TrendingUp, Shield, Heart, Car, Target, Wallet, CreditCard, Building2,
//   ChevronDown, Star, MessageCircle, Award, Clock, ArrowRight, AlertTriangle,
//   Leaf, Menu, X, Trophy, BarChart3, ChevronLeft, ChevronRight
// } from 'lucide-react';

// interface HomePageProps {
//   onNavigate: (page: string) => void;
// }

// const whatsappUrl = 'https://wa.me/919296566623?text=Hi%2C%20I%27m%20interested%20in%20a%20free%20financial%20consultation.';

// const navLinks = [
//   { id: 'home', label: 'Home' },
//   { id: 'about', label: 'About Me' },
//   { id: 'services', label: 'Services', isPage: true },
//   { id: 'contact', label: 'Contact', isPage: true },
// ];

// const services = [
//   { icon: TrendingUp, title: 'Mutual Fund Planning', desc: 'Curated portfolios aligned with your risk profile and long-term wealth goals.' },
//   { icon: BarChart3, title: 'SIP Guidance', desc: 'Structured SIP strategies to build disciplined, automated investments.' },
//   { icon: Leaf, title: 'Wealth Growth Strategy', desc: 'Goal-based, tax-efficient strategies to grow and protect your net worth.' },
//   { icon: Heart, title: 'Health Insurance', desc: 'Comprehensive health coverage for you and your family with cashless benefits.' },
//   { icon: Shield, title: 'Life Insurance', desc: 'Term and protection plans to secure your family’s lifestyle and future.' },
//   { icon: Car, title: 'Motor Insurance', desc: 'Car and bike insurance with hassle-free claims and reliable coverage.' },
//   { icon: Wallet, title: 'Budget Planning', desc: 'Simple, realistic budgeting frameworks to control monthly cash flow.' },
//   { icon: CreditCard, title: 'Expense Management', desc: 'Track, optimise, and reduce non-essential spending with practical steps.' },
//   { icon: AlertTriangle, title: 'Debt Clearance Strategy', desc: 'Structured repayment plans to exit high-interest debt faster and smarter.' },
//   { icon: Building2, title: 'Loan Guidance', desc: 'Support in choosing and managing home, education, or personal loans.' },
//   { icon: Clock, title: 'Retirement Planning', desc: 'Plan for a stress-free retirement with inflation-adjusted income strategies.' },
//   { icon: Target, title: 'Financial Goal Planning', desc: 'Education, marriage, home purchase, and milestone-based financial planning.' },
// ];

// const faqs = [
//   { q: 'What is SIP?', a: 'A Systematic Investment Plan (SIP) allows you to invest a fixed amount regularly into mutual funds, helping you build wealth gradually through disciplined investing.' },
//   { q: 'Why is financial planning important?', a: 'Financial planning gives structure to your money, protects your family, prepares you for emergencies, and keeps you on track for long-term goals like education and retirement.' },
//   { q: 'How does insurance help?', a: 'Insurance protects your family, health, income, and assets so that unexpected events do not derail your financial stability and long-term plans.' },
//   { q: 'Is the consultation free?', a: 'Yes, the initial consultation is completely free with no obligation.' },
//   { q: 'How do I start investing?', a: 'You can start with a simple discussion about your goals, risk profile, and time horizon.' },
// ];

// const testimonials = [
//   { name: 'Rahul Sharma', role: 'Government Employee, Nashik', text: 'Gayatri ji explained everything in very simple language. My SIPs and mutual funds are now properly planned. Feeling much more confident.' },
//   { name: 'Priya Patel', role: 'Teacher, Nashik', text: 'She helped us with life insurance and child education planning. Very patient and honest guidance. Highly recommended.' },
//   { name: 'Sanjay Verma', role: 'Business Owner, Pune', text: 'We cleared our debts and restructured our investments. The plan is practical and easy to follow.' },
//   { name: 'Neha Gupta', role: 'IT Professional, Mumbai', text: 'Got clear guidance on health insurance and retirement planning. Gayatri ji is very knowledgeable.' },
//   { name: 'Amit Singh', role: 'Shop Owner, Nashik', text: 'She reviewed all our policies and investments. Saved us money and gave peace of mind.' },
// ];

// function useScrollNav() {
//   const [scrolled, setScrolled] = useState(false);
//   useEffect(() => {
//     const handler = () => setScrolled(window.scrollY > 40);
//     handler();
//     window.addEventListener('scroll', handler);
//     return () => window.removeEventListener('scroll', handler);
//   }, []);
//   return scrolled;
// }

// function FAQItem({ q, a }: { q: string; a: string }) {
//   const [open, setOpen] = useState(false);
//   return (
//     <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white/70 backdrop-blur-sm shadow-sm">
//       <button className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-gray-50" onClick={() => setOpen(!open)}>
//         <span className="font-semibold text-slate-900">{q}</span>
//         <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} />
//       </button>
//       {open && <div className="px-6 pb-6 text-gray-600 text-[15px]">{a}</div>}
//     </div>
//   );
// }

// function TestimonialsCarousel() {
//   const [current, setCurrent] = useState(0);
//   const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
//   const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

//   return (
//     <div className="relative mt-10">
//       <div className="overflow-hidden rounded-3xl">
//         <motion.div
//           key={current}
//           initial={{ opacity: 0, x: 30 }}
//           animate={{ opacity: 1, x: 0 }}
//           className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm min-h-[200px] flex flex-col"
//         >
//           <div className="flex items-start justify-between">
//             <div className="flex items-center gap-3">
//               <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold text-sm">
//                 {testimonials[current].name.split(' ').map(n => n[0]).join('')}
//               </div>
//               <div>
//                 <p className="font-semibold text-slate-900">{testimonials[current].name}</p>
//                 <p className="text-xs text-slate-500">{testimonials[current].role}</p>
//               </div>
//             </div>
//             <div className="flex text-amber-400">
//               {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
//             </div>
//           </div>
//           <p className="mt-5 text-slate-700 leading-relaxed flex-1">“{testimonials[current].text}”</p>
//         </motion.div>
//       </div>

//       <div className="flex justify-center gap-4 mt-8">
//         <button onClick={prev} className="p-4 bg-white rounded-full shadow hover:bg-slate-50 transition border border-slate-200">
//           <ChevronLeft className="w-5 h-5" />
//         </button>
//         <button onClick={next} className="p-4 bg-white rounded-full shadow hover:bg-slate-50 transition border border-slate-200">
//           <ChevronRight className="w-5 h-5" />
//         </button>
//       </div>
//     </div>
//   );
// }

// export default function HomePage({ onNavigate }: HomePageProps) {
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const [form, setForm] = useState({
//     full_name: '', age: '', occupation: '', monthly_income: '',
//     contact_number: '', email: '', location: ''
//   });

//   const scrolled = useScrollNav();
//   const { scrollYProgress } = useScroll();
//   const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -25]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!form.full_name || !form.contact_number || !form.email) return;
//     setTimeout(() => window.open(whatsappUrl, '_blank'), 800);
//   };

//   const handleNavClick = (id: string, isPage: boolean = false) => {
//     setMobileOpen(false);

//     if (isPage) {
//       onNavigate(id);           // Let the target page handle scroll to top
//     } else {
//       // Scroll to section on same page
//       const el = document.getElementById(id);
//       if (el) {
//         const offset = 85;
//         const elementPosition = el.getBoundingClientRect().top;
//         const offsetPosition = elementPosition + window.scrollY - offset;
//         window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
//       }
//     }
//   };

//   const goToContactForm = () => {
//     onNavigate('contact');
//     // Try to scroll to form after navigation
//     setTimeout(() => {
//       const formEl = document.getElementById('contact-form');
//       if (formEl) {
//         formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
//       } else {
//         window.scrollTo({ top: 0, behavior: 'smooth' });
//       }
//     }, 500);
//   };

//   const globalSectionCtas = (
//     <div className="flex flex-wrap gap-4 justify-center mt-8">
//       <button onClick={goToContactForm} className="px-8 py-3.5 rounded-2xl bg-emerald-600 text-white font-semibold shadow-lg hover:bg-emerald-700 flex items-center gap-2 transition">
//         Book Free Consultation <ArrowRight className="w-4 h-4" />
//       </button>
//       <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 rounded-2xl border border-slate-300 bg-white text-slate-800 font-semibold hover:border-emerald-600 flex items-center gap-2 transition">
//         <MessageCircle className="w-4 h-4" /> Talk on WhatsApp
//       </a>
//     </div>
//   );

//   return (
//     <div className="bg-slate-50 text-slate-900 min-h-screen overflow-x-hidden">
//       {/* Navbar */}
//       <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-slate-200' : 'bg-transparent'}`}>
//         <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('home')}>
//             <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
//               <Leaf className="w-5 h-5 text-white" />
//             </div>
//             <div>
//               <span className="font-bold text-xl tracking-tight">Apanafinancialbuddy</span>
//             </div>
//           </div>

//           <nav className="hidden md:flex items-center gap-8">
//             {navLinks.map(link => (
//               <button 
//                 key={link.id} 
//                 onClick={() => handleNavClick(link.id, link.isPage)} 
//                 className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
//               >
//                 {link.label}
//               </button>
//             ))}
//           </nav>

//           <button onClick={goToContactForm} className="hidden md:block px-6 py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-2xl hover:bg-emerald-700 transition">
//             Book Consultation
//           </button>

//           <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
//             {mobileOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {mobileOpen && (
//           <div className="md:hidden bg-white border-t py-6 px-6 shadow-xl">
//             <div className="flex flex-col gap-6 text-lg font-medium">
//               {navLinks.map(link => (
//                 <button 
//                   key={link.id} 
//                   onClick={() => handleNavClick(link.id, link.isPage)} 
//                   className="text-left hover:text-emerald-600"
//                 >
//                   {link.label}
//                 </button>
//               ))}
//               <button onClick={goToContactForm} className="mt-4 w-full bg-emerald-600 text-white py-3.5 rounded-2xl font-semibold">
//                 Book Consultation
//               </button>
//             </div>
//           </div>
//         )}
//       </header>

//       <main className="pt-16">
//         {/* HERO */}
//         <section id="home" className="relative bg-gradient-to-br from-slate-50 via-white to-emerald-50 min-h-[90vh] flex items-center overflow-hidden">
//           {/* ... Hero content same as before ... */}
//           <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
//             <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
//               <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow text-sm font-medium">
//                 <Award className="text-amber-500" /> NISM • IRDAI Certified
//               </div>

//               <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
//                 Build a Secure Financial Future with{' '}
//                 <span className="text-emerald-600">Trusted Guidance</span>
//               </h1>

//               <p className="text-lg text-slate-600 max-w-lg">
//                 Personalised investment planning, mutual fund guidance, insurance protection, and long-term wealth strategies for Indian families and professionals.
//               </p>

//               {globalSectionCtas}
//             </motion.div>

//             <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative flex justify-center">
//               <div className="relative w-full max-w-[82%]">
//                 <motion.div animate={{ y: [0, -18, 0] }} transition={{ duration: 4.8, repeat: Infinity }} className="rounded-3xl bg-white shadow-2xl overflow-hidden border border-slate-100">
//                   <img src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260" alt="Gayatri Rajput" className="w-full h-[340px] object-cover" />
//                 </motion.div>

//                 <motion.div animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-5 w-52 text-center z-10">
//                   <p className="text-sm font-medium">“Finally, clarity on where my money is going”</p>
//                   <div className="flex justify-center mt-3 text-amber-400">
//                     {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
//                   </div>
//                 </motion.div>

//                 <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 4.5, repeat: Infinity }} className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 w-44 border border-slate-100 z-10">
//                   <p className="text-xs text-slate-500 mb-2">Portfolio Growth</p>
//                   <div className="h-16 bg-emerald-50 rounded-xl flex items-end justify-around p-2">
//                     {[45, 68, 52, 88, 95].map((h, i) => (
//                       <motion.div key={i} className="w-4 bg-emerald-500 rounded-t" animate={{ height: `${h}%` }} transition={{ duration: 2.8, repeat: Infinity }} />
//                     ))}
//                   </div>
//                 </motion.div>
//               </div>
//             </motion.div>
//           </div>
//         </section>

//         {/* ABOUT ME */}
//         <section id="about" className="py-20 bg-white">
//           <div className="max-w-7xl mx-auto px-6">
//             <div className="grid lg:grid-cols-2 gap-16 items-center">
//               <div>
//                 <h2 className="text-4xl font-bold">About Gayatri Rajput</h2>
//                 <p className="mt-6 text-lg text-slate-600">
//                   NISM Certified SEBI Financial Mutual Fund Distributor and IRDAI POSP Insurance Agent with over 12 years of experience helping families achieve financial stability.
//                 </p>
//                 <div className="mt-10 grid grid-cols-2 gap-6">
//                   <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
//                     <Trophy className="w-8 h-8 text-emerald-600 mb-3" />
//                     <p className="font-semibold">NISM • SEBI Registered</p>
//                     <p className="text-sm text-slate-600 mt-1">Mutual Fund Distributor</p>
//                   </div>
//                   <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
//                     <Award className="w-8 h-8 text-emerald-600 mb-3" />
//                     <p className="font-semibold">IRDAI Licensed</p>
//                     <p className="text-sm text-slate-600 mt-1">Life &amp; Health Insurance Advisor</p>
//                   </div>
//                 </div>
//                 {globalSectionCtas}
//               </div>

//               <div className="flex justify-center">
//                 <motion.div whileHover={{ scale: 1.02 }} className="relative max-w-[60%]">
//                   <img src="https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Gayatri Rajput" className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/5]" />
//                 </motion.div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* SERVICES SECTION */}
//         <section id="services" className="py-20 bg-slate-50">
//           <div className="max-w-7xl mx-auto px-6">
//             <div className="text-center max-w-2xl mx-auto">
//               <h2 className="text-4xl font-bold">Clarity, Protection & Growth for Your Money</h2>
//               <p className="mt-4 text-slate-600">From mutual funds and SIPs to insurance and long-term wealth strategies, you get a single trusted partner for your entire financial journey.</p>
//             </div>

//             <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {services.map((service, i) => (
//                 <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl p-8 border border-slate-100 hover:shadow-xl transition-all">
//                   <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center mb-6">
//                     <service.icon className="w-7 h-7 text-emerald-400" />
//                   </div>
//                   <h3 className="text-xl font-semibold">{service.title}</h3>
//                   <p className="mt-3 text-slate-600">{service.desc}</p>
//                 </motion.div>
//               ))}
//             </div>
//             <div className="mt-16 flex justify-center">{globalSectionCtas}</div>
//           </div>
//         </section>

//         {/* FINANCIAL STRESS SECTION */}
//         <section className="py-20 bg-white">
//           <div className="max-w-7xl mx-auto px-6">
//             <div className="grid lg:grid-cols-2 gap-12 items-start">
//               <div>
//                 <h2 className="text-4xl font-bold">From Financial Stress to Structured Stability</h2>
//                 <p className="mt-6 text-slate-600">Many families struggle with scattered finances, rising debt, and lack of protection. We help you move from uncertainty to clarity.</p>
//                 <div className="mt-10 space-y-8">
//                   {[
//                     { icon: Wallet, text: 'No savings discipline and irregular investments.' },
//                     { icon: CreditCard, text: 'Increasing credit card and loan EMI burden.' },
//                     { icon: Shield, text: 'No life or health insurance protection for the family.' },
//                     { icon: TrendingUp, text: 'Random, unplanned investments based on tips or trends.' },
//                     { icon: Clock, text: 'No clear retirement, education, or long-term financial plan.' },
//                   ].map((item, i) => (
//                     <div key={i} className="flex gap-5">
//                       <div className="mt-1 w-10 h-10 rounded-2xl bg-rose-50 flex items-center justify-center flex-shrink-0">
//                         <item.icon className="w-5 h-5 text-rose-600" />
//                       </div>
//                       <p className="text-slate-700 pt-2">{item.text}</p>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="mt-12">{globalSectionCtas}</div>
//               </div>

//               <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} className="lg:pt-8">
//                 <div className="bg-slate-900 text-white rounded-3xl overflow-hidden">
//                   <img src="https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=1260" alt="Financial Success" className="w-full h-64 object-cover opacity-80" />
//                   <div className="p-8">
//                     <h3 className="uppercase text-emerald-400 text-sm font-semibold">Our Approach</h3>
//                     <p className="text-2xl mt-3">A simple, practical plan that balances growth, protection, and peace of mind.</p>
//                   </div>
//                 </div>
//               </motion.div>
//             </div>
//           </div>
//         </section>

//         {/* TESTIMONIALS */}
//         <section className="py-20 bg-slate-50">
//           <div className="max-w-7xl mx-auto px-6">
//             <h2 className="text-4xl font-bold text-center">Stories From Our Clients</h2>
//             <p className="text-center text-slate-600 mt-3">Real people. Real results.</p>
//             <TestimonialsCarousel />
//             <div className="mt-12 flex justify-center">{globalSectionCtas}</div>
//           </div>
//         </section>

//         {/* CONTACT FORM */}
//         <section id="contact" className="py-20 bg-white">
//           <div id="contact-form" className="max-w-4xl mx-auto px-6">
//             <h2 className="text-4xl font-bold text-center">Share Your Details to Start Your Plan</h2>
//             <p className="text-center text-slate-600 mt-3">Let’s build your financial future together</p>

//             <form onSubmit={handleSubmit} className="mt-12 bg-slate-50 p-10 rounded-3xl">
//               <div className="grid md:grid-cols-2 gap-6">
//                 <input type="text" placeholder="Full Name *" required className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.full_name} onChange={e => setForm({...form, full_name: e.target.value})} />
//                 <input type="number" placeholder="Age" className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.age} onChange={e => setForm({...form, age: e.target.value})} />
//                 <input type="text" placeholder="Occupation" className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.occupation} onChange={e => setForm({...form, occupation: e.target.value})} />
//                 <input type="text" placeholder="Monthly Income (₹)" className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.monthly_income} onChange={e => setForm({...form, monthly_income: e.target.value})} />
//                 <input type="tel" placeholder="Contact Number *" required className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.contact_number} onChange={e => setForm({...form, contact_number: e.target.value})} />
//                 <input type="email" placeholder="Email ID *" required className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
//                 <input type="text" placeholder="City / Location" className="p-4 rounded-2xl border focus:border-emerald-500 outline-none md:col-span-2" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
//               </div>
//               <button type="submit" className="mt-8 w-full bg-emerald-600 text-white py-4 rounded-2xl font-semibold text-lg hover:bg-emerald-700 transition">Submit & Get Connected</button>
//             </form>
//           </div>
//         </section>

//         {/* FAQ */}
//         <section className="py-20 bg-slate-50">
//           <div className="max-w-4xl mx-auto px-6">
//             <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
//             <div className="space-y-4">
//               {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
//             </div>
//           </div>
//         </section>

//         {/* Footer */}
//         <footer className="bg-slate-900 text-slate-300 py-16">
//           <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
//             <div>
//               <div className="flex items-center gap-3 text-white mb-4">
//                 <Leaf className="w-8 h-8 text-emerald-500" />
//                 <span className="text-2xl font-bold">Apanafinancialbuddy</span>
//               </div>
//               <p className="text-sm">Professional financial advisory by Gayatri Rajput helping families in Nashik & Maharashtra build, protect and grow their wealth.</p>
//             </div>

//             <div>
//               <h4 className="font-semibold text-white mb-4">Quick Links</h4>
//               <ul className="space-y-2 text-sm">
//                 {navLinks.map(l => <li key={l.id}><button onClick={() => handleNavClick(l.id, l.isPage)} className="hover:text-white">{l.label}</button></li>)}
//               </ul>
//             </div>

//             <div>
//               <h4 className="font-semibold text-white mb-4">Services</h4>
//               <ul className="space-y-2 text-sm">
//                 <li>Mutual Funds & SIPs</li>
//                 <li>Life & Health Insurance</li>
//                 <li>Retirement Planning</li>
//                 <li>Debt Management</li>
//               </ul>
//             </div>

//             <div>
//               <h4 className="font-semibold text-white mb-4">Contact</h4>
//               <p className="text-sm">5064, SSRF Mall, Beside City Centre Mall,<br />New Nashik, Maharashtra 422008</p>
//               <p className="text-sm mt-3">+91 92965 66623</p>
//               <a href="mailto:giraserohansing@gmail.com" className="text-emerald-400 hover:underline block mt-1">giraserohansing@gmail.com</a>
//               <a href={whatsappUrl} target="_blank" className="text-emerald-400 hover:underline block mt-3">Chat on WhatsApp</a>
//             </div>
//           </div>

//           <div className="text-center text-xs text-slate-500 mt-16 border-t border-slate-800 pt-8">
//             © {new Date().getFullYear()} Apanafinancialbuddy. All Rights Reserved.<br />
//             Mutual Fund investments are subject to market risks. Please read all scheme-related documents carefully.
//           </div>
//         </footer>
//       </main>
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  TrendingUp, Shield, Heart, Car, Target, Wallet, CreditCard, Building2,
  ChevronDown, Star, MessageCircle, Award, Clock, ArrowRight, AlertTriangle,
  Leaf, Trophy, BarChart3, ChevronLeft, ChevronRight,
  Users, Heart as HeartIcon, UserCheck, TrendingUp as GrowthIcon, X
} from 'lucide-react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const whatsappUrl = 'https://wa.me/919296566623?text=Hi%2C%20I%27m%20interested%20in%20a%20free%20financial%20consultation.';

const services = [
  { icon: TrendingUp, title: 'Mutual Fund Planning', desc: 'Curated portfolios aligned with your risk profile and long-term wealth goals.' },
  { icon: BarChart3, title: 'SIP Guidance', desc: 'Structured SIP strategies to build disciplined, automated investments.' },
  { icon: Leaf, title: 'Wealth Growth Strategy', desc: 'Goal-based, tax-efficient strategies to grow and protect your net worth.' },
  { icon: Heart, title: 'Health Insurance', desc: 'Comprehensive health coverage for you and your family with cashless benefits.' },
  { icon: Shield, title: 'Life Insurance', desc: 'Term and protection plans to secure your family’s lifestyle and future.' },
  { icon: Car, title: 'Motor Insurance', desc: 'Car and bike insurance with hassle-free claims and reliable coverage.' },
  { icon: Wallet, title: 'Budget Planning', desc: 'Simple, realistic budgeting frameworks to control monthly cash flow.' },
  { icon: CreditCard, title: 'Expense Management', desc: 'Track, optimise, and reduce non-essential spending with practical steps.' },
  { icon: AlertTriangle, title: 'Debt Clearance Strategy', desc: 'Structured repayment plans to exit high-interest debt faster and smarter.' },
  { icon: Building2, title: 'Loan Guidance', desc: 'Support in choosing and managing home, education, or personal loans.' },
  { icon: Clock, title: 'Retirement Planning', desc: 'Plan for a stress-free retirement with inflation-adjusted income strategies.' },
  { icon: Target, title: 'Financial Goal Planning', desc: 'Education, marriage, home purchase, and milestone-based financial planning.' },
];

const faqs = [
  { q: 'What is SIP?', a: 'A Systematic Investment Plan (SIP) allows you to invest a fixed amount regularly into mutual funds, helping you build wealth gradually through disciplined investing.' },
  { q: 'Why is financial planning important?', a: 'Financial planning gives structure to your money, protects your family, prepares you for emergencies, and keeps you on track for long-term goals like education and retirement.' },
  { q: 'How does insurance help?', a: 'Insurance protects your family, health, income, and assets so that unexpected events do not derail your financial stability and long-term plans.' },
  { q: 'Is the consultation free?', a: 'Yes, the initial consultation is completely free with no obligation.' },
  { q: 'How do I start investing?', a: 'You can start with a simple discussion about your goals, risk profile, and time horizon.' },
];

const testimonials = [
  { name: 'Rahul Sharma', role: 'Government Employee, Nashik', text: 'Apanafinancialbuddy helped me plan my SIPs and mutual funds properly. Feeling much more confident about my future.' },
  { name: 'Priya Patel', role: 'Teacher, Nashik', text: 'Apanafinancialbuddy guided us with life insurance and child education planning. Very patient and honest guidance.' },
  { name: 'Sanjay Verma', role: 'Business Owner, Pune', text: 'Apanafinancialbuddy helped us clear our debts and restructure investments. The plan is practical and easy to follow.' },
  { name: 'Neha Gupta', role: 'IT Professional, Mumbai', text: 'Apanafinancialbuddy gave clear guidance on health insurance and retirement planning. Highly knowledgeable.' },
  { name: 'Amit Singh', role: 'Shop Owner, Nashik', text: 'Apanafinancialbuddy reviewed all our policies and investments. Saved us money and gave peace of mind.' },
];

const realityCards = [
  { icon: Users, title: "If your income stopped tomorrow, how long could your family manage?", desc: "Many families underestimate the importance of financial protection until an emergency happens.", cta: "Protect Your Family" },
  { icon: HeartIcon, title: "What if a medical emergency happened next month?", desc: "A single health emergency can impact years of savings without proper insurance coverage.", cta: "Explore Health Protection" },
  { icon: UserCheck, title: "Who will support your family's dreams if you're not there?", desc: "Life insurance is not about you. It is about protecting the people who depend on you.", cta: "Secure Their Future" },
  { icon: GrowthIcon, title: "Will your retirement savings support your future lifestyle?", desc: "Small investments made today can create financial freedom tomorrow.", cta: "Start Retirement Planning" },
];

const floatingStories = [
  { emoji: "💡", text: "Rahul started investing ₹2,000/month at age 25. Today he is on track to build significant long-term wealth.", btn: "Learn More" },
  { emoji: "🏥", text: "One medical emergency can impact years of savings. Health insurance protects your family's finances.", btn: "Get Protected" },
  { emoji: "👨‍👩‍👧", text: "A term insurance policy can secure your family's future even when you're not around.", btn: "Know More" },
  { emoji: "📈", text: "Small SIP investments today can create financial freedom tomorrow.", btn: "Start Investing" },
];

function useScrollNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    handler();
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return scrolled;
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white/70 backdrop-blur-sm shadow-sm">
      <button className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-gray-50" onClick={() => setOpen(!open)}>
        <span className="font-semibold text-slate-900">{q}</span>
        <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-6 pb-6 text-gray-600 text-[15px]">{a}</div>}
    </div>
  );
}

function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="relative mt-10">
      <div className="overflow-hidden rounded-3xl">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm min-h-[200px] flex flex-col"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold text-sm">
                {testimonials[current].name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-semibold text-slate-900">{testimonials[current].name}</p>
                <p className="text-xs text-slate-500">{testimonials[current].role}</p>
              </div>
            </div>
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
          </div>
          <p className="mt-5 text-slate-700 leading-relaxed flex-1">“{testimonials[current].text}”</p>
        </motion.div>
      </div>

      <div className="flex justify-center gap-4 mt-8">
        <button onClick={prev} className="p-4 bg-white rounded-full shadow hover:bg-slate-50 transition border border-slate-200">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={next} className="p-4 bg-white rounded-full shadow hover:bg-slate-50 transition border border-slate-200">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default function HomePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [showPopup, setShowPopup] = useState(false);
  const [currentStory, setCurrentStory] = useState(0);
  const [showFloatingCard, setShowFloatingCard] = useState(true);

  const [form, setForm] = useState({
    full_name: '', age: '', occupation: '', monthly_income: '',
    contact_number: '', email: '', location: ''
  });

  const scrolled = useScrollNav();
  const { scrollYProgress } = useScroll();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name || !form.contact_number || !form.email) return;
    setTimeout(() => window.open(whatsappUrl, '_blank'), 800);
  };

  const goToContactForm = () => onNavigate('contact');

  const globalSectionCtas = (
    <div className="flex flex-wrap gap-4 justify-center mt-8">
      <button onClick={goToContactForm} className="px-8 py-3.5 rounded-2xl bg-emerald-600 text-white font-semibold shadow-lg hover:bg-emerald-700 flex items-center gap-2 transition">
        Book Free Consultation <ArrowRight className="w-4 h-4" />
      </button>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 rounded-2xl border border-slate-300 bg-white text-slate-800 font-semibold hover:border-emerald-600 flex items-center gap-2 transition">
        <MessageCircle className="w-4 h-4" /> Talk on WhatsApp
      </a>
    </div>
  );

  // Exit Intent Popup
  useEffect(() => {
    if (localStorage.getItem('hasSeenExitPopup')) return;
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 10) {
        setShowPopup(true);
        localStorage.setItem('hasSeenExitPopup', 'true');
      }
    };
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.75) {
        setTimeout(() => setShowPopup(true), 20000);
        localStorage.setItem('hasSeenExitPopup', 'true');
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Floating Stories Rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStory(prev => (prev + 1) % floatingStories.length);
    }, 20000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen overflow-x-hidden">
      <Navbar currentPage="home" onNavigate={onNavigate} />

      <main className="pt-16">
        {/* HERO SECTION */}
        <section id="home" className="relative bg-gradient-to-br from-slate-50 via-white to-emerald-50 min-h-[90vh] flex items-center overflow-hidden pt-6">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow text-sm font-medium">
                <Award className="text-amber-500" /> NISM • IRDAI Certified
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                Build a Secure Financial Future with{' '}
                <span className="text-emerald-600">Trusted Guidance</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-lg">
                Personalised investment planning, mutual fund guidance, insurance protection, and long-term wealth strategies by Gayatri Rajput.
              </p>
              {globalSectionCtas}
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative flex justify-center">
              <div className="relative w-full max-w-[82%]">
                <motion.div animate={{ y: [0, -18, 0] }} transition={{ duration: 4.8, repeat: Infinity }} className="rounded-3xl bg-white shadow-2xl overflow-hidden border border-slate-100">
                  <img src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260" alt="Gayatri Rajput" className="w-full h-[340px] object-cover" />
                </motion.div>

                <motion.div animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-5 w-52 text-center z-10 md:w-52">
                  <p className="text-sm font-medium">“Finally, clarity on where my money is going”</p>
                  <div className="flex justify-center mt-3 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                </motion.div>

                <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 4.5, repeat: Infinity }} className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 w-44 border border-slate-100 z-10 md:w-44">
                  <p className="text-xs text-slate-500 mb-2">Portfolio Growth</p>
                  <div className="h-16 bg-emerald-50 rounded-xl flex items-end justify-around p-2">
                    {[45, 68, 52, 88, 95].map((h, i) => (
                      <motion.div key={i} className="w-4 bg-emerald-500 rounded-t" animate={{ height: `${h}%` }} transition={{ duration: 2.8, repeat: Infinity }} />
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT US SECTION - New */}
        <section id="about" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold">About Apanafinancialbuddy</h2>
                <p className="mt-6 text-lg text-slate-600">
                  Apanafinancialbuddy is a family-run financial advisory firm founded by Gayatri Rajput. With over 12 years of experience, we provide honest, transparent, and personalized financial guidance to families in Nashik and across Maharashtra.
                </p>
                <div className="mt-8">
                  <p className="font-semibold text-emerald-700">Gayatri Rajput</p>
                  <p className="text-slate-600">Founder &amp; Certified Financial Advisor</p>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-6">
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <Trophy className="w-8 h-8 text-emerald-600 mb-3" />
                    <p className="font-semibold">NISM • SEBI Registered</p>
                    <p className="text-sm text-slate-600 mt-1">Mutual Fund Distributor</p>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <Award className="w-8 h-8 text-emerald-600 mb-3" />
                    <p className="font-semibold">IRDAI Licensed</p>
                    <p className="text-sm text-slate-600 mt-1">Life &amp; Health Insurance Advisor</p>
                  </div>
                </div>
                {globalSectionCtas}
              </div>
              <div className="flex justify-center">
                <motion.div whileHover={{ scale: 1.02 }} className="relative max-w-[80%] md:max-w-[65%]">
                  <img src="https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Gayatri Rajput" className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/5]" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>


        {/* SERVICES SECTION */}
        <section id="services" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-4xl font-bold">Clarity, Protection & Growth for Your Money</h2>
              <p className="mt-4 text-slate-600">From mutual funds and SIPs to insurance and long-term wealth strategies, you get a single trusted partner for your entire financial journey.</p>
            </div>
            <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl p-8 border border-slate-100 hover:shadow-xl transition-all">
                  <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-slate-600">{service.desc}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-16 flex justify-center">{globalSectionCtas}</div>
          </div>
        </section>

        {/* FINANCIAL REALITY CHECK SECTION */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-bold">What Happens If Life Doesn't Go As Planned?</h2>
              <p className="mt-4 text-slate-600 text-lg">Financial planning is not just about growing wealth. It is about protecting your family, preparing for uncertainty, and securing your future.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {realityCards.map((card, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -8 }} className="bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-2xl hover:border-emerald-200 transition-all">
                  <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
                    <card.icon className="w-7 h-7 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-xl leading-tight mb-3">{card.title}</h3>
                  <p className="text-slate-600 mb-8">{card.desc}</p>
                  <button onClick={goToContactForm} className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-semibold transition">
                    {card.cta}
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FINANCIAL STRESS SECTION */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-4xl font-bold">From Financial Stress to Structured Stability</h2>
                <p className="mt-6 text-slate-600">Many families struggle with scattered finances, rising debt, and lack of protection. We help you move from uncertainty to clarity.</p>
                <div className="mt-10 space-y-8">
                  {[
                    { icon: Wallet, text: 'No savings discipline and irregular investments.' },
                    { icon: CreditCard, text: 'Increasing credit card and loan EMI burden.' },
                    { icon: Shield, text: 'No life or health insurance protection for the family.' },
                    { icon: TrendingUp, text: 'Random, unplanned investments based on tips or trends.' },
                    { icon: Clock, text: 'No clear retirement, education, or long-term financial plan.' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-5">
                      <div className="mt-1 w-10 h-10 rounded-2xl bg-rose-50 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-rose-600" />
                      </div>
                      <p className="text-slate-700 pt-2">{item.text}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-12">{globalSectionCtas}</div>
              </div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} className="lg:pt-8">
                <div className="bg-slate-900 text-white rounded-3xl overflow-hidden">
                  <img src="https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=1260" alt="Financial Success" className="w-full h-64 object-cover opacity-80" />
                  <div className="p-8">
                    <h3 className="uppercase text-emerald-400 text-sm font-semibold">Our Approach</h3>
                    <p className="text-2xl mt-3">A simple, practical plan that balances growth, protection, and peace of mind.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

      {/* CERTIFICATES SECTION - New */}
        <section className="py-20 bg-green-50">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-2">Our Certifications</h2>
            <p className="text-slate-600 mb-8">Certified &amp; Regulated for your trust and safety</p>
            <div className="flex justify-center">
              <motion.img 
                src="https://raw.githubusercontent.com/uday-kiran-palepu/Website-Images/refs/heads/main/life-insurence/WhatsApp%20Image%202026-07-03%20at%2016.14.23.jpeg" 
                alt="Certification" 
                className="rounded-2xl shadow-xl max-w-full md:max-w-[20%] border border-slate-200" 
              />
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center">Stories From Our Clients</h2>
            <p className="text-center text-slate-600 mt-3">Real people. Real results.</p>
            <TestimonialsCarousel />
            <div className="mt-12 flex justify-center">{globalSectionCtas}</div>
          </div>
        </section>

        {/* CONTACT FORM */}
        <section id="contact" className="py-20 bg-white">
          <div id="contact-form" className="max-w-4xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center">Share Your Details to Start Your Plan</h2>
            <p className="text-center text-slate-600 mt-3">Let’s build your financial future together</p>
            <form onSubmit={handleSubmit} className="mt-12 bg-slate-50 p-10 rounded-3xl">
              <div className="grid md:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name *" required className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.full_name} onChange={e => setForm({...form, full_name: e.target.value})} />
                <input type="number" placeholder="Age" className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.age} onChange={e => setForm({...form, age: e.target.value})} />
                <input type="text" placeholder="Occupation" className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.occupation} onChange={e => setForm({...form, occupation: e.target.value})} />
                <input type="text" placeholder="Monthly Income (₹)" className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.monthly_income} onChange={e => setForm({...form, monthly_income: e.target.value})} />
                <input type="tel" placeholder="Contact Number *" required className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.contact_number} onChange={e => setForm({...form, contact_number: e.target.value})} />
                <input type="email" placeholder="Email ID *" required className="p-4 rounded-2xl border focus:border-emerald-500 outline-none" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                <input type="text" placeholder="City / Location" className="p-4 rounded-2xl border focus:border-emerald-500 outline-none md:col-span-2" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
              </div>
              <button type="submit" className="mt-8 w-full bg-emerald-600 text-white py-4 rounded-2xl font-semibold text-lg hover:bg-emerald-700 transition">Submit & Get Connected</button>
            </form>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
            </div>
          </div>
        </section>
      </main>

      {/* Floating Story Cards */}
      <AnimatePresence>
        {showFloatingCard && (
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 60 }} className="fixed bottom-24 right-6 z-40 w-80 hidden lg:block">
            <div className="bg-white rounded-3xl shadow-xl p-5 border border-slate-100">
              <div className="flex justify-between items-start mb-3">
                <span className="text-3xl">{floatingStories[currentStory].emoji}</span>
                <button onClick={() => setShowFloatingCard(false)}><X size={18} /></button>
              </div>
              <p className="text-sm text-slate-700 mb-4">{floatingStories[currentStory].text}</p>
              <button onClick={goToContactForm} className="text-emerald-600 text-sm font-semibold hover:text-emerald-700">{floatingStories[currentStory].btn} →</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exit Intent Popup */}
      <AnimatePresence>
        {showPopup && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-3xl max-w-md w-full p-8 relative">
              <button onClick={() => setShowPopup(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X size={26} /></button>
              <div className="text-center">
                <Shield className="mx-auto w-16 h-16 text-emerald-600 mb-6" />
                <h3 className="text-2xl font-bold mb-2">Before You Leave...</h3>
                <p className="text-slate-600">Are you financially prepared for unexpected events and family security?</p>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <button onClick={goToContactForm} className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-semibold">Book Free Consultation</button>
                <a href={whatsappUrl} target="_blank" className="w-full py-4 border border-slate-300 text-center rounded-2xl font-semibold">Talk on WhatsApp</a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}