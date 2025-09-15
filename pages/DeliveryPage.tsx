import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function DeliveryPage() {
  const [selectedCategory, setSelectedCategory] = useState('bundles');
  const [cart, setCart] = useState<{[key: string]: number}>({});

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

  const menuItems = {
    bundles: [
      {
        id: 'lemak-bundle-2',
        name: 'LEMAK BUNDLE FOR 2',
        description: 'A hearty sharing set perfect for two, featuring our house favourites. Includes x2 Traditional Nasi Lemak, x1 Signature Ayam Goreng...',
        price: 62.00,
        image: 'https://images.unsplash.com/photo-1707032207662-6e0b71e24628?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNpJTIwbGVtYWslMjBtYWxheXNpYW4lMjBmb29kJTIwYnVuZGxlfGVufDF8fHx8MTc1NzMxNzY5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      },
      {
        id: 'family-feast-4',
        name: 'FAMILY FEAST FOR 4',
        description: 'Perfect for sharing, this hearty spread brings together our most-loved dishes, thoughtfully portioned for four. Includes 1x Gado Gado, 1x...',
        price: 118.00,
        image: 'https://images.unsplash.com/photo-1634024262698-8436b2fd4144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      },
      {
        id: 'kampung-spread-8',
        name: 'KAMPUNG SPREAD FOR 8',
        description: 'A generous feast made for sharing, bringing together the rich and comforting flavours of the kampung. Perfect for family gatherings...',
        price: 248.00,
        image: 'https://images.unsplash.com/photo-1566469503247-ea0307a39dee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxrYW1wdW5nJTIwc3ByZWFkJTIwbWFsYXlzaWFuJTIwYnVmZmV0JTIwZmVhc3R8ZW58MXx8fHwxNzU3MzE3NzAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      }
    ],
    starters: [
      {
        id: 'satay-platter',
        name: 'CHICKEN SATAY PLATTER',
        description: 'Traditional grilled chicken skewers served with peanut sauce and cucumber salad',
        price: 18.00,
        image: 'https://images.unsplash.com/photo-1596040057820-276b28394bc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=400'
      },
      {
        id: 'spring-rolls',
        name: 'FRESH SPRING ROLLS',
        description: 'Hand-rolled fresh vegetables with herbs and served with sweet chili sauce',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1596040119877-57588ba5b38d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=400'
      }
    ],
    mains: [
      {
        id: 'nasi-lemak',
        name: 'TRADITIONAL NASI LEMAK',
        description: 'Coconut rice with sambal, anchovies, egg, and your choice of protein',
        price: 16.00,
        image: 'https://images.unsplash.com/photo-1663861622943-d21bb13f414f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=400'
      },
      {
        id: 'rendang',
        name: 'BEEF RENDANG',
        description: 'Slow-cooked beef in rich coconut curry with aromatic spices',
        price: 22.00,
        image: 'https://images.unsplash.com/photo-1596040057820-276b28394bc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=400'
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

  return (
    <div className="min-h-screen bg-[#fefdf9] pt-20">
      {/* Menu Interface */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Menu Categories */}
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

          {/* Main Content */}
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

            {/* Menu Items Grid */}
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
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 bg-white border border-gray-200">
                    <CardContent className="p-0">
                      {/* Food Image */}
                      <div className="aspect-[4/3] overflow-hidden">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                      
                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-[#033A58] mb-3 tracking-wide">
                          {item.name}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                          {item.description}
                        </p>
                        
                        {/* Price and Add Button */}
                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold text-[#033A58]">
                            ${item.price.toFixed(2)}
                          </div>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Button 
                              onClick={() => addToCart(item.id)}
                              className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8 py-2 rounded-full font-semibold transition-all duration-200"
                            >
                              Add
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Empty State */}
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

        {/* Delivery Info Section */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-[#C6A767] to-[#D6AD60] text-white p-8 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Delivery Information</h2>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Free delivery within 5km radius</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>30-45 minutes delivery time</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Minimum order: $30</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Self-collect ready in 15-20 minutes</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">Need Help Ordering?</h3>
              <div className="space-y-3">
                <Button className="bg-white text-[#C6A767] hover:bg-gray-100 w-full">
                  Call +65 6234 5678
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#C6A767] w-full">
                  WhatsApp Order
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}