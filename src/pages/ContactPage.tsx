// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import {
//   Phone, Mail, MapPin, MessageCircle, Clock, CheckCircle2,
//   ArrowRight, Calendar, User, Target, ChevronDown
// } from 'lucide-react';

// const whatsappUrl = 'https://wa.me/919999999999?text=Hi%2C%20I%27d%20like%20to%20book%20a%20consultation.';

// const faqs = [
//   { q: 'How long is the initial consultation?', a: 'The first consultation is typically 30–45 minutes via phone, video call, or in-person. There is no fee and no obligation.' },
//   { q: 'What documents should I prepare?', a: 'Keep your income details, existing investments, and insurance policies ready if possible. But we can start even without them.' },
//   { q: 'Do you serve clients outside Delhi?', a: 'Yes. Most consultations happen over phone or video call, so we serve clients across India.' },
//   { q: 'How fast will you respond?', a: 'Usually within a few hours. WhatsApp is the fastest way to reach me.' },
// ];

// function FAQItem({ q, a }: { q: string; a: string }) {
//   const [open, setOpen] = useState(false);
//   return (
//     <div className="border border-gray-800 rounded-2xl overflow-hidden">
//       <button
//         className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-900 transition-colors"
//         onClick={() => setOpen(!open)}
//       >
//         <span className="font-medium text-gray-200">{q}</span>
//         <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
//       </button>
//       {open && <div className="px-6 pb-6 text-gray-400 text-sm leading-relaxed border-t border-gray-800 pt-4">{a}</div>}
//     </div>
//   );
// }

// export default function ContactPage() {
//   const [submitted, setSubmitted] = useState(false);
//   const [form, setForm] = useState({
//     full_name: '',
//     age: '',
//     occupation: '',
//     monthly_income: '',
//     contact_number: '',
//     financial_goal: '',
//     consultation_method: 'whatsapp'
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!form.full_name || !form.contact_number) return;

//     console.log('Consultation Request:', form);
//     setSubmitted(true);

//     // Auto open WhatsApp after submission
//     setTimeout(() => {
//       window.open(whatsappUrl, '_blank');
//     }, 1200);
//   };

//   return (
//     <div className="bg-[#0A0F1C] text-white min-h-screen">
//       {/* Hero */}
//       <section className="pt-32 pb-20 bg-gradient-to-br from-[#0A0F1C] to-[#111827]">
//         <div className="max-w-4xl mx-auto px-6 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <span className="inline-block px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full text-sm font-semibold mb-6">
//               Let's Connect
//             </span>
//             <h1 className="text-5xl md:text-6xl font-bold mb-6">
//               Book Your Free Consultation
//             </h1>
//             <p className="text-xl text-gray-400 max-w-2xl mx-auto">
//               One conversation can transform your financial future. I'm here to help you every step of the way.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Quick Contact */}
//       <section className="bg-[#111827] py-8 border-b border-white/10">
//         <div className="max-w-6xl mx-auto px-6">
//           <div className="grid sm:grid-cols-3 gap-6 text-center">
//             {[
//               { icon: Phone, label: 'Call', value: '+91 99999 99999', href: 'tel:+919999999999' },
//               { icon: MessageCircle, label: 'WhatsApp', value: 'Instant Chat', href: whatsappUrl },
//               { icon: Mail, label: 'Email', value: 'advisor@wealthshield.in', href: 'mailto:advisor@wealthshield.in' },
//             ].map(({ icon: Icon, label, value, href }) => (
//               <motion.a
//                 key={label}
//                 href={href}
//                 target={href.startsWith('http') ? '_blank' : undefined}
//                 className="flex flex-col items-center gap-3 group"
//                 whileHover={{ scale: 1.05 }}
//               >
//                 <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-amber-500/10 transition-colors">
//                   <Icon className="w-6 h-6 text-amber-400" />
//                 </div>
//                 <div>
//                   <p className="text-sm text-gray-400">{label}</p>
//                   <p className="font-semibold text-white">{value}</p>
//                 </div>
//               </motion.a>
//             ))}
//           </div>
//         </div>
//       </section>

//       <div className="max-w-7xl mx-auto px-6 py-20">
//         <div className="grid lg:grid-cols-2 gap-16">
//           {/* Left Side - Info */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-4xl font-bold mb-8">What to Expect</h2>

