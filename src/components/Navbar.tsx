import { useState, useEffect } from 'react';
import { Menu, X, Shield, Phone } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNav = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-navy-950 shadow-navy py-3' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 bg-gold-500 rounded-lg flex items-center justify-center shadow-gold group-hover:bg-gold-400 transition-colors">
              <Shield className="w-5 h-5 text-navy-950" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-lg tracking-tight">WealthShield</span>
              <span className="text-gold-400 text-xs font-medium tracking-widest uppercase">Advisory</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`text-sm font-medium transition-colors duration-200 hover:text-gold-400 ${
                  currentPage === link.id ? 'text-gold-400' : 'text-gray-300'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919999999999"
              className="flex items-center gap-1.5 text-sm text-gray-300 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">+91 99999 99999</span>
            </a>
            <button
              onClick={() => handleNav('contact')}
              className="btn-gold text-sm py-2 px-4"
            >
              Free Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-navy-700">
            <div className="flex flex-col gap-1 pt-4">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === link.id
                      ? 'bg-navy-800 text-gold-400'
                      : 'text-gray-300 hover:bg-navy-800 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-3 px-4 flex flex-col gap-3">
                <a
                  href="tel:+919999999999"
                  className="flex items-center gap-2 text-sm text-gray-300"
                >
                  <Phone className="w-4 h-4" />
                  +91 99999 99999
                </a>
                <button
                  onClick={() => handleNav('contact')}
                  className="btn-gold text-sm py-2.5 justify-center"
                >
                  Free Consultation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
