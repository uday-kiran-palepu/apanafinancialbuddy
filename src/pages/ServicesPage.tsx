// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import {
//   TrendingUp, Shield, Heart, Car, Target, Wallet, CreditCard, Building2,
//   CheckCircle2, ArrowRight, MessageCircle, Phone, Leaf, BarChart3, Star
// } from 'lucide-react';

// interface ServicesPageProps {
//   onNavigate: (page: string) => void;
// }

// const whatsappUrl = 'https://wa.me/919999999999?text=Hi%2C%20I%27m%20interested%20in%20your%20services.%20Can%20we%20discuss?';

// const serviceDetails = [
//   {
//     id: 'investments',
//     icon: TrendingUp,
//     title: 'Investment Planning',
//     subtitle: 'Grow your wealth systematically',
//     image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=700',
//     description: "Smart investing isn't about chasing returns — it's about building a disciplined strategy aligned with your goals and risk tolerance.",
//     services: ['Mutual Fund Portfolio Construction', 'SIP Planning (₹500/month onwards)', 'ELSS Tax-saving Investments', 'Goal-based Portfolio Management', 'Portfolio Review & Rebalancing'],
//     benefits: ['Professional management without high fees', 'Tax-efficient investing', 'Regular performance tracking'],
//   },
//   {
//     id: 'insurance',
//     icon: Shield,
//     title: 'Insurance Planning',
//     subtitle: 'Protect what matters most',
//     image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=700',
//     description: "The right insurance ensures that one unexpected event doesn't wipe out years of hard work.",
//     services: ['Term Life Insurance (₹1Cr+ cover)', 'Health Insurance & Family Floater', 'Critical Illness Cover', 'Motor Insurance', 'Personal Accident Insurance'],
//     benefits: ['Comprehensive family protection', 'Claim assistance', 'Annual policy review'],
//   },
//   {
//     id: 'wealth',
//     icon: Leaf,
//     title: 'Retirement & Wealth Planning',
//     subtitle: 'Secure your golden years',
//     image: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=700',
//     description: "Retirement is a financial number. We help you calculate it and build a clear roadmap to achieve it.",
//     services: ['Retirement Corpus Calculation', 'NPS & EPF Optimisation', 'Child Education Planning', 'Home Purchase Planning'],
//     benefits: ['Inflation-adjusted projections', 'Tax-efficient strategies', 'Peace of mind'],
//   },
//   {
//     id: 'financial-health',
//     icon: BarChart3,
//     title: 'Financial Health & Debt Management',
//     subtitle: 'Take full control of your money',
//     image: 'https://images.pexels.com/photos/7681456/pexels-photo-7681456.jpeg?auto=compress&cs=tinysrgb&w=700',
//     description: 'We help you reduce financial stress through better budgeting, faster debt repayment, and smart cash flow management.',
//     services: ['Monthly Budget Planning', 'Debt Consolidation Strategy', 'Emergency Fund Creation', 'Financial Health Assessment'],
//     benefits: ['Faster debt freedom', 'Better cash flow', 'Reduced financial anxiety'],
//   },
// ];

// export default function ServicesPage({ onNavigate }: ServicesPageProps) {
//   const [activeService, setActiveService] = useState(0);

//   return (
//     <div className="bg-[#0A0F1C] text-white">
//       {/* Hero */}
//       <section className="pt-32 pb-20 bg-gradient-to-br from-[#0A0F1C] via-[#111827] to-[#1E2937]">
//         <div className="max-w-5xl mx-auto px-6 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <span className="inline-block px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full text-sm font-semibold mb-6">
//               OUR SERVICES
//             </span>
//             <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
//               Complete Financial Solutions<br />
//               <span className="bg-gradient-to-r from-amber-400 to-cyan-400 bg-clip-text text-transparent">Under One Roof</span>
//             </h1>
//             <p className="text-xl text-gray-400 max-w-2xl mx-auto">
//               From investments to insurance and retirement — expert guidance for every stage of your financial life.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Services */}
//       <div className="max-w-7xl mx-auto px-6 py-20">
//         {serviceDetails.map((service, index) => (
//           <motion.section
//             key={service.id}
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: index * 0.1 }}
//             className="mb-24 last:mb-0"
//           >
//             <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''}`}>
//               {/* Image */}
//               <div className="relative rounded-3xl overflow-hidden shadow-2xl">
//                 <img
//                   src={service.image}
//                   alt={service.title}
//                   className="w-full h-[380px] lg:h-[460px] object-cover"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
//               </div>