//             <div className="space-y-8">
//               {[
//                 { icon: Calendar, step: 'Step 1', title: 'Book Your Slot', desc: 'Fill the form or message me directly.' },
//                 { icon: User, step: 'Step 2', title: 'Discovery Call', desc: '30-45 minutes understanding your goals and situation.' },
//                 { icon: Target, step: 'Step 3', title: 'Personalised Plan', desc: 'Receive a clear actionable financial roadmap.' },
//                 { icon: CheckCircle2, step: 'Step 4', title: 'Ongoing Support', desc: 'Implementation help and regular reviews.' },
//               ].map(({ icon: Icon, step, title, desc }) => (
//                 <div key={step} className="flex gap-5">
//                   <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center shrink-0">
//                     <Icon className="w-6 h-6 text-amber-400" />
//                   </div>
//                   <div>
//                     <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest">{step}</p>
//                     <p className="font-semibold text-lg mt-1">{title}</p>
//                     <p className="text-gray-400 mt-1">{desc}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Right Side - Form */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//           >
//             <div className="bg-[#111827] rounded-3xl p-10 border border-white/10">
//               {submitted ? (
//                 <div className="text-center py-12">
//                   <CheckCircle2 className="w-20 h-20 text-emerald-500 mx-auto mb-6" />
//                   <h3 className="text-3xl font-bold mb-4">Thank You!</h3>
//                   <p className="text-gray-400 text-lg">Your consultation request has been received.</p>
//                   <p className="text-gray-400 mt-2">I'll contact you within a few hours.</p>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit} className="space-y-6">
//                   <h3 className="text-2xl font-semibold mb-2">Book Your Free Consultation</h3>
//                   <p className="text-gray-400">Fill your details and I'll get back to you shortly.</p>

//                   <div className="grid sm:grid-cols-2 gap-5">
//                     <div>
//                       <label className="block text-sm text-gray-400 mb-2">Full Name *</label>
//                       <input
//                         type="text"
//                         required
//                         className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-amber-500"
//                         placeholder="Your full name"
//                         value={form.full_name}
//                         onChange={(e) => setForm({ ...form, full_name: e.target.value })}
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm text-gray-400 mb-2">Age</label>
//                       <input
//                         type="number"
//                         className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-amber-500"
//                         placeholder="Your age"
//                         value={form.age}
//                         onChange={(e) => setForm({ ...form, age: e.target.value })}
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm text-gray-400 mb-2">Contact Number *</label>
//                     <input
//                       type="tel"
//                       required
//                       className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-amber-500"
//                       placeholder="+91 98765 43210"
//                       value={form.contact_number}
//                       onChange={(e) => setForm({ ...form, contact_number: e.target.value })}
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm text-gray-400 mb-2">Occupation</label>
//                     <input
//                       type="text"
//                       className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-amber-500"
//                       placeholder="Salaried / Business / Professional"
//                       value={form.occupation}
//                       onChange={(e) => setForm({ ...form, occupation: e.target.value })}
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm text-gray-400 mb-2">Primary Goal</label>
//                     <select
//                       className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-amber-500"
//                       value={form.financial_goal}
//                       onChange={(e) => setForm({ ...form, financial_goal: e.target.value })}
//                     >
//                       <option value="">Select your main goal</option>
//                       <option>Start SIP / Investments</option>
//                       <option>Life Insurance Planning</option>
//                       <option>Retirement Planning</option>
//                       <option>Child Education</option>
//                       <option>Debt Reduction</option>
//                       <option>Overall Financial Planning</option>
//                     </select>
//                   </div>

//                   <button
//                     type="submit"
//                     className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold py-5 rounded-2xl transition-all duration-200 flex items-center justify-center gap-3 text-lg"
//                   >
//                     Book Consultation
//                     <ArrowRight className="w-5 h-5" />
//                   </button>
//                 </form>
//               )}
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       {/* FAQ Section */}
//       <section className="py-20 bg-[#111827]">
//         <div className="max-w-3xl mx-auto px-6">
//           <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
//           <div className="space-y-4">
//             {faqs.map((faq, i) => (
//               <FAQItem key={i} q={faq.q} a={faq.a} />
//             ))}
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
  Phone, MessageCircle, MapPin, Clock, CheckCircle2,
  Leaf, User, Target, ChevronDown, Calendar, Send, X, Shield
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

const whatsappUrl = 'https://wa.me/919296566623?text=Hi%2C%20I%27d%20like%20to%20book%20a%20consultation.';

const faqs = [
  { q: 'How long is the initial consultation?', a: 'The first consultation is typically 30–45 minutes via phone, video call, or in-person. There is no fee and no obligation.' },
  { q: 'What documents should I prepare?', a: 'Keep your income details, existing investments, and insurance policies ready if possible. But we can start even without them.' },
  { q: 'Do you serve clients outside Nashik?', a: 'Yes. Most consultations happen over phone or video call, so we serve clients across Maharashtra and India.' },
  { q: 'How fast will you respond?', a: 'Usually within a few hours. WhatsApp is the fastest way to reach me.' },
];

const servicesList = [
  'Mutual Fund & SIP Planning',
  'Life & Health Insurance',
  'Retirement Planning',
  'Debt Management',
  'Goal Based Financial Planning',
  'Portfolio Review & Rebalancing',
  'Tax Efficient Investing',
  'Overall Wealth Management'
];

