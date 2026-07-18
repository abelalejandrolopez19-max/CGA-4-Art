import React from 'react';
import { MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    // Show button after a small delay for a nice entry animation
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          id="whatsapp-floating-button"
          href="https://wa.me/5491137620755"
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-primary text-background hover:bg-zinc-200 transition-all px-4 py-3 rounded-full border border-zinc-200/20 shadow-2xl shadow-black/50 font-mono text-xs font-bold uppercase tracking-wider group cursor-pointer"
          title="Escribinos por WhatsApp"
        >
          <span className="max-w-0 overflow-hidden group-hover:max-w-[150px] transition-all duration-300 ease-in-out whitespace-nowrap block text-[10px] md:text-xs">
            Escribinos
          </span>
          <MessageSquare className="w-5 h-5 shrink-0" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
