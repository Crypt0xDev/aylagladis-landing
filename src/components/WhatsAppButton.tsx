import { MessageCircle } from 'lucide-react';
import { contactInfo } from '@/data';

interface WhatsAppButtonProps {
  message?: string;
  fixed?: boolean;
}

export const WhatsAppButton = ({ 
  message = '¡Hola! Me gustaría hacer un pedido',
  fixed = false 
}: WhatsAppButtonProps) => {
  const handleClick = () => {
    const url = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl ${
        fixed
          ? 'fixed bottom-6 right-6 z-50 p-4'
          : 'px-6 py-3'
      }`}
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      {!fixed && <span>WhatsApp</span>}
    </button>
  );
};
