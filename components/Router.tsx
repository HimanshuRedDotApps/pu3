import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import MenuPage from '../pages/MenuPage';
import ReservationPage from '../pages/ReservationPage';
import DeliveryPage from '../pages/DeliveryPage';
import OrderNowPage from '../pages/OrderNowPage';
import CateringPage from '../pages/CateringPage';
import CateringOrderPage from '../pages/CateringOrderPage';
import FullSetCateringPage from '../pages/FullSetCateringPage';
import MiniCateringPage from '../pages/MiniCateringPage';
import VenueBookingPage from '../pages/VenueBookingPage';
import EventsPage from '../pages/EventsPage';
import PortfolioPage from '../pages/PortfolioPage';
import PromotionsPage from '../pages/PromotionsPage';
import SpecialOffersPage from '../pages/SpecialOffersPage';
import ClientelePage from '../pages/ClientelePage';
import ContactPage from '../pages/ContactPage';
import GalleryPage from '../pages/GalleryPage';
import LoginSignupPage from '../pages/LoginSignupPage';
import DashboardPage from '../pages/DashboardPage';
import NavigationShowcasePage from '../pages/NavigationShowcasePage';
import CheckoutPage from '../pages/CheckoutPage';
import { CartItem } from './CartSidebar';
import { User } from '../App';

export type PageName = 'home' | 'about' | 'menu' | 'delivery' | 'order-now' | 'catering' | 'catering-order' | 'full-set-catering' | 'mini-catering' | 'reservations' | 'venue-booking' | 'events' | 'portfolio' | 'promotions' | 'special-offers' | 'clientele' | 'contact' | 'gallery' | 'login-signup' | 'dashboard' | 'navigation-showcase' | 'checkout';

interface RouterProps {
  currentPage: PageName;
  onNavigate?: (page: PageName, options?: any) => void;
  onAddToCart?: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  cartItems?: CartItem[];
  onClearCart?: () => void;
  user?: User | null;
  isAuthenticated?: boolean;
  onLogin?: (userType: 'diner' | 'business') => void;
  onLogout?: () => void;
}

const pageVariants = {
  initial: { 
    opacity: 0
  },
  in: { 
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  },
  out: { 
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: "easeIn"
    }
  }
};

export default function Router({ currentPage, onNavigate, onAddToCart, cartItems, onClearCart, user, isAuthenticated, onLogin, onLogout }: RouterProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [pageOptions, setPageOptions] = useState<any>(null);

  // Enhanced navigation handler to support options
  const handleNavigate = (page: PageName, options?: any) => {
    setPageOptions(options);
    onNavigate?.(page, options);
  };

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 150);
    return () => clearTimeout(timer);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} onAddToCart={onAddToCart} />;
      case 'about':
        return <AboutPage />;
      case 'menu':
        return <MenuPage />;
      case 'delivery':
        return <DeliveryPage />;
      case 'order-now':
        return <OrderNowPage onAddToCart={onAddToCart} />;
      case 'catering':
        return <CateringPage onNavigate={handleNavigate} />;
      case 'catering-order':
        return <CateringOrderPage onNavigate={handleNavigate} onAddToCart={onAddToCart} cateringType={pageOptions?.cateringType} />;
      case 'full-set-catering':
        return <FullSetCateringPage onNavigate={handleNavigate} onAddToCart={onAddToCart} />;
      case 'mini-catering':
        return <MiniCateringPage onNavigate={handleNavigate} onAddToCart={onAddToCart} />;
      case 'reservations':
        return <ReservationPage />;
      case 'venue-booking':
        return <VenueBookingPage />;
      case 'events':
        return <EventsPage />;
      case 'portfolio':
        return <PortfolioPage onNavigate={handleNavigate} />;
      case 'promotions':
        return <PromotionsPage onNavigate={handleNavigate} />;
      case 'special-offers':
        return <SpecialOffersPage onNavigate={handleNavigate} />;
      case 'clientele':
        return <ClientelePage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      case 'gallery':
        return <GalleryPage onNavigate={handleNavigate} />;
      case 'login-signup':
        return <LoginSignupPage onNavigate={handleNavigate} onLogin={onLogin} />;
      case 'dashboard':
        return <DashboardPage user={user} onNavigate={handleNavigate} onLogout={onLogout} />;
      case 'navigation-showcase':
        return <NavigationShowcasePage onNavigate={handleNavigate} currentPage={currentPage} />;
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} cartItems={cartItems || []} onClearCart={onClearCart} user={user} isAuthenticated={isAuthenticated} />;
      default:
        return <HomePage onNavigate={handleNavigate} onAddToCart={onAddToCart} />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentPage}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        className="min-h-screen"
      >
        {isLoading ? (
          <div className="flex items-center justify-center min-h-screen">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-[#b8860b] rounded-full animate-pulse"></div>
              <span className="text-[#6b5b52]">Loading...</span>
            </div>
          </div>
        ) : (
          renderPage()
        )}
      </motion.div>
    </AnimatePresence>
  );
}