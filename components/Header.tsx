import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Menu, X, ShoppingCart, User, ChevronDown, LogOut, Settings, Package, Heart } from 'lucide-react';
import { PageName } from './Router';
import { User as UserType } from '../App';
import logoImage from 'figma:asset/b41fa3302d99dad5d1a2903cb4e235f03fdfc531.png';

interface HeaderProps {
  currentPage: PageName;
  onNavigate: (page: PageName) => void;
  isMenuOpen: boolean;
  onMenuToggle: (open: boolean) => void;
  cartItemCount: number;
  onCartToggle: () => void;
  user?: UserType | null;
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

export default function Header({ currentPage, onNavigate, isMenuOpen, onMenuToggle, cartItemCount, onCartToggle, user, isAuthenticated, onLogout }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Pages that have hero-style headers and should have transparent nav
  const pagesWithHeaders: PageName[] = ['home', 'portfolio', 'venue-booking', 'events', 'promotions', 'catering'];
  const hasHeaderBackground = pagesWithHeaders.includes(currentPage);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Update scrolled state for background styling
      setScrolled(currentScrollY > 20);
      
      // Scroll direction logic
      if (currentScrollY === 0) {
        // At the top of the page - always show navbar
        setVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down - hide navbar
        setVisible(false);
        onMenuToggle(false); // Close mobile menu when hiding
      } else {
        // Scrolling up - show navbar
        setVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    // Throttle scroll events for better performance
    let ticking = false;
    const scrollListener = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', scrollListener);
    
    // Initial check when component mounts
    handleScroll();
    
    return () => window.removeEventListener('scroll', scrollListener);
  }, [lastScrollY, onMenuToggle]);

  const navigation = [
    { name: 'Home', page: 'home' as PageName },
    { name: 'Menu', page: 'order-now' as PageName },
    { name: 'About Us', page: 'about' as PageName },
    { name: 'Portfolio', page: 'portfolio' as PageName },
    { name: 'Venue Bookings', page: 'venue-booking' as PageName },
    { name: 'Events', page: 'events' as PageName },
    { name: 'Offers & Promotions', page: 'promotions' as PageName },
    { name: 'Catering', page: 'catering' as PageName },
    { name: 'Contact Us', page: 'contact' as PageName },
  ];

  const handleNavClick = (page: PageName) => {
    onNavigate(page);
    onMenuToggle(false);
  };

