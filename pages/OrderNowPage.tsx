import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { X, Plus, Minus, Check, Star, MapPin, Clock, ChevronDown } from 'lucide-react';
import deliveryBannerImage from 'figma:asset/661e5f500b1eeee0d557ca125506ddf03cd83776.png';
import { CartItem } from '../components/CartSidebar';

interface CustomizationOption {
  id: string;
  name: string;
  price: number;
  selected: boolean;
  foodType?: 'veg' | 'non-veg'; // Added food type classification
}

interface CustomizationSection {
  id: string;
  title: string;
  subtitle: string;
  maxSelections: number;
  options: CustomizationOption[];
}

interface OrderNowPageProps {
  onAddToCart?: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
}

export default function OrderNowPage({ onAddToCart }: OrderNowPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('bundles');
  const [cart, setCart] = useState<{[key: string]: number}>({});
  const [showCustomizationPopup, setShowCustomizationPopup] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [customizations, setCustomizations] = useState<CustomizationSection[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [expandedItems, setExpandedItems] = useState<{[key: string]: boolean}>({});
  const [showDishDetailsPopup, setShowDishDetailsPopup] = useState(false);
  const [selectedDishForDetails, setSelectedDishForDetails] = useState<any>(null);
  const [showAddressPopup, setShowAddressPopup] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'delivery' | 'pickup'>('delivery');
  const [address, setAddress] = useState('');
  const [selectedPickupLocation, setSelectedPickupLocation] = useState('');
  const [showDateTimePopup, setShowDateTimePopup] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [timeSlots, setTimeSlots] = useState([
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
  ]);

  const availableDates = [
    'Today, Sep 8', 'Tomorrow, Sep 9', 'Wed, Sep 10', 'Thu, Sep 11', 
    'Fri, Sep 12', 'Sat, Sep 13', 'Sun, Sep 14'
  ];

  const categories = [
    { id: 'bundles', name: 'Bundles & Mini Platters', active: true },
    { id: 'starters', name: 'Starters', active: false },
    { id: 'mains', name: 'Mains', active: false },
    { id: 'sharing', name: 'Sharing', active: false },
    { id: 'desserts', name: 'Desserts', active: false },
    { id: 'extras', name: 'Extras', active: false },
    { id: 'nonalcoholic', name: 'Non-Alcoholic Beverages', active: false },
    { id: 'alcoholic', name: 'Alcoholic Beverages', active: false }
  ];

  const pickupLocations = [
    {
      id: 'main-restaurant',
      name: 'Main Restaurant',
      address: '#02-03 100 Orchard Rd, Singapore 238840',
      timing: 'Open daily: 11:00 AM - 10:00 PM',
      description: 'Our flagship location with full menu availability'
    },
    {
      id: 'plaza-singapura',
      name: 'Plaza Singapura Outlet',
      address: '#04-12 Plaza Singapura, 68 Orchard Rd, Singapore 238839',
      timing: 'Open daily: 10:00 AM - 9:30 PM',
      description: 'Express counter with popular items only'
    },
    {
      id: 'clarke-quay',
      name: 'Clarke Quay Branch',
      address: '#01-15 Clarke Quay Central, 6 Eu Tong Sen St, Singapore 059817',
      timing: 'Open daily: 12:00 PM - 11:00 PM',
      description: 'Waterfront location with outdoor seating'
    }
  ];

  const menuItems = {
    bundles: [
      {
        id: 'lemak-bundle-2',
        name: 'LEMAK BUNDLE FOR 2',
        description: 'A hearty sharing set perfect for two, featuring our house favourites. Includes x2 Traditional Nasi Lemak, x1 Signature Ayam Goreng...',
        price: 62.00,
        image: 'https://images.unsplash.com/photo-1707032207662-6e0b71e24628?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNpJTIwbGVtYWslMjBmb29kJTIwZmVhc3R8ZW58MXx8fHwxNzU3MzE3NzAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      },
      {
        id: 'family-feast-4',
        name: 'FAMILY FEAST FOR 4',
        description: 'Perfect for sharing, this hearty spread brings together our most-loved dishes, thoughtfully portioned for four. Includes 1x Gado Gado, 1x...',
        price: 118.00,
        image: 'https://images.unsplash.com/photo-1634024262698-8436b2fd4144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      },
      {
        id: 'kampung-spread-8',
        name: 'KAMPUNG SPREAD FOR 8',
        description: 'A generous feast made for sharing, bringing together the rich and comforting flavours of the kampung. Perfect for family gatherings...',
        price: 248.00,
        image: 'https://images.unsplash.com/photo-1566469503247-ea0307a39dee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      }
    ],
    starters: [
      {
        id: 'satay-platter',
        name: 'CHICKEN SATAY PLATTER',
        description: 'Traditional grilled chicken skewers served with peanut sauce and cucumber salad',
        price: 18.00,
        image: 'https://images.unsplash.com/photo-1596040057820-276b28394bc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=rb-4.1.0&q=80&w=400'
      },
      {
        id: 'spring-rolls',
        name: 'FRESH SPRING ROLLS',
        description: 'Hand-rolled fresh vegetables with herbs and served with sweet chili sauce',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1596040119877-57588ba5b38d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=rb-4.1.0&q=80&w=400'
      }
    ],
    mains: [
      {
        id: 'nasi-lemak',
        name: 'TRADITIONAL NASI LEMAK',
        description: 'Coconut rice with sambal, anchovies, egg, and your choice of protein',
        price: 16.00,
        image: 'https://images.unsplash.com/photo-1663861622943-d21bb13f414f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=rb-4.1.0&q=80&w=400'
      },
      {
        id: 'rendang',
        name: 'BEEF RENDANG',
        description: 'Slow-cooked beef in rich coconut curry with aromatic spices',
        price: 22.00,
        image: 'https://images.unsplash.com/photo-1596040057820-276b28394bc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=rb-4.1.0&q=80&w=400'
      }
    ]
  };

  const currentItems = menuItems[selectedCategory as keyof typeof menuItems] || [];

  const addToCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const getCategoryTitle = (categoryId: string) => {
    switch(categoryId) {
      case 'bundles': return 'BUNDLES & MINI PLATTERS';
      case 'starters': return 'STARTERS';
      case 'mains': return 'MAINS';
      case 'sharing': return 'SHARING PLATES';
      case 'desserts': return 'DESSERTS';
      case 'extras': return 'EXTRAS';
      case 'nonalcoholic': return 'NON-ALCOHOLIC BEVERAGES';
      case 'alcoholic': return 'ALCOHOLIC BEVERAGES';
      default: return 'OUR MENU';
    }
  };

  const openCustomizationPopup = (item: any) => {
    setSelectedItem(item);
    setQuantity(1);
    
    // Create customization options based on item type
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
        id: 'rice-option',
        title: 'Select Rice Option',
        subtitle: '(0/1)',
        maxSelections: 1,
        options: [
          { id: 'regular', name: 'Regular White Rice', price: 0, selected: true, foodType: 'veg' },
          { id: 'coconut', name: 'Coconut Rice', price: 3, selected: false, foodType: 'veg' },
          { id: 'brown', name: 'Brown Rice', price: 2, selected: false, foodType: 'veg' }
        ]
      },
      {
        id: 'add-ons',
        title: 'Add-ons',
        subtitle: '(0/3)',
        maxSelections: 3,
        options: [
          { id: 'sambal', name: 'Extra Sambal', price: 2, selected: false, foodType: 'veg' },
          { id: 'peanuts', name: 'Roasted Peanuts', price: 3, selected: false, foodType: 'veg' },
          { id: 'pickles', name: 'Acar Pickles', price: 2, selected: false, foodType: 'veg' },
          { id: 'egg', name: 'Fried Egg', price: 4, selected: false, foodType: 'non-veg' }
        ]
      },
      {
        id: 'cutlery',
        title: 'Cutlery (Tissue, Fork and Spoon)',
        subtitle: '(0/1)',
        maxSelections: 1,
        options: [
          { id: 'no-cutlery', name: 'No Cutlery Needed', price: 0, selected: true },
          { id: 'cutlery-1', name: '1 Set of Cutlery', price: 0, selected: false },
          { id: 'cutlery-2', name: '2 Sets of Cutlery', price: 0, selected: false },
          { id: 'cutlery-3', name: '3 Sets of Cutlery', price: 0, selected: false },
          { id: 'cutlery-4', name: '4 Sets of Cutlery', price: 0, selected: false },
          { id: 'cutlery-5', name: '5+ Sets of Cutlery', price: 0, selected: false }
        ]
      },
      {
        id: 'combo',
        title: 'Make It A Combo',
        subtitle: '(0/1)',
        maxSelections: 1,
        options: [
          { id: 'regular-combo', name: 'Regular Combo (Drink + Dessert)', price: 8, selected: false },
          { id: 'premium-combo', name: 'Premium Combo (Fresh Juice + Kuih)', price: 12, selected: false }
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
        riceOption: customizations.find(s => s.id === 'rice-option')?.options.find(o => o.selected)?.name,
        addOns: customizations.find(s => s.id === 'add-ons')?.options.filter(o => o.selected).map(o => o.name) || [],
        cutlery: customizations.find(s => s.id === 'cutlery')?.options.find(o => o.selected)?.name,
        combo: customizations.find(s => s.id === 'combo')?.options.find(o => o.selected)?.name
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
        customizationPrice: customizationPrice
      });
      closeCustomizationPopup();
    }
  };

  const adjustQuantity = (change: number) => {
    setQuantity(prev => Math.max(1, prev + change));
  };

  const toggleItemExpansion = (itemId: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const openDishDetailsPopup = (item: any) => {
    setSelectedDishForDetails(item);
    setShowDishDetailsPopup(true);
  };

  const closeDishDetailsPopup = () => {
    setShowDishDetailsPopup(false);
    setSelectedDishForDetails(null);
  };

  return (
    <div className="min-h-screen bg-[#fefdf9] pt-20">
      {/* Menu Interface */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Desktop Layout: Sidebar Left + Content Right */}
        <div className="hidden lg:flex gap-8">
          {/* Desktop Sidebar Menu Categories */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden sticky top-24">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-[#033A58]">OUR MENU</h2>
              </div>
              <div className="py-2">
                {categories.map((category) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-6 py-4 transition-all duration-200 relative ${
                      selectedCategory === category.id
                        ? 'text-[#C6A767] border-l-4 border-[#C6A767]'
                        : 'text-[#033A58] hover:text-[#C6A767]'
                    }`}
                    whileHover={{ x: selectedCategory === category.id ? 0 : 0 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <span className="block">
                      {category.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Main Content */}
          <div className="flex-1">
            {/* Category Header */}
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold text-[#033A58] mb-2">
                {getCategoryTitle(selectedCategory)}
              </h1>
              <div className="w-24 h-1 bg-[#C6A767] rounded-full"></div>
            </motion.div>

            {/* Desktop Menu Items Grid */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {currentItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="overflow-hidden transition-all duration-300 bg-white border border-gray-200">
                    <CardContent className="p-0">
                      {/* Food Image */}
                      <div className="aspect-[4/3] overflow-hidden">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-[#033A58] mb-3 tracking-wide">
                          {item.name}
                        </h3>
                        <div className="mb-4">
                          <p className={`text-gray-600 text-sm leading-relaxed ${
                            !expandedItems[item.id] ? 'line-clamp-3' : ''
                          }`}>
                            {item.description}
                          </p>
                          {item.description.length > 100 && (
                            <button
                              onClick={() => openDishDetailsPopup(item)}
                              className="text-[#C6A767] hover:text-[#B8860B] text-sm font-medium mt-2 transition-colors duration-200"
                            >
                              Read more
                            </button>
                          )}
                        </div>
                        
                        {/* Price and Add Button */}
                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold text-[#033A58]">
                            ${item.price.toFixed(2)}
                          </div>
                          <div>
                            <Button 
                              onClick={() => openCustomizationPopup(item)}
                              className="bg-[#C6A767] text-white px-8 py-2 rounded-full font-semibold"
                            >
                              Add
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Desktop Empty State */}
            {currentItems.length === 0 && (
              <motion.div 
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-500 mb-2">Coming Soon</h3>
                <p className="text-gray-400">Items for this category will be available soon.</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Mobile & Tablet Layout: Top Categories + Bottom Cards */}
        <div className="lg:hidden">
          {/* Mobile Top Scrollable Categories */}
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-[#033A58] mb-4 px-1">OUR MENU</h2>
            <div className="flex gap-3 overflow-x-auto pb-4 px-1 scrollbar-hide">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex-shrink-0 px-4 py-3 rounded-full border-2 transition-all duration-300 whitespace-nowrap ${
                    selectedCategory === category.id
                      ? 'bg-[#C6A767] border-[#C6A767] text-white shadow-lg'
                      : 'bg-white border-gray-200 text-[#033A58] hover:border-[#C6A767] hover:text-[#C6A767]'
                  }`}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <span className="text-sm font-medium">
                    {category.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Mobile Category Title */}
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-2xl md:text-3xl font-bold text-[#033A58] mb-2">
              {getCategoryTitle(selectedCategory)}
            </h1>
            <div className="w-20 h-1 bg-[#C6A767] rounded-full"></div>
          </motion.div>

          {/* Mobile Full-Width Menu Items */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {currentItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-0">
                    <div className="flex">
                      {/* Mobile Image - Left Side */}
                      <div className="w-24 sm:w-32 flex-shrink-0">
                        <div className="aspect-square overflow-hidden">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      
                      {/* Mobile Content - Right Side */}
                      <div className="flex-1 p-4 flex flex-col justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-[#033A58] mb-2 leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-3">
                            {item.description}
                          </p>
                        </div>
                        
                        {/* Price and Add Button */}
                        <div className="flex items-center justify-between">
                          <div className="text-xl font-bold text-[#033A58]">
                            ${item.price.toFixed(2)}
                          </div>
                          <div className="flex gap-2">
                            {item.description.length > 100 && (
                              <Button 
                                onClick={() => openDishDetailsPopup(item)}
                                variant="outline"
                                size="sm"
                                className="border-[#C6A767] text-[#C6A767] px-3 py-1 text-xs"
                              >
                                Details
                              </Button>
                            )}
                            <Button 
                              onClick={() => openCustomizationPopup(item)}
                              size="sm"
                              className="bg-[#C6A767] text-white px-4 py-1 text-sm rounded-full font-semibold"
                            >
                              Add
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Mobile Empty State */}
          {currentItems.length === 0 && (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-gray-400 mb-4">
                <motion.div
                  animate={{
                    rotate: 360,
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    rotate: {
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear"
                    },
                    scale: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                  className="w-12 h-12 mx-auto"
                >
                  <Clock className="w-full h-full" />
                </motion.div>
              </div>
              <h3 className="text-lg font-semibold text-gray-500 mb-2">Coming Soon</h3>
              <p className="text-gray-400 text-sm">Items for this category will be available soon.</p>
            </motion.div>
          )}
        </div>

        {/* Delivery Info Section */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-[#C6A767] to-[#D6AD60] text-white p-6 sm:p-8 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-4">Delivery Information</h2>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-sm sm:text-base">Free delivery within 5km radius</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-sm sm:text-base">30-45 minutes delivery time</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-sm sm:text-base">Minimum order: $30</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-sm sm:text-base">Self-collect ready in 15-20 minutes</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-lg sm:text-xl font-semibold mb-4">Need Help Ordering?</h3>
              <div className="space-y-3">
                <Button className="bg-white text-[#C6A767] hover:bg-gray-100 w-full text-sm sm:text-base">
                  Call +65 6234 5678
                </Button>
                <Button variant="outline" className="border-white text-[#C6A767] hover:bg-white hover:text-[#C6A767] w-full text-sm sm:text-base">
                  WhatsApp Order
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Customization Popup */}
      {showCustomizationPopup && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#033A58]">
                    {selectedItem.name} • ${selectedItem.price.toFixed(2)}
                  </h2>
                  <h3 className="text-2xl font-bold text-gray-700 mt-2">
                    Customise as per your taste
                  </h3>
                </div>
                <button 
                  onClick={closeCustomizationPopup}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
            </div>

            {/* Customization Options */}
            <div className="p-6 space-y-8">
              {customizations.map((section) => (
                <div key={section.id} className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-700">
                    {section.title} {section.subtitle}
                  </h4>
                  
                  <div className="space-y-3">
                    {section.options.map((option) => (
                      <div 
                        key={option.id}
                        className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                        onClick={() => toggleCustomizationOption(section.id, option.id)}
                      >
                        <div className="flex items-center space-x-3">
                          {!['combo', 'cutlery', 'spice-level'].includes(section.id) && (
                            <div className={`w-5 h-5 border-2 ${
                              option.foodType === 'non-veg' 
                                ? 'border-red-600' 
                                : 'border-green-600'
                            } bg-white flex items-center justify-center`}>
                              <div className={`w-3 h-3 rounded-sm ${
                                option.foodType === 'non-veg' 
                                  ? 'bg-red-600' 
                                  : 'bg-green-600'
                              }`}></div>
                            </div>
                          )}
                          <span className="text-gray-700 font-medium">
                            {option.name}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          {option.price > 0 && (
                            <span className="text-green-600 font-medium">
                              + ${option.price}
                            </span>
                          )}
                          <div className={`w-5 h-5 border-2 rounded ${
                            option.selected 
                              ? 'border-green-500 bg-green-500' 
                              : 'border-gray-300'
                          }`}>
                            {option.selected && (
                              <div className="w-full h-full flex items-center justify-center">
                                <Check className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Quantity Selector */}
              <div className="flex items-center justify-between border-t pt-6">
                <span className="text-lg font-semibold text-gray-700">Quantity</span>
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => adjustQuantity(-1)}
                    className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-lg font-semibold text-[#033A58] min-w-8 text-center">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => adjustQuantity(1)}
                    className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-2xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-gray-500 line-through text-lg">
                    ${(selectedItem.price * quantity).toFixed(2)}
                  </span>
                  <span className="text-2xl font-bold text-[#033A58] ml-2">
                    ${calculateTotalPrice().toFixed(2)}
                  </span>
                </div>
              </div>
              
              <Button 
                onClick={addCustomizedItemToCart}
                className="w-full bg-[#C6A767] hover:bg-[#B8860B] text-white py-4 rounded-xl font-semibold text-lg"
              >
                Add Item to cart
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Dish Details Popup */}
      {showDishDetailsPopup && selectedDishForDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Large Food Image */}
            <div className="relative aspect-[4/3] overflow-hidden sticky top-0 z-10">
              <ImageWithFallback
                src={selectedDishForDetails.image}
                alt={selectedDishForDetails.name}
                className="w-full h-full object-cover"
              />
              {/* Close Button */}
              <button 
                onClick={closeDishDetailsPopup}
                className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
              
              {/* Bestseller Badge */}
              <div className="absolute top-4 left-4">
                <div className="flex items-center space-x-2 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  <div className="w-3 h-3 bg-green-400 rounded-sm"></div>
                  <span>Bestseller</span>
                </div>
              </div>
            </div>

            {/* Content Section - Scrollable */}
            <div className="p-6">
              {/* Title and Price */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-[#033A58] mb-2">
                    {selectedDishForDetails.name}
                  </h2>
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-2xl font-bold text-[#033A58]">
                      ${selectedDishForDetails.price.toFixed(2)}
                    </span>
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-[#C6A767] text-[#C6A767]" />
                      <span className="font-semibold text-[#033A58]">4.2</span>
                      <span className="text-gray-500 text-sm">(4.4K+)</span>
                    </div>
                  </div>
                </div>
                
                {/* ADD Button */}
                <div className="ml-4">
                  <Button 
                    onClick={() => {
                      closeDishDetailsPopup();
                      openCustomizationPopup(selectedDishForDetails);
                    }}
                    className="bg-[#C6A767] hover:bg-[#B8860B] text-white px-8 py-3 rounded-xl font-semibold text-lg"
                  >
                    ADD
                  </Button>
                  <p className="text-xs text-gray-500 text-center mt-2">Customisable</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {selectedDishForDetails.description}
                </p>
                
                {/* Includes Section */}
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <h3 className="text-lg font-semibold text-[#033A58] mb-3">Includes:</h3>
                  <div className="grid grid-cols-1 gap-2 text-sm text-gray-700">
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full"></div>
                      <span>Nasi Putih</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full"></div>
                      <span>Ayam Lemak Cili Padi (Chicken)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full"></div>
                      <span>Daging Rendang (Beef)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full"></div>
                      <span>Sambal Goreng Tahu Tempe</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full"></div>
                      <span>Terong Belado</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full"></div>
                      <span>Paru Goreng Rempah (Beef Lungs)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full"></div>
                      <span>Bagerdil</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full"></div>
                      <span>Serunding</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full"></div>
                      <span>Urap</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full"></div>
                      <span>Sambal Belacan</span>
                    </div>
                  </div>
                </div>

                {/* No Beef Option */}
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-4">
                  <h4 className="font-semibold text-[#033A58] mb-2">** FOR "NO BEEF"</h4>
                  <div className="text-sm text-gray-700 space-y-1">
                    <div className="flex items-center space-x-2">
                      <span>• Daging Rendang (Beef) → Sambal Sotong</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>• Paru Goreng Rempah (Beef Lungs) → Sambal Telur</span>
                    </div>
                  </div>
                </div>

                {/* Important Notes */}
                <div className="space-y-2 text-xs text-gray-500 pb-4">
                  <p className="italic">(Photo is for illustration only)</p>
                  <p className="font-medium">** No cutlery provided</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Address Selection Popup */}
      {showAddressPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className="bg-white rounded-2xl max-w-md w-full shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              {/* Tabs */}
              <div className="flex">
                <button
                  onClick={() => setSelectedTab('delivery')}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    selectedTab === 'delivery'
                      ? 'text-[#C6A767] border-b-2 border-[#C6A767]'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Delivery
                </button>
                <button
                  onClick={() => setSelectedTab('pickup')}
                  className={`px-4 py-2 text-sm font-medium ml-6 transition-colors ${
                    selectedTab === 'pickup'
                      ? 'text-[#C6A767] border-b-2 border-[#C6A767]'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Pickup
                </button>
              </div>
              
              {/* Close Button */}
              <button 
                onClick={() => setShowAddressPopup(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-xl font-semibold text-[#033A58] mb-6">
                {selectedTab === 'delivery' ? 'WHERE SHOULD WE DELIVER TO?' : 'SELECT PICKUP LOCATION'}
              </h2>
              
              <div className="space-y-4">
                {selectedTab === 'delivery' ? (
                  <div>
                    <input
                      type="text"
                      placeholder="Enter your delivery address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pickupLocations.map((location) => (
                      <div
                        key={location.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                          selectedPickupLocation === location.id
                            ? 'border-[#C6A767] bg-[#C6A767]/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setSelectedPickupLocation(location.id)}
                      >
                        <div className="flex items-start space-x-3">
                          {/* Radio Button */}
                          <div className="mt-1">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              selectedPickupLocation === location.id
                                ? 'border-[#C6A767] bg-[#C6A767]'
                                : 'border-gray-300'
                            }`}>
                              {selectedPickupLocation === location.id && (
                                <div className="w-full h-full flex items-center justify-center">
                                  <Check className="w-3 h-3 text-white" />
                                </div>
                              )}
                            </div>
                          </div>
                          
                          {/* Location Details */}
                          <div className="flex-1">
                            <h3 className="font-semibold text-[#033A58] mb-1">{location.name}</h3>
                            <p className="text-gray-600 text-sm mb-1">{location.address}</p>
                            <p className="text-gray-500 text-xs mb-2">{location.timing}</p>
                            <p className="text-gray-500 text-xs italic">{location.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                <Button 
                  onClick={() => {
                    setShowAddressPopup(false);
                    // Here you would typically save the address/location
                  }}
                  className="w-full bg-[#C6A767] hover:bg-[#B8860B] text-white py-3 rounded-lg font-semibold"
                  disabled={selectedTab === 'delivery' ? !address.trim() : !selectedPickupLocation}
                >
                  Confirm {selectedTab === 'delivery' ? 'Delivery Address' : 'Pickup Location'}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Date/Time Selection Popup */}
      {showDateTimePopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className="bg-white rounded-2xl max-w-lg w-full shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-[#033A58]">SELECT DATE & TIME</h2>
              <button 
                onClick={() => setShowDateTimePopup(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Date Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-[#033A58] mb-4">Choose Date</h3>
                <div className="grid grid-cols-2 gap-3">
                  {availableDates.map((date, index) => (
                    <button
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`p-3 text-left rounded-lg border transition-colors duration-200 ${
                        selectedDate === date
                          ? 'border-[#C6A767] bg-[#C6A767]/10 text-[#C6A767]'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      <div className="font-medium">{date}</div>
                      {index === 0 && (
                        <div className="text-xs text-gray-500 mt-1">Available now</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slot Selection */}
              {selectedDate && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-[#033A58] mb-4">Choose Time Slot</h3>
                  <div className="grid grid-cols-3 gap-2 max-h-60 overflow-y-auto">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTimeSlot(time)}
                        className={`p-3 text-center rounded-lg border transition-colors duration-200 ${
                          selectedTimeSlot === time
                            ? 'border-[#C6A767] bg-[#C6A767]/10 text-[#C6A767]'
                            : 'border-gray-200 hover:border-gray-300 text-gray-700'
                        }`}
                      >
                        <div className="font-medium">{time}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Confirm Button */}
              <Button 
                onClick={() => {
                  setShowDateTimePopup(false);
                }}
                className="w-full bg-[#C6A767] hover:bg-[#B8860B] text-white py-3 rounded-lg font-semibold"
                disabled={!selectedDate || !selectedTimeSlot}
              >
                Confirm Date & Time
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}