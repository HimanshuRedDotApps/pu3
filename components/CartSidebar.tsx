import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  customizations?: {
    spiceLevel?: string;
    riceOption?: string;
    addOns?: string[];
    cutlery?: string;
    combo?: string;
  };
  customizationPrice?: number;
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onNavigate?: (page: string) => void;
}

export default function CartSidebar({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem,
  onNavigate 
}: CartSidebarProps) {
  const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const itemTotal = (item.price + (item.customizationPrice || 0)) * item.quantity;
      return total + itemTotal;
    }, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = () => {
    setIsProcessingCheckout(true);
    // Simulate processing time
    setTimeout(() => {
      setIsProcessingCheckout(false);
      onClose();
      // Navigate to checkout page
      onNavigate?.('checkout');
    }, 500);
  };

  const formatCustomizations = (item: CartItem) => {
    if (!item.customizations) return '';
    
    const customizations = [];
    
    if (item.customizations.spiceLevel && item.customizations.spiceLevel !== 'Mild') {
      customizations.push(item.customizations.spiceLevel);
    }
    
    if (item.customizations.riceOption && item.customizations.riceOption !== 'Regular White Rice') {
      customizations.push(item.customizations.riceOption);
    }
    
    if (item.customizations.addOns && item.customizations.addOns.length > 0) {
      customizations.push(...item.customizations.addOns);
    }
    
    if (item.customizations.combo) {
      customizations.push(item.customizations.combo);
    }
    
    return customizations.join(', ');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Sidebar */}
          <motion.div
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-[#C6A767] to-[#D6AD60] text-white">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-6 h-6" />
                <div>
                  <h2 className="text-xl font-bold">Your Cart</h2>
                  <p className="text-white/80 text-sm">
                    {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto">
              {cartItems.length === 0 ? (
                /* Empty Cart */
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <motion.div 
                    className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4"
                    animate={{ 
                      y: [0, -8, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      ease: "easeInOut",
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    <motion.div
                      animate={{ 
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 3,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                    >
                      <ShoppingBag className="w-10 h-10 text-gray-400" />
                    </motion.div>
                  </motion.div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">Your cart is empty</h3>
                  <p className="text-gray-500 mb-6">Add some delicious items to get started!</p>
                  <Button 
                    onClick={() => {
                      onClose();
                      onNavigate?.('order-now');
                    }}
                    className="bg-[#C6A767] hover:bg-[#B8860B] text-white px-8 py-3"
                  >
                    Browse Menu
                  </Button>
                </div>
              ) : (
                /* Cart Items List */
                <div className="p-4 space-y-4">
                  {cartItems.map((item) => (
                    <motion.div
                      key={`${item.id}-${JSON.stringify(item.customizations)}`}
                      className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex space-x-4">
                        {/* Item Image */}
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        {/* Item Details */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-[#033A58] text-sm mb-1 truncate">
                            {item.name}
                          </h4>
                          
                          {/* Customizations */}
                          {formatCustomizations(item) && (
                            <p className="text-xs text-gray-500 mb-2 line-clamp-2">
                              {formatCustomizations(item)}
                            </p>
                          )}
                          
                          {/* Price and Quantity Controls */}
                          <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                              <span className="font-bold text-[#033A58]">
                                ${((item.price + (item.customizationPrice || 0)) * item.quantity).toFixed(2)}
                              </span>
                              {item.customizationPrice && item.customizationPrice > 0 && (
                                <span className="text-xs text-gray-500">
                                  Base: ${item.price.toFixed(2)} + ${item.customizationPrice.toFixed(2)}
                                </span>
                              )}
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              {/* Quantity Controls */}
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                                  className="w-7 h-7 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="font-semibold text-[#033A58] min-w-[20px] text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                  className="w-7 h-7 bg-[#C6A767] hover:bg-[#B8860B] text-white rounded-full flex items-center justify-center transition-colors"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              
                              {/* Remove Button */}
                              <button
                                onClick={() => onRemoveItem(item.id)}
                                className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer - Only show if cart has items */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-200 p-6 space-y-4 bg-gray-50">
                {/* Delivery Info */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-700 font-medium">Free Delivery</span>
                    <span className="text-green-600">✓ Qualified</span>
                  </div>
                  <p className="text-green-600 text-xs mt-1">
                    Minimum order $30 • Delivery within 5km
                  </p>
                </div>

                {/* Total */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-semibold text-[#033A58]">Total</span>
                    <p className="text-xs text-gray-500">Including taxes</p>
                  </div>
                  <span className="text-2xl font-bold text-[#033A58]">
                    ${getTotalPrice().toFixed(2)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    onClick={handleCheckout}
                    disabled={isProcessingCheckout || getTotalPrice() < 30}
                    className="w-full bg-[#C6A767] hover:bg-[#B8860B] text-white py-4 rounded-xl font-semibold text-lg relative"
                  >
                    {isProcessingCheckout ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </div>
                    ) : (
                      `Proceed to Checkout • ${getTotalItems()} items`
                    )}
                  </Button>
                  
                  {getTotalPrice() < 30 && (
                    <p className="text-center text-sm text-red-500">
                      Minimum order amount is $30. Add ${(30 - getTotalPrice()).toFixed(2)} more.
                    </p>
                  )}
                  
                  <Button
                    variant="outline"
                    onClick={() => {
                      onClose();
                      onNavigate?.('order-now');
                    }}
                    className="w-full border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767]/5"
                  >
                    Continue Shopping
                  </Button>
                </div>

                {/* Help */}
                <div className="text-center pt-2">
                  <p className="text-xs text-gray-500 mb-2">Need help with your order?</p>
                  <div className="flex justify-center space-x-4">
                    <button className="text-xs text-[#C6A767] hover:text-[#B8860B] underline">
                      Call +65 6234 5678
                    </button>
                    <button className="text-xs text-[#C6A767] hover:text-[#B8860B] underline">
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}