//               {/* Content */}
//               <div className="space-y-8">
//                 <div className="flex items-center gap-4">
//                   <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center">
//                     <service.icon className="w-8 h-8 text-amber-400" />
//                   </div>
//                   <div>
//                     <h2 className="text-4xl font-bold">{service.title}</h2>
//                     <p className="text-amber-400 font-medium">{service.subtitle}</p>
//                   </div>
//                 </div>

//                 <p className="text-gray-400 text-lg leading-relaxed">
//                   {service.description}
//                 </p>

//                 <div className="grid md:grid-cols-2 gap-8">
//                   <div>
//                     <h4 className="text-amber-400 uppercase text-sm font-semibold tracking-widest mb-4">What’s Included</h4>
//                     <ul className="space-y-3">
//                       {service.services.map((item, i) => (
//                         <li key={i} className="flex items-start gap-3 text-gray-300">
//                           <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
//                           {item}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>

//                   <div>
//                     <h4 className="text-amber-400 uppercase text-sm font-semibold tracking-widest mb-4">Key Benefits</h4>
//                     <ul className="space-y-3">
//                       {service.benefits.map((benefit, i) => (
//                         <li key={i} className="flex items-start gap-3 text-gray-300">
//                           <Star className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
//                           {benefit}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>

//                 <div className="flex flex-wrap gap-4 pt-6">
//                   <button
//                     onClick={() => onNavigate('contact')}
//                     className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-2xl transition-all flex items-center gap-3"
//                   >
//                     Get Personalized Plan
//                     <ArrowRight className="w-5 h-5" />
//                   </button>

//                   <a
//                     href={whatsappUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="px-8 py-4 border border-white/30 hover:border-white/60 rounded-2xl font-semibold flex items-center gap-3 transition-all"
//                   >
//                     <MessageCircle className="w-5 h-5" />
//                     Discuss on WhatsApp
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </motion.section>
//         ))}
//       </div>

//       {/* Why Choose Us */}
//       <section className="py-20 bg-[#111827]">
//         <div className="max-w-6xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold mb-4">Why Choose Me as Your Advisor?</h2>
//             <p className="text-gray-400 text-lg">Experience, integrity, and a client-first approach</p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               { icon: Shield, title: 'Fully Certified', desc: 'AMFI & IRDAI Licensed Advisor' },
//               { icon: Star, title: 'Unbiased Advice', desc: 'No hidden commissions or pressure' },
//               { icon: Target, title: 'Goal Focused', desc: 'Every recommendation serves your goals' },
//               { icon: Heart, title: 'Long-term Partnership', desc: 'Ongoing support beyond just sales' },
//             ].map(({ icon: Icon, title, desc }) => (
//               <motion.div
//                 key={title}
//                 whileHover={{ y: -8 }}
//                 className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-amber-500/30 transition-all"
//               >
//                 <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6">
//                   <Icon className="w-8 h-8 text-amber-400" />
//                 </div>
//                 <h3 className="text-xl font-semibold mb-3">{title}</h3>
//                 <p className="text-gray-400">{desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Final CTA */}
//       <section className="py-24 bg-gradient-to-br from-amber-500 to-cyan-500 text-black">
//         <div className="max-w-4xl mx-auto px-6 text-center">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6">
//             Ready to Secure Your Financial Future?
//           </h2>
//           <p className="text-xl mb-10 opacity-90">
//             Book your free consultation today and take the first step toward financial clarity and confidence.
//           </p>
//           <div className="flex justify-center gap-5 flex-wrap">
//             <button
//               onClick={() => onNavigate('contact')}
//               className="px-10 py-5 bg-black text-white font-semibold rounded-2xl text-lg hover:bg-gray-900 transition-all"
//             >
//               Book Free Consultation
//             </button>
//             <a
//               href={whatsappUrl}
//               target="_blank"
//               className="px-10 py-5 border-2 border-black font-semibold rounded-2xl text-lg hover:bg-black hover:text-white transition-all"
//             >
//               💬 Chat on WhatsApp
//             </a>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  TrendingUp, Shield, Heart, Car, Target, Wallet, CreditCard, Building2,
  CheckCircle2, ArrowRight, MessageCircle, Leaf, BarChart3, Star, Award, Users,
  X, Calendar
} from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

