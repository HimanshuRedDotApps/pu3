import { useState, useEffect, useMemo, useCallback } from 'react';
import Header from './components/Header';
import Router, { PageName } from './components/Router';
import Footer from './components/Footer';
import CartSidebar, { CartItem } from './components/CartSidebar';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import { Toaster } from './components/ui/sonner';

// User interface for authentication state
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  membershipTier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  loyaltyPoints: number;
  joinDate: string;
  avatar?: string;
  preferences: {
    dietaryRestrictions: string[];
    favoriteItems: string[];
    preferredSeating: string;
  };
}

// Valid page names for navigation - moved outside component to prevent recreating on every render
const VALID_PAGES: PageName[] = [
  'home', 'about', 'menu', 'delivery', 'order-now', 'catering', 'catering-order', 'full-set-catering', 'mini-catering', 'reservations', 
  'venue-booking', 'events', 'portfolio', 'promotions', 'special-offers', 'clientele', 'contact', 'gallery', 'login-signup', 'dashboard', 'navigation-showcase', 'checkout'
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageName>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Authentication state
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Mock user data for demonstration - memoized to prevent recreating
  const mockUser: User = useMemo(() => ({
    id: '1',
    email: 'john.doe@example.com',
    name: 'John Doe',
    phone: '+65 9123 4567',
    membershipTier: 'Gold' as const,
    loyaltyPoints: 2847,
    joinDate: '2023-01-15',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=100',
    preferences: {
      dietaryRestrictions: ['Halal'],
      favoriteItems: ['Nasi Lemak', 'Beef Rendang', 'Satay'],
      preferredSeating: 'Window'
    }
  }), []);

  // Simplified scroll to top function
  const scrollToTop = useCallback(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    } catch (error) {
      // Fallback for older browsers
      window.scrollTo(0, 0);
    }
  }, []);

  // Authentication functions
  const handleLogin = useCallback((userType: 'diner' | 'business') => {
    setUser(mockUser);
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  }, [mockUser]);

  const handleLogout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    setCurrentPage('home');
  }, []);

  // Simplified navigation handler
  const handleNavigate = useCallback((page: PageName) => {
    setCurrentPage(page);
    scrollToTop();
  }, [scrollToTop]);

  // Cart management functions
  const addToCart = useCallback((item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
    setCartItems(prev => {
      const existingItemIndex = prev.findIndex(
        cartItem => cartItem.id === item.id && 
        JSON.stringify(cartItem.customizations) === JSON.stringify(item.customizations)
      );

      if (existingItemIndex >= 0) {
        const newCartItems = [...prev];
        newCartItems[existingItemIndex].quantity += item.quantity || 1;
        return newCartItems;
      } else {
        return [...prev, { ...item, quantity: item.quantity || 1 }];
      }
    });
  }, []);

  const updateCartItemQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    setCartItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, quantity } : item
    ));
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Memoized cart item count calculation
  const cartItemCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  // Handle browser navigation - simplified
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.slice(1) as PageName;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };

    // Set initial page from URL hash
    const initialHash = window.location.hash.slice(1) as PageName;
    if (initialHash && VALID_PAGES.includes(initialHash)) {
      setCurrentPage(initialHash);
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update URL hash when page changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${currentPage}`);
    }
  }, [currentPage]);

  // Scroll to top when page changes
  useEffect(() => {
    scrollToTop();
  }, [currentPage, scrollToTop]);

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      // Prevent scrolling
      document.body.style.overflow = 'hidden';
    } else {
      // Restore scrolling
      document.body.style.overflow = '';
    }

    // Cleanup function to restore scrolling when component unmounts
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  return (
    <div className="min-h-screen bg-[#fefdf9]">
      <Header 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        isMenuOpen={isMenuOpen}
        onMenuToggle={setIsMenuOpen}
        cartItemCount={cartItemCount}
        onCartToggle={() => setIsCartOpen(true)}
        user={user}
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
      />
      <main>
        <Router 
          currentPage={currentPage} 
          onNavigate={handleNavigate}
          onAddToCart={addToCart}
          cartItems={cartItems}
          onClearCart={clearCart}
          user={user}
          isAuthenticated={isAuthenticated}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      </main>
      <Footer onNavigate={handleNavigate} currentPage={currentPage} />
      
      {/* Cart Sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateCartItemQuantity}
        onRemoveItem={removeFromCart}
        onNavigate={handleNavigate}
      />

      {/* WhatsApp Floating Button - Only on Home Page */}
      {currentPage === 'home' && <WhatsAppFloatingButton />}
      
      {/* Toast Notifications */}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#ffffff',
            color: '#033A58',
            border: '1px solid rgba(198, 167, 103, 0.3)',
          },
        }}
      />
    </div>
  );
}