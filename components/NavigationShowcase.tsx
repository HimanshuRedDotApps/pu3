import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { PageName } from './Router';
import exampleImage from 'figma:asset/b6a92d6018d3ede829666353bd0415f17ee52a12.png';

interface NavigationShowcaseProps {
  currentPage?: PageName;
  onNavigate: (page: PageName) => void;
  isVisible?: boolean;
  onClose?: () => void;
}

export default function NavigationShowcase({ 
  currentPage, 
  onNavigate, 
  isVisible = true, 
  onClose 
}: NavigationShowcaseProps) {
  const navigation = [
    { name: 'Home', page: 'home' as PageName },
    { name: 'About Us', page: 'about' as PageName },
    { name: 'Venue Bookings', page: 'venue-booking' as PageName },
    { name: 'Events', page: 'events' as PageName },
    { name: 'Offers', page: 'promotions' as PageName },
    { name: 'Catering', page: 'catering' as PageName },
  ];

  const handleNavClick = (page: PageName) => {
    onNavigate(page);
    if (onClose) onClose();
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        {/* Close Button */}
        {onClose && (
          <motion.button
            onClick={onClose}
            className="absolute top-6 right-6 z-60 p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-300 group"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <X className="w-6 h-6 text-white group-hover:text-white/90" />
          </motion.button>
        )}

        {/* Left Section - Navigation Menu */}
        <motion.div 
          className="w-1/2 bg-[#033A58] relative flex flex-col justify-center items-center px-12"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="w-full max-w-sm">
            <nav className="space-y-8">
              {navigation.map((item, index) => (
                <motion.button
                  key={item.name}
                  onClick={() => handleNavClick(item.page)}
                  className={`block w-full text-left text-2xl lg:text-3xl font-medium transition-all duration-300 hover:translate-x-4 ${
                    currentPage === item.page 
                      ? 'text-[#C6A767]' 
                      : 'text-white/90 hover:text-[#C6A767]'
                  }`}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 16 }}
                >
                  {item.name}
                </motion.button>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* Center Divider with Logo Badge */}
        <motion.div 
          className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30"
          initial={{ scale: 0, opacity: 0, rotate: -180 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0, opacity: 0, rotate: 180 }}
          transition={{ duration: 0.8, delay: 0.5, type: "spring", bounce: 0.4 }}
        >
          <div className="w-24 h-24 bg-[#C6A767] rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20">
            <div className="text-center">
              <div className="w-8 h-8 mx-auto mb-1">
                <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-white">
                  <path 
                    d="M12 2L13.09 8.26L22 12L13.09 15.74L12 22L10.91 15.74L2 12L10.91 8.26L12 2Z" 
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div className="text-xs font-bold text-white tracking-wider">PU3</div>
            </div>
          </div>
        </motion.div>

        {/* Right Section - Food Image */}
        <motion.div 
          className="w-1/2 bg-[#C6732A] relative overflow-hidden"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full"
                 style={{backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`}}
            ></div>
          </div>

          {/* Main Food Image */}
          <motion.div 
            className="absolute top-1/2 right-12 transform -translate-y-1/2"
            initial={{ scale: 0.8, opacity: 0, rotate: 10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.7, type: "spring" }}
          >
            <div className="w-80 h-80 rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1644131447497-8723db691320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheSUyMGZvb2QlMjBuYXNpJTIwbGVtYWslMjBkaXNofGVufDF8fHx8MTc1NzQwMjEyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Authentic Malay Cuisine"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div 
            className="absolute bottom-12 right-20"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <div className="text-white text-xs font-bold text-center leading-3">
                AUTHENTIC<br />FLAVORS
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="absolute top-20 right-32"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <div className="w-12 h-12 bg-white/10 rounded-full"></div>
          </motion.div>

          <motion.div 
            className="absolute bottom-32 right-8"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.4 }}
          >
            <div className="w-8 h-8 bg-white/15 rounded-full"></div>
          </motion.div>

          {/* Content Overlay */}
          <motion.div 
            className="absolute bottom-0 left-0 right-0 p-12 text-white"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <h3 className="text-4xl font-bold mb-3 tracking-wide">Experience</h3>
            <p className="text-xl text-white/90 mb-6 font-medium">Singapore's Finest</p>
            <p className="text-lg text-white/80 font-medium">Malay Cuisine</p>
            <div className="w-16 h-1 bg-white/60 mt-4"></div>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}