  // Handle click outside to close menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMenuOpen && event.target instanceof Element) {
        const menuElement = document.getElementById('hamburger-menu');
        if (menuElement && !menuElement.contains(event.target)) {
          onMenuToggle(false);
        }
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen, onMenuToggle]);

  return (
    <>
      {/* Hide navbar when menu is open */}
      {!isMenuOpen && (
        <header 
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
            visible 
              ? 'translate-y-0 opacity-100' 
              : '-translate-y-full opacity-0'
          } ${
            scrolled || !hasHeaderBackground
              ? 'bg-white backdrop-blur-lg border-b border-gray-100/50 shadow-[0_2px_8px_rgba(0,0,0,0.03)]' 
              : 'bg-transparent'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <div 
                className="flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => handleNavClick('home')}
              >
                <img
                  src={logoImage}
                  alt="Pu3 Restaurant Logo"
                  className="h-12 w-12 object-contain"
                />
              </div>

              {/* Right Side Actions */}
              <div className="flex items-center space-x-4">
                {/* User Menu or Login Button */}
                {isAuthenticated && user ? (
                  <div className="relative">
                    <Button
                      variant="ghost"
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className={`hidden md:flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                        hasHeaderBackground && !scrolled 
                          ? "text-white hover:bg-white/20" 
                          : "text-[#1B3A35] hover:bg-gray-100"
                      }`}
                    >
                      <img
                        src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=100'}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover border-2 border-[#C6A767]"
                      />
                      <div className="flex flex-col items-start">
                        <span className="text-sm font-medium">{user.name.split(' ')[0]}</span>
                        <span className="text-xs opacity-75">{user.membershipTier}</span>
                      </div>
                      <ChevronDown className="w-4 h-4" />
                    </Button>

                    {/* User Dropdown Menu */}
                    <AnimatePresence>
                      {showUserMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                          onMouseLeave={() => setShowUserMenu(false)}
                        >
                          {/* User Info Header */}
                          <div className="px-4 py-3 border-b border-gray-100">
                            <div className="flex items-center space-x-3">
                              <img
                                src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=100'}
                                alt={user.name}
                                className="w-12 h-12 rounded-full object-cover border-2 border-[#C6A767]"
                              />
                              <div>
                                <p className="font-medium text-gray-900">{user.name}</p>
                                <p className="text-sm text-gray-500">{user.email}</p>
                                <div className="flex items-center mt-1">
                                  <span className="text-xs bg-[#C6A767] text-white px-2 py-1 rounded-full font-medium">
                                    {user.membershipTier}
                                  </span>
                                  <span className="text-xs text-[#C6A767] ml-2 font-medium">
                                    {user.loyaltyPoints} points
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Menu Items */}
                          <div className="py-2">
                            <button
                              onClick={() => {
                                handleNavClick('dashboard');
                                setShowUserMenu(false);
                              }}
                              className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                              <User className="w-4 h-4" />
                              <span>Dashboard</span>
                            </button>
                            <button
                              onClick={() => {
                                // Navigate to order history
                                setShowUserMenu(false);
                              }}
                              className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                              <Package className="w-4 h-4" />
                              <span>Order History</span>
                            </button>
                            <button
                              onClick={() => {
                                // Navigate to favorites
                                setShowUserMenu(false);
                              }}
                              className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                              <Heart className="w-4 h-4" />
                              <span>Favorites</span>
                            </button>
                            <button
                              onClick={() => {
                                // Navigate to settings
                                setShowUserMenu(false);
                              }}
                              className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                              <Settings className="w-4 h-4" />
                              <span>Settings</span>
                            </button>
                          </div>

                          {/* Logout */}
                          <div className="border-t border-gray-100 pt-2">
                            <button
                              onClick={() => {
                                onLogout?.();
                                setShowUserMenu(false);
                              }}
                              className="w-full flex items-center space-x-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <LogOut className="w-4 h-4" />
                              <span>Logout</span>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Button
                    onClick={() => handleNavClick('login-signup')}
                    className={`hidden md:flex items-center space-x-2 bg-[#C6A767] hover:bg-[#D6AD60] text-white px-4 py-2 transition-all duration-300 rounded-lg ${
                      hasHeaderBackground && !scrolled 
                        ? "shadow-lg" 
                        : ""
                    }`}
                  >
                    <User className="w-4 h-4" />
                    <span>Login</span>
                  </Button>
                )}

                {/* Cart Icon with Badge - Always Visible */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onCartToggle}
                  className={`relative ${hasHeaderBackground && !scrolled
                    ? "text-white hover:text-white" 
                    : "text-[#1B3A35] hover:text-[#1B3A35]"
                  } transition-colors duration-300 hover:bg-transparent`}
                >
                  <ShoppingCart className="w-8 h-8" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#C6A767] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                      {cartItemCount}
                    </span>
                  )}
                </Button>

                {/* Hamburger Menu Button - Always Visible */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onMenuToggle(true)}
                  className={`${hasHeaderBackground && !scrolled 
                    ? "text-white hover:text-white" 
                    : "text-[#1B3A35] hover:text-[#1B3A35]"
                  } transition-colors duration-300 hover:bg-transparent`}
                >
                  <Menu className="w-8 h-8" />
                </Button>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Full Screen Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="hamburger-menu"
            className="fixed inset-0 z-50"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <motion.div 
              className="h-full w-full"
            >
              {/* Mobile: Full Screen Navigation Only */}
              <motion.div 
                className="block md:hidden w-full h-full bg-[#1B3A35] flex items-center justify-center relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <nav className="text-center w-full px-6">
                  <div className="space-y-2">
                    {navigation.map((item, index) => (
                      <motion.button
                        key={item.name}
                        onClick={() => handleNavClick(item.page)}
                        className={`block w-full py-2 transition-all duration-300 hover:text-[#C6A767] ${
                          currentPage === item.page 
                            ? 'text-[#C6A767]' 
                            : 'text-white/90'
                        }`}
                        style={{ 
                          fontFamily: "'Playfair Display', serif !important",
                          fontWeight: currentPage === item.page ? 600 : 400,
                          fontSize: '0.95rem',
                          borderRadius: '0px !important'
                        }}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        {item.name}
                      </motion.button>
                    ))}
                    
                    {/* Mobile Login Button */}
                    <motion.button
                      onClick={() => handleNavClick('login-signup')}
                      className={`block w-full py-2 mt-4 transition-all duration-300 hover:text-[#C6A767] hover:border-[#C6A767] ${
                        currentPage === 'login-signup' 
                          ? 'text-[#C6A767] border-[#C6A767]' 
                          : 'text-white/90 border-white'
                      }`}
                      style={{ 
                        fontFamily: "'Playfair Display', serif !important",
                        fontWeight: currentPage === 'login-signup' ? 600 : 400,
                        fontSize: '1.125rem',
                        border: '2px solid',
                        borderRadius: '8px !important',
                        padding: '12px 16px'
                      }}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + navigation.length * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      Login
                    </motion.button>
                  </div>
                </nav>
              </motion.div>

              {/* Desktop: Two-section layout */}
              <div className="hidden md:flex h-full w-full">
                {/* Desktop Left Section - Dark Background with Navigation */}
                <motion.div 
                  className="w-1/2 bg-[#1B3A35] flex items-center justify-center relative"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <nav className="text-center">
                    <div className="space-y-6">
                      {navigation.map((item, index) => (
                        <motion.button
                          key={item.name}
                          onClick={() => handleNavClick(item.page)}
                          className={`block text-2xl transition-all duration-300 hover:text-[#C6A767] ${
                            currentPage === item.page 
                              ? 'text-[#C6A767]' 
                              : 'text-white/90'
                          }`}
                          style={{ 
                            fontFamily: "'Playfair Display', serif",
                            fontWeight: currentPage === item.page ? 600 : 400
                          }}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {item.name}
                        </motion.button>
                      ))}
                    </div>
                  </nav>
                </motion.div>

                {/* Desktop Right Section - Terracotta Background with Image */}
                <motion.div 
                  className="w-1/2 bg-[#B5651D] flex items-center justify-center relative"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <motion.div 
                    className="w-80 h-96 overflow-hidden"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1748612224332-224014c0e105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Restaurant Interior"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Close Button - Top Right */}
              <motion.button
                onClick={() => onMenuToggle(false)}
                className="absolute top-8 right-8 z-20 w-12 h-12 flex items-center justify-center text-white/80 hover:text-white transition-colors duration-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.8 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-8 h-8" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}