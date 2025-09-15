import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Star, Flame, Leaf, Plus, ShoppingCart, Heart, ChefHat } from 'lucide-react';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('signature');
  const [favorites, setFavorites] = useState<string[]>([]);

  const categories = [
    { 
      id: 'signature', 
      name: 'Signature Dishes', 
      icon: Star,
      description: 'Our most beloved creations'
    },
    { 
      id: 'main', 
      name: 'Main Courses', 
      icon: Flame,
      description: 'Hearty traditional mains'
    },
    { 
      id: 'sides', 
      name: 'Sides & Appetizers', 
      icon: Leaf,
      description: 'Perfect accompaniments'
    }
  ];

  const menuItems = {
    signature: [
      {
        id: '1',
        name: "Nasi Lemak Royale",
        description: "Our signature coconut rice served with rendang, sambal prawns, crispy anchovies, peanuts, and cucumber",
        price: "S$18.90",
        image: "https://images.unsplash.com/photo-1663861622943-d21bb13f414f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNpJTIwbGVtYWslMjBtYWxheXNpYW4lMjBmb29kfGVufDF8fHx8MTc1Njk5Mzg4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Bestseller", "Halal"],
        spicy: false,
        rating: 4.9
      },
      {
        id: '2',
        name: "Beef Rendang Premium",
        description: "Slow-cooked beef in rich coconut curry with traditional spices, tender and full of flavor",
        price: "S$22.90",
        image: "https://images.unsplash.com/photo-1565791955315-def31c729d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5kYW5nJTIwY3VycnklMjBtYWxheXNpYW4lMjBjdWlzaW5lfGVufDF8fHx8MTc1Njk5Mzg4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Chef's Choice"],
        spicy: true,
        rating: 4.8
      }
    ],
    main: [
      {
        id: '3',
        name: "Char Kway Teow",
        description: "Wok-fried flat rice noodles with prawns, Chinese sausage, eggs, and bean sprouts",
        price: "S$12.90",
        image: "https://images.unsplash.com/photo-1730177871173-94898b9a17ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWUlMjBnb3JlbmclMjBmcmllZCUyMG5vb2RsZXN8ZW58MXx8fHwxNzU2OTkzODg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Popular"],
        spicy: false,
        rating: 4.7
      },
      {
        id: '4',
        name: "Laksa Singapore",
        description: "Rich coconut curry noodle soup with prawns, fish cake, and aromatic spices",
        price: "S$14.90",
        image: "https://images.unsplash.com/photo-1741243854560-415679a0c89b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWtzYSUyMHNpbmdhcG9yZSUyMG5vb2RsZSUyMHNvdXB8ZW58MXx8fHwxNzU2OTk1MDM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Traditional"],
        spicy: true,
        rating: 4.6
      }
    ],
    sides: [
      {
        id: '5',
        name: "Satay Skewers",
        description: "Grilled marinated chicken or beef skewers served with peanut sauce and ketupat",
        price: "S$1.80/stick",
        image: "https://images.unsplash.com/photo-1624200203500-d6a3363d1272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXRheSUyMGdyaWxsZWQlMjBtZWF0JTIwc2tld2Vyc3xlbnwxfHx8fDE3NTY5OTM4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Grilled Fresh"],
        spicy: false,
        rating: 4.8
      },
      {
        id: '6',
        name: "Roti Prata",
        description: "Crispy and fluffy flatbread served with curry dipping sauce",
        price: "S$3.50",
        image: "https://images.unsplash.com/photo-1710173856676-ccdb9b297d35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3RpJTIwcHJhdGElMjBmbGF0YnJlYWQlMjBpbmRpYW58ZW58MXx8fHwxNzU2OTkzODg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Crispy"],
        spicy: false,
        rating: 4.5
      }
    ]
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-[#033A58] via-[#033A58] to-[#024A6B] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1663861622943-d21bb13f414f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNpJTIwbGVtYWslMjBtYWxheXNpYW4lMjBmb29kfGVufDF8fHx8MTc1Njk5Mzg4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')] bg-cover bg-center opacity-20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-4 md:mb-6 bg-[#C6A767]/20 text-[#C6A767] border-[#C6A767]/30 px-4 md:px-6 py-2">
              Our Menu
            </Badge>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
              Discover
              <span className="text-[#C6A767] block">Authentic Flavors</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed px-4">
              From traditional family recipes to modern interpretations, each dish is crafted with the finest ingredients 
              and authentic spices to bring you the true taste of Malay cuisine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <motion.div 
            className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-full transition-all duration-300 text-sm sm:text-base ${
                  activeCategory === category.id 
                  ? "bg-[#C6A767] text-white shadow-lg" 
                  : "border-[#C6A767] text-[#C6A767]"
                }`}
              >
                <span className="flex items-center">
                  <category.icon className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">{category.name}</span>
                  <span className="sm:hidden">{category.name.split(' ')[0]}</span>
                </span>
              </Button>
            ))}
          </motion.div>

          {/* Category Description */}
          <motion.div 
            className="text-center mb-12"
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-lg text-gray-600">
              {categories.find(cat => cat.id === activeCategory)?.description}
            </p>
          </motion.div>

          {/* Menu Items Grid */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeCategory}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 md:gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {menuItems[activeCategory].map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="sm:hidden overflow-hidden border-0 shadow-lg bg-white rounded-lg">
                    {/* Mobile Layout - Direct container without Card wrapper */}
                    <div className="relative flex flex-col">
                      {/* Image Container - Fixed height with no spacing */}
                      <div className="h-44 w-full overflow-hidden bg-gray-100 relative flex-shrink-0">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover object-center block"
                        />
                        
                        {/* Rating overlay */}
                        <div className="absolute bottom-2 left-2 flex items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                          <Star className="w-3 h-3 text-[#C6A767] fill-current mr-1" />
                          <span className="text-xs font-medium text-[#033A58]">{item.rating}</span>
                        </div>
                        
                        {/* Spicy Badge */}
                        {item.spicy && (
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-red-500 text-white text-xs px-2 py-1">
                              <Flame className="w-3 h-3 mr-1" />
                              Spicy
                            </Badge>
                          </div>
                        )}

                        {/* Favorite Button */}
                        <button
                          className="absolute top-2 right-2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
                          onClick={() => toggleFavorite(item.id)}
                        >
                          <Heart 
                            className={`w-4 h-4 transition-colors duration-200 ${
                              favorites.includes(item.id) 
                                ? 'text-red-500 fill-current' 
                                : 'text-gray-400'
                            }`} 
                          />
                        </button>
                      </div>
                      
                      {/* Content Area - Compact padding, attached directly to image */}
                      <div className="p-3 flex-1">
                        <div className="flex flex-wrap gap-1 mb-2">
                          {item.badges.map((badge, badgeIndex) => (
                            <Badge 
                              key={badgeIndex}
                              className="bg-[#C6A767]/10 text-[#C6A767] border-[#C6A767]/20 text-xs px-2 py-0.5"
                            >
                              {badge}
                            </Badge>
                          ))}
                        </div>
                        
                        <h3 className="text-base font-bold text-[#033A58] mb-1 leading-tight">{item.name}</h3>
                        <p className="text-gray-600 mb-3 leading-relaxed text-xs line-clamp-2">{item.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-[#C6A767]">{item.price}</span>
                          <div className="flex gap-1">
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="border-[#C6A767] text-[#C6A767] p-1.5 h-7 w-7"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              className="bg-[#C6A767] text-white text-xs px-2 py-1.5 h-7"
                            >
                              <ShoppingCart className="w-3 h-3 mr-1" />
                              Add
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Layout - Keep Card wrapper for desktop */}
                  <Card className="hidden sm:block overflow-hidden border-0 shadow-lg bg-white rounded-lg h-full gap-0">
                    {/* Desktop/Tablet Layout */}
                    <div className="md:flex">
                      <div className="md:w-2/5 relative">
                        <div className="aspect-square md:aspect-auto md:h-full overflow-hidden bg-gray-100">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover object-center"
                          />
                          
                          {/* Rating overlay - always visible */}
                          <div className="absolute bottom-3 left-3 flex items-center bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                            <Star className="w-4 h-4 text-[#C6A767] fill-current mr-1" />
                            <span className="text-sm font-medium text-[#033A58]">{item.rating}</span>
                          </div>
                        </div>
                        
                        {/* Spicy Badge */}
                        {item.spicy && (
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-red-500 text-white">
                              <Flame className="w-3 h-3 mr-1" />
                              Spicy
                            </Badge>
                          </div>
                        )}

                        {/* Favorite Button - always visible */}
                        <button
                          className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
                          onClick={() => toggleFavorite(item.id)}
                        >
                          <Heart 
                            className={`w-5 h-5 transition-colors duration-200 ${
                              favorites.includes(item.id) 
                                ? 'text-red-500 fill-current' 
                                : 'text-gray-400'
                            }`} 
                          />
                        </button>
                      </div>
                      
                      <div className="md:w-3/5 p-4 sm:p-6 md:p-8">
                        <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                          {item.badges.map((badge, badgeIndex) => (
                            <Badge 
                              key={badgeIndex}
                              className="bg-[#C6A767]/10 text-[#C6A767] border-[#C6A767]/20 text-xs sm:text-sm"
                            >
                              {badge}
                            </Badge>
                          ))}
                        </div>
                        
                        <h3 className="text-xl sm:text-2xl font-bold text-[#033A58] mb-2 sm:mb-3">{item.name}</h3>
                        <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">{item.description}</p>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <span className="text-2xl sm:text-3xl font-bold text-[#C6A767]">{item.price}</span>
                          <div className="flex gap-2 sm:gap-3">
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="border-[#C6A767] text-[#C6A767] p-2 sm:px-3 sm:py-2"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              className="bg-[#C6A767] text-white text-xs sm:text-sm px-3 sm:px-4 py-2"
                            >
                              <ShoppingCart className="w-4 h-4 mr-1 sm:mr-2" />
                              <span className="hidden sm:inline">Add to Cart</span>
                              <span className="sm:hidden">Add</span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Chef's Recommendation */}
          <motion.div 
            className="mt-16 sm:mt-20 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-[#C6A767]/5 to-[#D6AD60]/5 rounded-2xl p-6 sm:p-8 md:p-12 border border-[#C6A767]/20">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#C6A767] to-[#D6AD60] rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <ChefHat className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold text-[#033A58] mb-3 sm:mb-4">
                Want to See More?
              </h3>
              <p className="text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
                Explore our complete menu with full descriptions, nutritional information, 
                and seasonal specials available for download.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-[#C6A767] text-[#C6A767] px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base"
                >
                  <span className="hidden sm:inline">Download Full Menu PDF</span>
                  <span className="sm:hidden">Download Menu</span>
                </Button>
                <Button 
                  size="lg" 
                  className="bg-[#033A58] text-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base"
                >
                  <span className="hidden sm:inline">Order Online for Takeaway</span>
                  <span className="sm:hidden">Order Online</span>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}