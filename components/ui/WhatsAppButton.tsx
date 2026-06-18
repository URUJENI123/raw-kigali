// RAW KIGALI - WhatsApp Button Component
// Floating WhatsApp action button

import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface WhatsAppButtonProps {
  phoneNumber: string;
  message?: string;
  className?: string;
}

export function WhatsAppButton({
  phoneNumber,
  message = 'Hi! I\'m interested in RAW KIGALI products.',
  className = '',
}: WhatsAppButtonProps) {
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className={`fixed bottom-6 right-6 z-40 p-4 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl transition-shadow ${className}`}
    >
      <MessageCircle size={24} />
    </motion.a>
  );
}

export default WhatsAppButton;
