import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
}

export default function PageHeader({ title, subtitle, backgroundImage }: PageHeaderProps) {
  return (
    <section className="relative h-48 md:h-60 lg:h-72 flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src={backgroundImage}
          alt={`${title} - Pu3 Restaurant`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-2xl"
            style={{ textShadow: '3px 3px 12px rgba(0,0,0,0.9)' }}
          >
            {title}
          </h1>
        </motion.div>
      </div>
    </section>
  );
}