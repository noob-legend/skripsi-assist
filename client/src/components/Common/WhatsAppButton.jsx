// src/components/Common/WhatsAppButton.jsx
import { MessageCircle } from 'lucide-react';

export function WhatsAppButton({ 
  phoneNumber = '6285716464127', // Ganti dengan nomor WhatsApp kamu
  message = 'Halo%2C%20saya%20butuh%20bantuan%20skripsi',
  variant = 'floating',
  size = 'md',
  customMessage = ''
}) {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${customMessage || message}`;

  const variants = {
    floating: 'fixed bottom-6 right-6 z-50 bg-green-500 text-white rounded-full p-4 shadow-lg hover:bg-green-600 transition-all hover:scale-110',
    button: 'inline-flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 transition',
    outline: 'inline-flex items-center gap-2 border-2 border-green-600 text-green-600 px-5 py-3 rounded-lg hover:bg-green-50 transition',
  };

  const sizes = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-5',
  };

  if (variant === 'floating') {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${variants[variant]} ${sizes[size]} group`}
        aria-label="Chat via WhatsApp"
      >
        <MessageCircle size={24} className="group-hover:scale-110 transition" />
      </a>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={variants[variant]}
    >
      <MessageCircle size={18} />
      Konsultasi via WhatsApp
    </a>
  );
}