const whatsappUrl = 'https://wa.me/919296566623?text=Hi%2C%20I%27m%20interested%20in%20your%20services.%20Can%20we%20discuss?';

const serviceDetails = [
  {
    id: 'investments',
    icon: TrendingUp,
    title: 'Investment Planning',
    subtitle: 'Grow your wealth systematically',
    image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: "Smart investing isn't about chasing returns — it's about building a disciplined strategy aligned with your goals and risk tolerance.",
    services: ['Mutual Fund Portfolio Construction', 'SIP Planning (₹500/month onwards)', 'ELSS Tax-saving Investments', 'Goal-based Portfolio Management', 'Portfolio Review & Rebalancing'],
    benefits: ['Professional management without high fees', 'Tax-efficient investing', 'Regular performance tracking'],
  },
  {
    id: 'insurance',
    icon: Shield,
    title: 'Insurance Planning',
    subtitle: 'Protect what matters most',
    image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: "The right insurance ensures that one unexpected event doesn't wipe out years of hard work.",
    services: ['Term Life Insurance (₹1Cr+ cover)', 'Health Insurance & Family Floater', 'Critical Illness Cover', 'Motor Insurance', 'Personal Accident Insurance'],
    benefits: ['Comprehensive family protection', 'Claim assistance', 'Annual policy review'],
  },
  {
    id: 'wealth',
    icon: Leaf,
    title: 'Retirement & Wealth Planning',
    subtitle: 'Secure your golden years',
    image: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: "Retirement is a financial number. We help you calculate it and build a clear roadmap to achieve it.",
    services: ['Retirement Corpus Calculation', 'NPS & EPF Optimisation', 'Child Education Planning', 'Home Purchase Planning'],
    benefits: ['Inflation-adjusted projections', 'Tax-efficient strategies', 'Peace of mind'],
  },
  {
    id: 'financial-health',
    icon: BarChart3,
    title: 'Financial Health & Debt Management',
    subtitle: 'Take full control of your money',
    image: 'https://images.pexels.com/photos/7681456/pexels-photo-7681456.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'We help you reduce financial stress through better budgeting, faster debt repayment, and smart cash flow management.',
    services: ['Monthly Budget Planning', 'Debt Consolidation Strategy', 'Emergency Fund Creation', 'Financial Health Assessment'],
    benefits: ['Faster debt freedom', 'Better cash flow', 'Reduced financial anxiety'],
  },
];

