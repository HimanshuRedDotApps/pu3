import { motion } from 'motion/react';

interface MouseScrollIndicatorProps {
  onClick?: () => void;
}

export default function MouseScrollIndicator({ onClick }: MouseScrollIndicatorProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2 cursor-pointer"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.2 }}
    >
      {/* Mouse Icon with Scroll Animation */}
      <div className="relative">
        {/* Mouse Body */}
        <div className="w-6 h-10 border-2 border-white/70 rounded-full relative">
          {/* Scroll Wheel Animation */}
          <motion.div
            className="w-1 h-2 bg-white/70 rounded-full mx-auto mt-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              ease: "easeInOut",
              repeatDelay: 0.5 
            }}
          />
        </div>
      </div>

      {/* Scroll Down Text */}
      <motion.span
        className="text-white/80 text-sm tracking-wider"
        initial={{ opacity: 0.7 }}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll Down
      </motion.span>
    </motion.div>
  );
}