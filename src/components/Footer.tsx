// import { Shield, Phone, Mail, MapPin, MessageCircle, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

// interface FooterProps {
//   onNavigate: (page: string) => void;
// }

// export default function Footer({ onNavigate }: FooterProps) {
//   const whatsappUrl = 'https://wa.me/919999999999?text=Hi%2C%20I%27m%20interested%20in%20a%20free%20financial%20consultation.';

//   const handleNav = (page: string) => {
//     onNavigate(page);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   return (
//     <footer className="bg-navy-950 text-gray-300">
//       {/* Top CTA Banner */}
//       <div className="bg-gradient-to-r from-gold-600 to-gold-500 py-5">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
//           <div>
//             <p className="text-navy-950 font-bold text-lg">Ready to secure your financial future?</p>
//             <p className="text-navy-800 text-sm">Get a free, no-obligation consultation today.</p>
//           </div>
//           <div className="flex gap-3">
//             <a
//               href={whatsappUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center gap-2 px-5 py-2.5 bg-navy-950 text-white font-semibold rounded-lg text-sm hover:bg-navy-800 transition-colors"
//             >
//               <MessageCircle className="w-4 h-4" />
//               WhatsApp
//             </a>
//             <button
//               onClick={() => handleNav('contact')}
//               className="flex items-center gap-2 px-5 py-2.5 bg-white text-navy-900 font-semibold rounded-lg text-sm hover:bg-gray-100 transition-colors"
//             >
//               Book Now
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Main Footer */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {/* Brand */}
//           <div>
//             <div className="flex items-center gap-2.5 mb-4">
//               <div className="w-9 h-9 bg-gold-500 rounded-lg flex items-center justify-center">
//                 <Shield className="w-5 h-5 text-navy-950" />
//               </div>
//               <div>
//                 <span className="text-white font-bold text-lg block leading-none">WealthShield</span>
//                 <span className="text-gold-400 text-xs font-medium tracking-widest uppercase">Advisory</span>
//               </div>
//             </div>
//             <p className="text-sm text-gray-400 leading-relaxed mb-5">
//               Your trusted partner in building financial security, growing wealth, and protecting your family's future.
//             </p>
//             <div className="flex gap-3">
//               {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
//                 <a
//                   key={i}
//                   href="#"
//                   className="w-9 h-9 bg-navy-800 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-navy-950 transition-all duration-200"
//                 >
//                   <Icon className="w-4 h-4" />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Quick Links</h4>
//             <ul className="space-y-3">
//               {[
//                 { label: 'Home', page: 'home' },
//                 { label: 'Our Services', page: 'services' },
//                 { label: 'About Advisor', page: 'home' },
//                 { label: 'Contact Us', page: 'contact' },
//                 { label: 'Free Consultation', page: 'contact' },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNav(item.page)}
//                     className="text-sm text-gray-400 hover:text-gold-400 transition-colors"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Services */}
//           <div>
//             <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Services</h4>
//             <ul className="space-y-3">
//               {[
//                 'Mutual Fund Guidance',
//                 'SIP Planning',
//                 'Life Insurance',
//                 'Health Insurance',
//                 'Budget Planning',
//                 'Debt Clearance',
//               ].map((service) => (
//                 <li key={service}>
//                   <button
//                     onClick={() => handleNav('services')}
//                     className="text-sm text-gray-400 hover:text-gold-400 transition-colors text-left"
//                   >
//                     {service}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Contact</h4>
//             <ul className="space-y-4">
//               <li className="flex items-start gap-3">
//                 <Phone className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
//                 <div>
//                   <a href="tel:+919999999999" className="text-sm text-gray-400 hover:text-white transition-colors block">
//                     +91 99999 99999
//                   </a>
//                   <span className="text-xs text-gray-600">Mon–Sat, 9am–7pm</span>
//                 </div>
//               </li>
//               <li className="flex items-start gap-3">
//                 <Mail className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
//                 <a href="mailto:advisor@wealthshield.in" className="text-sm text-gray-400 hover:text-white transition-colors">
//                   advisor@wealthshield.in
//                 </a>
//               </li>
//               <li className="flex items-start gap-3">
//                 <MapPin className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
//                 <span className="text-sm text-gray-400">New Delhi, India</span>
//               </li>
//               <li>
//                 <a
//                   href={whatsappUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
//                   style={{ backgroundColor: '#25D36622', color: '#25D366' }}
//                 >
//                   <MessageCircle className="w-4 h-4" />
//                   Chat on WhatsApp
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div className="border-t border-navy-800">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//           <div className="flex flex-col md:flex-row items-center justify-between gap-4">
//             <p className="text-xs text-gray-600 text-center md:text-left">
//               &copy; {new Date().getFullYear()} WealthShield Advisory. All rights reserved. AMFI Registered Mutual Fund Distributor.
//             </p>
//             <p className="text-xs text-gray-700 text-center max-w-xl">
//               <strong className="text-gray-600">Disclaimer:</strong> Mutual fund investments are subject to market risks. Please read all scheme-related documents carefully before investing. Past performance is not indicative of future results.
//             </p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }
import { Leaf, MessageCircle, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const whatsappUrl = 'https://wa.me/919296566623?text=Hi%2C%20I%27m%20interested%20in%20a%20free%20financial%20consultation.';

export default function Footer({ onNavigate }: FooterProps) {
  const handleNavigate = (page: string) => {
    onNavigate(page);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10 lg:grid-cols-[30%_10%_20%_20%]">
        <div>
          <div className="flex items-center gap-3 text-white mb-4">
            <div className="h-12 w-12 flex items-center justify-center">
              <img 
                src="https://raw.githubusercontent.com/uday-kiran-palepu/Website-Images/refs/heads/main/ChatGPT%20Image%20Jul%205%2C%202026%2C%2009_05_11%20PM.png" 
                alt="Logo" 
                className="h-20 w-20 object-contain" 
              />
            </div>
            <span className="text-1xl font-bold tracking-tight">Apanafinancialbuddy</span>
          </div>
          <p className="text-sm">Professional financial advisory by Gayatri Rajput helping families in Nashik & Maharashtra build, protect and grow their wealth with trust and transparency.</p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => handleNavigate('home')} className="hover:text-white">Home</button></li>
            <li><button onClick={() => handleNavigate('about')} className="hover:text-white">About Me</button></li>
            <li><button onClick={() => handleNavigate('services')} className="hover:text-white">Services</button></li>
            <li><button onClick={() => handleNavigate('contact')} className="hover:text-white">Contact</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => handleNavigate('services')} className="hover:text-white">Mutual Funds & SIPs</button></li>
            <li><button onClick={() => handleNavigate('services')} className="hover:text-white">Life & Health Insurance</button></li>
            <li><button onClick={() => handleNavigate('services')} className="hover:text-white">Retirement Planning</button></li>
            <li><button onClick={() => handleNavigate('services')} className="hover:text-white">Debt Management</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Contact</h4>
          <p className="text-sm">5064, SSRF Mall, Beside City Centre Mall,<br />New Nashik, Maharashtra 422008</p>
          <p className="text-sm mt-3">+91 9503107592</p>
          <a href="mailto:giraserohansing@gmail.com" className="text-emerald-400 hover:underline block mt-1">giraserohansing@gmail.com</a>
          
          <div className="mt-6">
            <h5 className="text-white text-sm mb-3">Follow Us</h5>
            <div className="flex gap-4">
              <a href="#" target="_blank" className="text-slate-400 hover:text-white transition"><Instagram size={24} /></a>
              <a href="#" target="_blank" className="text-slate-400 hover:text-white transition"><Facebook size={24} /></a>
              <a href="#" target="_blank" className="text-slate-400 hover:text-white transition"><Linkedin size={24} /></a>
              <a href="#" target="_blank" className="text-slate-400 hover:text-white transition"><Youtube size={24} /></a>
              <a href={whatsappUrl} target="_blank" className="text-emerald-400 hover:text-emerald-500 transition">
                <MessageCircle size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-slate-500 mt-16 border-t border-slate-800 pt-8">
        © {new Date().getFullYear()} Apanafinancialbuddy. All Rights Reserved.<br />
        Mutual Fund investments are subject to market risks. Please read all scheme-related documents carefully.
      </div>
    </footer>
  );
}