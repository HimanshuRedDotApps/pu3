import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ShoppingCart, ArrowLeft, X, Plus, Minus, Check } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CartItem } from '../components/CartSidebar';
import { useState } from 'react';

interface CustomizationOption {
  id: string;
  name: string;
  price: number;
  selected: boolean;
  foodType?: 'veg' | 'non-veg';
}

interface CustomizationSection {
  id: string;
  title: string;
  subtitle: string;
  maxSelections: number;
  options: CustomizationOption[];
}

interface CateringOrderPageProps {
  onNavigate?: (page: string) => void;
  onAddToCart?: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  cateringType?: 'full-setup' | 'mini-catering';
}

export default function CateringOrderPage({ onNavigate, onAddToCart, cateringType = 'full-setup' }: CateringOrderPageProps) {
  const [showCustomizationPopup, setShowCustomizationPopup] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [customizations, setCustomizations] = useState<CustomizationSection[]>([]);
  const [quantity, setQuantity] = useState(1);

  const menuItems = [
    {
      id: 'nusantara-menu-1',
      name: 'NUSANTARA MENU',
      price: 18.00,
      image: 'https://images.unsplash.com/photo-1638569099509-2f46eb4bb94e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxudXNhbnRhcmElMjBtZW51JTIwbWFsYXlzaWFuJTIwY3Vpc2luZXxlbnwxfHx8fDE3NTc3MDUwMDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Traditional Malay flavors with modern presentation'
    },
    {
      id: 'jubilee-menu-2',
      name: 'JUBILEE MENU',
      price: 21.00,
      image: 'https://images.unsplash.com/photo-1707269714960-320c5d6f47b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdWJpbGVlJTIwZmVhc3QlMjBtYWxheXNpYW4lMjBmb29kfGVufDF8fHx8MTc1NzcwNTM0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Celebration-worthy dishes with premium ingredients'
    },
    {
      id: 'joylee-buffet-3',
      name: 'Joylee Buffet',
      price: 22.00,
      image: 'https://images.unsplash.com/photo-1752584157962-8821ce8b732b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWZmZXQlMjBtYWxheXNpYW4lMjBjYXRlcmluZyUyMGZvb2R8ZW58MXx8fHwxNzU3NzA1MzQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Complete buffet experience with diverse selection'
    }
  ];

  const pageTitle = cateringType === 'full-setup' ? 'Full Set Up Catering Menu' : 'Mini Catering Menu';
  const pageDescription = cateringType === 'full-setup' 
    ? 'Complete buffet setup with full service (Minimum 50 pax)'
    : 'Convenient mini buffet and bento options (Mini Buffet: Min 15 pax, Bento: Min 20 pax)';

  const openCustomizationPopup = (item: any) => {
    setSelectedItem(item);
    setQuantity(1);
    
    // Create customization options for catering
    const defaultCustomizations: CustomizationSection[] = [
      {
        id: 'spice-level',
        title: 'Select Spice Level',
        subtitle: '(0/1)',
        maxSelections: 1,
        options: [
          { id: 'mild', name: 'Mild', price: 0, selected: true },
          { id: 'medium', name: 'Medium Spicy', price: 0, selected: false },
          { id: 'spicy', name: 'Extra Spicy', price: 2, selected: false }
        ]
      },
      {
        id: 'service-style',
        title: 'Service Style',
        subtitle: '(0/1)',
        maxSelections: 1,
        options: [
          { id: 'buffet', name: 'Buffet Style', price: 0, selected: true },
          { id: 'plated', name: 'Plated Service', price: 5, selected: false },
          { id: 'family', name: 'Family Style', price: 3, selected: false }
        ]
      },
      {
        id: 'add-ons',
        title: 'Add-ons',
        subtitle: '(0/3)',
        maxSelections: 3,
        options: [
          { id: 'extra-rice', name: 'Extra Rice Portions', price: 8, selected: false, foodType: 'veg' },
          { id: 'extra-protein', name: 'Additional Protein', price: 15, selected: false, foodType: 'non-veg' },
          { id: 'vegetarian', name: 'Vegetarian Options', price: 10, selected: false, foodType: 'veg' },
          { id: 'dessert', name: 'Traditional Desserts', price: 12, selected: false, foodType: 'veg' }
        ]
      },
      {
        id: 'setup',
        title: 'Setup Requirements',
        subtitle: '(0/1)',
        maxSelections: 1,
        options: [
          { id: 'basic', name: 'Basic Setup', price: 0, selected: true },
          { id: 'premium', name: 'Premium Setup with Decorations', price: 25, selected: false },
          { id: 'deluxe', name: 'Deluxe Setup with Live Station', price: 50, selected: false }
        ]
      },
      {
        id: 'service-duration',
        title: 'Service Duration',
        subtitle: '(0/1)',
        maxSelections: 1,
        options: [
          { id: '2hrs', name: '2 Hours', price: 0, selected: true },
          { id: '3hrs', name: '3 Hours', price: 15, selected: false },
          { id: '4hrs', name: '4 Hours', price: 30, selected: false },
          { id: 'full-day', name: 'Full Day Service', price: 60, selected: false }
        ]
      }
    ];
    
    setCustomizations(defaultCustomizations);
    setShowCustomizationPopup(true);
  };

  const closeCustomizationPopup = () => {
    setShowCustomizationPopup(false);
    setSelectedItem(null);
    setCustomizations([]);
    setQuantity(1);
  };

  const toggleCustomizationOption = (sectionId: string, optionId: string) => {
    setCustomizations(prev => prev.map(section => {
      if (section.id === sectionId) {
        const selectedCount = section.options.filter(opt => opt.selected).length;
        
        return {
          ...section,
          options: section.options.map(option => {
            if (option.id === optionId) {
              // If trying to select and already at max, don't allow
              if (!option.selected && selectedCount >= section.maxSelections) {
                return option;
              }
              // For single selection sections, deselect others
              if (!option.selected && section.maxSelections === 1) {
                section.options.forEach(opt => opt.selected = false);
              }
              return { ...option, selected: !option.selected };
            }
            // For single selection sections, deselect others when selecting a new one
            if (section.maxSelections === 1 && section.options.find(opt => opt.id === optionId && !opt.selected)) {
              return { ...option, selected: false };
            }
            return option;
          })
        };
      }
      return section;
    }));
  };

  const calculateTotalPrice = () => {
    if (!selectedItem) return 0;
    
    const basePrice = selectedItem.price;
    const customizationPrice = customizations.reduce((total, section) => {
      return total + section.options.reduce((sectionTotal, option) => {
        return sectionTotal + (option.selected ? option.price : 0);
      }, 0);
    }, 0);
    
    return (basePrice + customizationPrice) * quantity;
  };

  const addCustomizedItemToCart = () => {
    if (selectedItem && onAddToCart) {
      // Extract customizations
      const extractedCustomizations = {
        spiceLevel: customizations.find(s => s.id === 'spice-level')?.options.find(o => o.selected)?.name,
        serviceStyle: customizations.find(s => s.id === 'service-style')?.options.find(o => o.selected)?.name,
        addOns: customizations.find(s => s.id === 'add-ons')?.options.filter(o => o.selected).map(o => o.name) || [],
        setup: customizations.find(s => s.id === 'setup')?.options.find(o => o.selected)?.name,
        serviceDuration: customizations.find(s => s.id === 'service-duration')?.options.find(o => o.selected)?.name
      };

      // Calculate customization price
      const customizationPrice = customizations.reduce((total, section) => {
        return total + section.options.reduce((sectionTotal, option) => {
          return sectionTotal + (option.selected ? option.price : 0);
        }, 0);
      }, 0);

      onAddToCart({
        id: selectedItem.id,
        name: selectedItem.name,
        price: selectedItem.price,
        image: selectedItem.image,
        quantity: quantity,
        customizations: extractedCustomizations,
        customizationPrice: customizationPrice,
        category: 'Catering'
      });
      closeCustomizationPopup();
    }
  };

  const adjustQuantity = (change: number) => {
    setQuantity(prev => Math.max(1, prev + change));
  };

  return (
    <div className="min-h-screen bg-[#fefdf9] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#033A58] mb-4">{pageTitle}</h1>
            <p className="text-lg text-[#6b5b52] max-w-2xl mx-auto">{pageDescription}</p>
          </div>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 group">
                  <CardContent className="p-0">
                    <div className="relative aspect-square overflow-hidden rounded-t-lg">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-[#033A58] mb-2">{item.name}</h3>
                      <p className="text-sm text-[#6b5b52] mb-4 line-clamp-2">{item.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-[#C6A767]">S${item.price.toFixed(2)}</div>
                        <Button
                          onClick={() => openCustomizationPopup(item)}
                          className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-4 py-2"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 bg-white rounded-lg p-8 shadow-sm"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[#033A58] mb-4">Need a Custom Package?</h2>
              <p className="text-[#6b5b52] mb-6">
                Contact us for personalized catering solutions tailored to your event needs.
              </p>
              <Button
                onClick={() => onNavigate?.('contact')}
                className="bg-[#033A58] hover:bg-[#033A58]/90 text-white px-8 py-3"
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Customization Popup */}
      {showCustomizationPopup && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-2xl font-bold text-[#033A58]">Customise as per your taste</h2>
                <p className="text-gray-600 mt-1">Personalize your {selectedItem.name}</p>
              </div>
              <button
                onClick={closeCustomizationPopup}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Item Details */}
            <div className="p-6 border-b">
              <div className="flex space-x-4">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#033A58]">{selectedItem.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{selectedItem.description}</p>
                  <div className="text-lg font-semibold text-[#C6A767] mt-2">
                    S${selectedItem.price.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            {/* Customization Options */}
            <div className="p-6 space-y-6">
              {customizations.map((section) => (
                <div key={section.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-[#033A58]">{section.title}</h4>
                    <span className="text-sm text-gray-500">{section.subtitle}</span>
                  </div>
                  <div className="space-y-2">
                    {section.options.map((option) => (
                      <div
                        key={option.id}
                        className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                          option.selected
                            ? 'border-[#C6A767] bg-[#C6A767]/5'
                            : 'border-gray-200 hover:border-[#C6A767]/50'
                        }`}
                        onClick={() => toggleCustomizationOption(section.id, option.id)}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            option.selected ? 'border-[#C6A767] bg-[#C6A767]' : 'border-gray-300'
                          }`}>
                            {option.selected && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <div>
                            <span className="font-medium text-[#033A58]">{option.name}</span>
                            {option.foodType && (
                              <span className={`ml-2 text-xs px-2 py-1 rounded ${
                                option.foodType === 'veg' 
                                  ? 'bg-green-100 text-green-700' 
                                  : 'bg-red-100 text-red-700'
                              }`}>
                                {option.foodType === 'veg' ? 'Vegetarian' : 'Non-Veg'}
                              </span>
                            )}
                          </div>
                        </div>
                        {option.price > 0 && (
                          <span className="font-medium text-[#C6A767]">+S${option.price.toFixed(2)}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Quantity and Total */}
            <div className="p-6 border-t">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <span className="font-semibold text-[#033A58]">Quantity:</span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => adjustQuantity(-1)}
                      className="w-8 h-8 rounded-full border border-[#C6A767] text-[#C6A767] flex items-center justify-center hover:bg-[#C6A767] hover:text-white transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-[#033A58]">{quantity}</span>
                    <button
                      onClick={() => adjustQuantity(1)}
                      className="w-8 h-8 rounded-full border border-[#C6A767] text-[#C6A767] flex items-center justify-center hover:bg-[#C6A767] hover:text-white transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Total</div>
                  <div className="text-2xl font-bold text-[#033A58]">
                    S${calculateTotalPrice().toFixed(2)}
                  </div>
                </div>
              </div>

              <Button
                onClick={addCustomizedItemToCart}
                className="w-full bg-[#C6A767] hover:bg-[#B8860B] text-white py-3 text-lg font-semibold"
              >
                Add to Cart - S${calculateTotalPrice().toFixed(2)}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}