const floatingStories = [
  { emoji: "💡", text: "Rahul started investing ₹2,000/month at age 25. Today he is on track to build significant long-term wealth.", btn: "Learn More" },
  { emoji: "🏥", text: "One medical emergency can impact years of savings. Health insurance protects your family's finances.", btn: "Get Protected" },
  { emoji: "👨‍👩‍👧", text: "A term insurance policy can secure your family's future even when you're not around.", btn: "Know More" },
  { emoji: "📈", text: "Small SIP investments today can create financial freedom tomorrow.", btn: "Start Investing" },
];

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1800;
    const increment = Math.ceil(end / (duration / 30));
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else setCount(start);
    }, 30);
    return () => clearInterval(timer);
  }, [end]);
  return <span className="text-5xl font-bold text-emerald-600">{count}{suffix}</span>;
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [showPopup, setShowPopup] = useState(false);
  const [currentStory, setCurrentStory] = useState(0);
  const [showFloatingCard, setShowFloatingCard] = useState(true);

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
        setTimeout(() => {
          setShowPopup(true);
          localStorage.setItem('hasSeenExitPopup', 'true');
        }, 20000);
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

  const goToContactForm = () => onNavigate('contact');

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <Navbar currentPage="services" onNavigate={onNavigate} />

      {/* Hero Section */}
      <section className="pt-32 pb-24 bg-[url('https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg')] bg-cover bg-center relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/60 to-slate-900/80" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/90 text-emerald-700 rounded-full text-sm font-semibold mb-6">
              <Leaf className="w-4 h-4" /> OUR SERVICES
            </span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6 text-white">
              Complete Financial Solutions<br />
              <span className="text-emerald-400">Under One Trusted Roof</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Expert guidance by Gayatri Rajput for investments, insurance, retirement and complete financial peace of mind.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List - Original Structure Kept */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        {serviceDetails.map((service, index) => (
          <motion.section
            key={service.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="mb-24 last:mb-0"
          >
            <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''}`}>
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-100">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-[280px] md:h-[380px] lg:h-[420px] object-cover" 
                />
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div>
                    <h2 className="text-4xl font-bold text-slate-900">{service.title}</h2>
                    <p className="text-emerald-600 font-medium">{service.subtitle}</p>
                  </div>
                </div>

                <p className="text-slate-600 text-lg leading-relaxed">{service.description}</p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-emerald-700 uppercase text-sm font-semibold tracking-widest mb-4">What’s Included</h4>
                    <ul className="space-y-3">
                      {service.services.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-700">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-emerald-700 uppercase text-sm font-semibold tracking-widest mb-4">Key Benefits</h4>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-700">
                          <Star className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-6">
                  <button onClick={goToContactForm} className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl transition-all flex items-center gap-3">
                    Get Personalized Plan <ArrowRight className="w-5 h-5" />
                  </button>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-slate-300 hover:border-emerald-600 text-slate-800 font-semibold rounded-2xl flex items-center gap-3 transition-all">
                    <MessageCircle className="w-5 h-5" /> Discuss on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.section>
        ))}
      </div>

      {/* Why Choose Us - Original */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose Me as Your Advisor?</h2>
            <p className="text-slate-600 text-lg">Experience, integrity, and a client-first approach</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Fully Certified', desc: 'AMFI & IRDAI Licensed Advisor' },
              { icon: Star, title: 'Unbiased Advice', desc: 'No hidden commissions or pressure' },
              { icon: Target, title: 'Goal Focused', desc: 'Every recommendation serves your goals' },
              { icon: Heart, title: 'Long-term Partnership', desc: 'Ongoing support beyond just sales' },
            ].map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} whileHover={{ y: -8 }} className="bg-slate-50 border border-slate-100 rounded-3xl p-8 hover:shadow-md transition-all">
                <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">{title}</h3>
                <p className="text-slate-600">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact / Achievements Section - Original */}
      <section className="py-20 bg-emerald-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Impact So Far</h2>
          <p className="text-slate-600 mb-16">Helping families achieve financial security across India</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {[
              { number: 1240, suffix: "+", label: "Families Helped" },
              { number: 68, suffix: " Cr", label: "Wealth Managed" },
              { number: 320, suffix: "+", label: "Debt Resolved" },
              { number: 98, suffix: "%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Counter end={stat.number} suffix={stat.suffix} />
                <p className="text-slate-600 mt-3 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Secure Your Financial Future?</h2>
          <p className="text-lg mb-8 opacity-90">Book your free consultation today.</p>
          <div className="flex justify-center gap-5 flex-wrap">
            <button onClick={goToContactForm} className="px-10 py-4 bg-white text-emerald-700 font-semibold rounded-2xl text-lg hover:bg-slate-100 transition">
              Book Free Consultation
            </button>
            <a href={whatsappUrl} target="_blank" className="px-10 py-4 border-2 border-white font-semibold rounded-2xl text-lg hover:bg-white hover:text-emerald-700 transition">
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>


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