import { Button } from './ui/button';
import { Star, Clock, MapPin, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import heroImage from 'figma:asset/aac98da69a89f231932165a472277a032c9d346b.png';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Traditional Nasi Lemak - Authentic Malay Cuisine"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          {/* Rating Badge */}
          <div className="inline-flex items-center bg-[#C6A767]/90 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 mr-1 fill-current" />
            <span className="text-sm font-medium">4.8 • Authentic Malay Cuisine</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Taste the
            <span className="block text-[#C6A767]">Soul of Singapore</span>
          </h1>

          {/* Description */}
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Experience the rich flavors and traditional recipes passed down through generations. 
            From our signature Nasi Lemak to aromatic Rendang, every dish tells a story of Malay heritage.
          </p>

          {/* Info Cards */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-lg">
              <Clock className="w-4 h-4 mr-2" />
              <span className="text-sm">Open Daily 11AM - 10PM</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-lg">
              <MapPin className="w-4 h-4 mr-2" />
              <span className="text-sm">Marina Bay, Singapore</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8 py-4 text-lg"
            >
              View Our Menu
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[#033A58] px-8 py-4 text-lg"
            >
              Book a Table
            </Button>
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 cursor-pointer"
        onClick={() => {
          const nextSection = document.querySelector('#about') || document.querySelector('main > div:nth-child(2)');
          if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <div className="flex flex-col items-center">
          {/* Text Label */}
          <motion.span 
            className="text-white/80 text-sm mb-2 tracking-wider uppercase"
            initial={{ opacity: 0.7 }}
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            Scroll Down
          </motion.span>
          
          {/* Double Chevron Animation */}
          <div className="relative">
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-6 h-6 text-white/70" />
            </motion.div>
            <motion.div
              className="absolute top-0"
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2, ease: "easeInOut" }}
            >
              <ChevronDown className="w-6 h-6 text-[#C6A767]" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}