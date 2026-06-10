import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingCTA() {
  const whatsappUrl = 'https://wa.me/919999999999?text=Hi%2C%20I%27m%20interested%20in%20a%20free%20financial%20consultation.';

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3">
      {/* WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full shadow-lg text-white transition-all duration-200 hover:scale-110 hover:shadow-xl"
        style={{ backgroundColor: '#25D366' }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* Call */}
      <a
        href="tel:+919999999999"
        className="flex items-center justify-center w-14 h-14 bg-navy-800 rounded-full shadow-navy text-white transition-all duration-200 hover:scale-110 hover:bg-navy-700 hover:shadow-xl"
        aria-label="Call Now"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