const floatingStories = [
  { emoji: "💡", text: "Rahul started investing ₹2,000/month at age 25. Today he is on track to build significant long-term wealth.", btn: "Learn More" },
  { emoji: "🏥", text: "One medical emergency can impact years of savings. Health insurance protects your family's finances.", btn: "Get Protected" },
  { emoji: "👨‍👩‍👧", text: "A term insurance policy can secure your family's future even when you're not around.", btn: "Know More" },
  { emoji: "📈", text: "Small SIP investments today can create financial freedom tomorrow.", btn: "Start Investing" },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white/70 backdrop-blur-sm shadow-sm">
      <button
        className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition"
        onClick={() => setOpen(!open)}
      >
        <span className="font-semibold text-slate-900">{q}</span>
        <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-6 pb-6 text-gray-600 text-[15px]">{a}</div>}
    </div>
  );
}

export default function ServicesPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [currentStory, setCurrentStory] = useState(0);
  const [showFloatingCard, setShowFloatingCard] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;

    setSubmitted(true);
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      setSubmitted(false);
    }, 1500);
  };

  const goToContactForm = () => {
    const formEl = document.getElementById('contact-form');
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <Navbar currentPage="contact" onNavigate={onNavigate} />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-[url('https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg')] bg-cover bg-center relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/60 to-slate-900/80" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/90 text-emerald-700 rounded-full text-sm font-semibold mb-6">
              <Leaf className="w-4 h-4" /> LET'S CONNECT
            </span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6 text-white">
              Book Your Free Consultation
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              One conversation with Gayatri Rajput can transform your financial future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Schedule a Meeting */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900">Schedule a Meeting</h2>
            <p className="text-slate-600 mt-3">Choose the meeting type that best fits your needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Quick Consultation', duration: '30 minutes', description: 'Brief discussion about your financial situation' },
              { title: 'Strategy Session', duration: '45 minutes', description: 'Detailed planning and strategy discussion' },
              { title: 'Project Deep Dive', duration: '60 minutes', description: 'Comprehensive review and roadmap creation' },
            ].map((option, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-xl transition-all text-center"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-semibold mb-2">{option.title}</h3>
                <p className="text-emerald-600 font-medium mb-1">{option.duration}</p>
                <p className="text-slate-600 text-sm mb-8">{option.description}</p>
                <button onClick={goToContactForm} className="block w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-2xl transition">
                  Book Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect + Form */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold mb-8 text-slate-900">What to Expect</h2>
            <div className="space-y-8">
              {[
                { icon: Clock, step: 'Step 1', title: 'Book Your Slot', desc: 'Fill the form or message me directly.' },
                { icon: User, step: 'Step 2', title: 'Discovery Call', desc: '30-45 minutes understanding your goals and situation.' },
                { icon: Target, step: 'Step 3', title: 'Personalised Plan', desc: 'Receive a clear actionable financial roadmap.' },
                { icon: CheckCircle2, step: 'Step 4', title: 'Ongoing Support', desc: 'Implementation help and regular reviews.' },
              ].map(({ icon: Icon, step, title, desc }) => (
                <div key={step} className="flex gap-5">
                  <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-emerald-600 text-sm font-semibold uppercase tracking-widest">{step}</p>
                    <p className="font-semibold text-lg mt-1 text-slate-900">{title}</p>
                    <p className="text-slate-600 mt-1">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="bg-white rounded-3xl shadow-lg p-8 lg:p-10 border border-slate-100">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-20 h-20 text-emerald-500 mx-auto mb-6" />
                  <h3 className="text-3xl font-bold mb-4">Thank You!</h3>
                  <p className="text-slate-600">Your consultation request has been received. Gayatri Rajput will get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
                  <h3 className="text-3xl font-semibold mb-2 text-slate-900">Send a Message</h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 px-5 py-4 focus:border-emerald-500 outline-none" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number *</label>
                      <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 px-5 py-4 focus:border-emerald-500 outline-none" placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address *</label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 px-5 py-4 focus:border-emerald-500 outline-none" placeholder="your@email.com" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Service Interested In</label>
                    <select name="service" value={formData.service} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 px-5 py-4 focus:border-emerald-500 outline-none">
                      <option value="">Select a service</option>
                      {servicesList.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message *</label>
                    <textarea name="message" required value={formData.message} onChange={handleChange} rows={5} className="w-full rounded-2xl border border-slate-200 px-5 py-4 focus:border-emerald-500 outline-none" placeholder="Tell me about your financial goals..." />
                  </div>

                  <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-2xl flex items-center justify-center gap-3 transition">
                    <Send className="w-5 h-5" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* FAQ */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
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