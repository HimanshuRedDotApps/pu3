import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import ItemCustomizationModal from '../components/ItemCustomizationModal';
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Star, 
  Package, 
  Heart, 
  Gift, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Truck, 
  MessageSquare,
  Settings,
  LogOut,
  Crown,
  Coins,
  Award,
  Camera,
  Edit3,
  CreditCard,
  Bell,
  Shield,
  X,
  Plus,
  Minus,
  Check
} from 'lucide-react';
import { User as UserType } from '../App';
import { PageName } from '../components/Router';
import { CartItem } from '../components/CartSidebar';

interface DashboardPageProps {
  user?: UserType | null;
  onNavigate?: (page: PageName) => void;
  onLogout?: () => void;
  onAddToCart?: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
}

export default function DashboardPage({ user, onNavigate, onLogout, onAddToCart }: DashboardPageProps) {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Customization modal state
  const [isCustomizationModalOpen, setIsCustomizationModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [customizations, setCustomizations] = useState<any[]>([]);
  const [quantity, setQuantity] = useState(1);
  
  // Notification settings state
  const [notificationSettings, setNotificationSettings] = useState({
    orderUpdates: true,
    promotionalOffers: true,
    reservationReminders: true,
    loyaltyUpdates: false
  });

  // Toggle notification setting
  const toggleNotificationSetting = (setting: keyof typeof notificationSettings) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#fefdf9] pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#033A58] mb-4">Please sign in to view your dashboard</h2>
          <Button onClick={() => onNavigate?.('login-signup')} className="bg-[#C6A767] hover:bg-[#B8860B]">
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  // Mock data for demonstration
  const recentOrders = [
    {
      id: 'ORD-2024-001',
      date: '2024-01-10',
      status: 'delivered',
      total: 45.90,
      items: ['Nasi Lemak Deluxe', 'Beef Rendang', 'Teh Tarik']
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-08',
      status: 'in-progress',
      total: 32.50,
      items: ['Chicken Satay (10 sticks)', 'Roti Canai']
    },
    {
      id: 'ORD-2024-003',
      date: '2024-01-05',
      status: 'delivered',
      total: 67.80,
      items: ['Laksa Penang', 'Char Kway Teow', 'Ice Kacang']
    }
  ];

  const upcomingReservations = [
    {
      id: 'RES-001',
      date: '2024-01-15',
      time: '7:30 PM',
      guests: 4,
      table: 'Window Table 12',
      occasion: 'Anniversary Dinner'
    },
    {
      id: 'RES-002',
      date: '2024-01-22',
      time: '12:30 PM',
      guests: 6,
      table: 'Private Room A',
      occasion: 'Business Lunch'
    }
  ];

  const favoriteItems = [
    { 
      id: 'nasi-lemak',
      name: 'Nasi Lemak', 
      description: 'Fragrant coconut rice served with crispy anchovies, peanuts, hard-boiled egg, cucumber, and spicy sambal. A true Malaysian classic.',
      price: 12.90,
      image: 'https://images.unsplash.com/photo-1646340925478-844ca7a38e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=200', 
      orders: 12,
      category: 'Rice Dishes',
      spiceLevel: 'Medium' as const,
      cookingTime: '15-20 mins',
      servingSize: 'Serves 1',
      isPopular: true,
      isHalal: true
    },
    { 
      id: 'beef-rendang',
      name: 'Beef Rendang', 
      description: 'Slow-cooked beef in rich coconut curry with lemongrass, galangal, and aromatic spices. Tender and deeply flavorful.',
      price: 18.50,
      image: 'https://images.unsplash.com/photo-1565791955315-def31c729d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=200', 
      orders: 8,
      category: 'Main Courses',
      spiceLevel: 'Spicy' as const,
      cookingTime: '25-30 mins',
      servingSize: 'Serves 1-2',
      isPopular: true,
      isHalal: true
    },
    { 
      id: 'satay',
      name: 'Chicken Satay', 
      description: 'Grilled marinated chicken skewers served with rich peanut sauce, cucumber, and ketupat rice cakes.',
      price: 15.80,
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=200', 
      orders: 15,
      category: 'Grilled',
      spiceLevel: 'Mild' as const,
      cookingTime: '10-15 mins',
      servingSize: '10 skewers',
      isPopular: true,
      isHalal: true
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-orange-500" />;
      case 'preparing':
        return <Package className="w-4 h-4 text-blue-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-orange-100 text-orange-800';
      case 'preparing':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Platinum':
        return 'bg-gradient-to-r from-gray-400 to-gray-600';
      case 'Gold':
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 'Silver':
        return 'bg-gradient-to-r from-gray-300 to-gray-500';
      default:
        return 'bg-gradient-to-r from-amber-600 to-amber-800';
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Platinum':
      case 'Gold':
        return <Crown className="w-4 h-4" />;
      case 'Silver':
        return <Award className="w-4 h-4" />;
      default:
        return <Star className="w-4 h-4" />;
    }
  };

  // Handle opening customization modal
  const handleOrderAgain = (item: any) => {
    setSelectedItem(item);
    setQuantity(1);
    
    // Create customization options based on item type (matching OrderNowPage style)
    const defaultCustomizations = [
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
    setIsCustomizationModalOpen(true);
  };

  const closeCustomizationPopup = () => {
    setIsCustomizationModalOpen(false);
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

  // Handle adding item to cart from modal
  const handleAddToCartFromModal = (cartItem: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
    if (onAddToCart) {
      onAddToCart(cartItem);
    }
    setIsCustomizationModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#fefdf9] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=100'}
                  alt={user.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-[#C6A767] shadow-lg"
                />
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#C6A767] rounded-full flex items-center justify-center text-white hover:bg-[#B8860B] transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-[#033A58]">
                  Welcome back, {user.name.split(' ')[0]}!
                </h1>
                <p className="text-gray-600 mt-1">Member since {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                <div className="flex items-center mt-2">
                  <div className={`${getTierColor(user.membershipTier)} text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1`}>
                    {getTierIcon(user.membershipTier)}
                    <span>{user.membershipTier} Member</span>
                  </div>
                  <div className="flex items-center ml-4 text-[#C6A767]">
                    <Coins className="w-4 h-4 mr-1" />
                    <span className="font-semibold">{user.loyaltyPoints.toLocaleString()} points</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 lg:mt-0 flex space-x-3">
              <Button variant="outline" className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white">
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
              <Button 
                variant="outline" 
                className="border-red-300 text-red-600 hover:bg-red-50"
                onClick={onLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="p-6 border-0 shadow-lg bg-gradient-to-br from-[#C6A767] to-[#D6AD60] text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Total Orders</p>
                <p className="text-2xl font-bold">127</p>
              </div>
              <Package className="w-8 h-8 text-white/80" />
            </div>
          </Card>
          
          <Card className="p-6 border-0 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Loyalty Points</p>
                <p className="text-2xl font-bold text-[#033A58]">{user.loyaltyPoints.toLocaleString()}</p>
              </div>
              <Star className="w-8 h-8 text-[#C6A767]" />
            </div>
          </Card>
          
          <Card className="p-6 border-0 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Favorite Items</p>
                <p className="text-2xl font-bold text-[#033A58]">{favoriteItems.length}</p>
              </div>
              <Heart className="w-8 h-8 text-red-500" />
            </div>
          </Card>
          
          <Card className="p-6 border-0 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">This Month</p>
                <p className="text-2xl font-bold text-[#033A58]">$234.50</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </Card>
        </motion.div>

        {/* Dashboard Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div className="mb-8 overflow-x-auto scrollbar-hide">
              <TabsList className="inline-flex h-12 items-center justify-start rounded-lg bg-muted p-1 text-muted-foreground min-w-max">
                <TabsTrigger value="overview" className="flex items-center space-x-2 px-4 py-2 whitespace-nowrap">
                  <User className="w-4 h-4" />
                  <span>Overview</span>
                </TabsTrigger>
                <TabsTrigger value="orders" className="flex items-center space-x-2 px-4 py-2 whitespace-nowrap">
                  <Package className="w-4 h-4" />
                  <span>Orders</span>
                </TabsTrigger>
                <TabsTrigger value="reservations" className="flex items-center space-x-2 px-4 py-2 whitespace-nowrap">
                  <Calendar className="w-4 h-4" />
                  <span>Reservations</span>
                </TabsTrigger>
                <TabsTrigger value="loyalty" className="flex items-center space-x-2 px-4 py-2 whitespace-nowrap">
                  <Gift className="w-4 h-4" />
                  <span>Rewards</span>
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex items-center space-x-2 px-4 py-2 whitespace-nowrap">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <Card className="p-6 border-0 shadow-lg">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-[#033A58]">Recent Orders</h3>
                    <Button variant="outline" size="sm" className="text-[#C6A767] border-[#C6A767] hover:bg-[#C6A767] hover:text-white">
                      View All
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {recentOrders.slice(0, 3).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(order.status)}
                          <div>
                            <p className="font-medium text-[#033A58]">{order.id}</p>
                            <p className="text-sm text-gray-600">{new Date(order.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#033A58]">${order.total}</p>
                          <Badge className={`text-xs ${getStatusColor(order.status)} border-0`}>
                            {order.status.replace('-', ' ')}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Favorite Items */}
                <Card className="p-6 border-0 shadow-lg">
                  <h3 className="text-xl font-bold text-[#033A58] mb-6">Your Favorites</h3>
                  <div className="space-y-4">
                    {favoriteItems.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-[#033A58]">{item.name}</p>
                          <p className="text-sm text-gray-600">Ordered {item.orders} times</p>
                        </div>
                        <Button size="sm" className="bg-[#C6A767] hover:bg-[#B8860B] text-white" onClick={() => handleOrderAgain(item)}>
                          Order Again
                        </Button>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Upcoming Reservations */}
              <Card className="p-6 border-0 shadow-lg">
                <h3 className="text-xl font-bold text-[#033A58] mb-6">Upcoming Reservations</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {upcomingReservations.map((reservation) => (
                    <div key={reservation.id} className="p-4 bg-gradient-to-r from-[#C6A767]/10 to-[#D6AD60]/10 rounded-lg border border-[#C6A767]/20">
                      <div className="flex items-center justify-between mb-3">
                        <Badge className="bg-[#C6A767] text-white border-0">{reservation.id}</Badge>
                        <div className="flex items-center text-[#C6A767]">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span className="text-sm font-medium">{new Date(reservation.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Time:</span>
                          <span className="font-medium text-[#033A58]">{reservation.time}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Guests:</span>
                          <span className="font-medium text-[#033A58]">{reservation.guests} people</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Table:</span>
                          <span className="font-medium text-[#033A58]">{reservation.table}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Occasion:</span>
                          <span className="font-medium text-[#033A58]">{reservation.occasion}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2 mt-4">
                        <Button size="sm" variant="outline" className="flex-1 border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white">
                          Modify
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 border-red-300 text-red-600 hover:bg-red-50">
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders">
              <Card className="p-6 border-0 shadow-lg">
                <h3 className="text-xl font-bold text-[#033A58] mb-6">Order History</h3>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="p-6 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(order.status)}
                          <div>
                            <p className="font-bold text-[#033A58]">{order.id}</p>
                            <p className="text-sm text-gray-600">{new Date(order.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-[#033A58]">${order.total}</p>
                          <Badge className={`${getStatusColor(order.status)} border-0`}>
                            {order.status.replace('-', ' ')}
                          </Badge>
                        </div>
                      </div>
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-2">Items:</p>
                        <div className="flex flex-wrap gap-2">
                          {order.items.map((item, index) => (
                            <Badge key={index} variant="outline" className="border-[#C6A767] text-[#C6A767]">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex space-x-3">
                        <Button size="sm" className="bg-[#C6A767] hover:bg-[#B8860B] text-white">
                          Reorder
                        </Button>
                        <Button size="sm" variant="outline" className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white">
                          View Details
                        </Button>
                        {order.status === 'delivered' && (
                          <Button size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-50">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Review
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Reservations Tab */}
            <TabsContent value="reservations">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="p-6 border-0 shadow-lg">
                  <h3 className="text-xl font-bold text-[#033A58] mb-6">Upcoming Reservations</h3>
                  <div className="space-y-4">
                    {upcomingReservations.map((reservation) => (
                      <div key={reservation.id} className="p-4 bg-gradient-to-r from-[#C6A767]/10 to-[#D6AD60]/10 rounded-lg border border-[#C6A767]/20">
                        <div className="flex items-center justify-between mb-3">
                          <Badge className="bg-[#C6A767] text-white border-0">{reservation.id}</Badge>
                          <div className="flex items-center text-[#C6A767]">
                            <Calendar className="w-4 h-4 mr-1" />
                            <span className="text-sm font-medium">{new Date(reservation.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Time:</span>
                            <span className="font-medium text-[#033A58]">{reservation.time}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Guests:</span>
                            <span className="font-medium text-[#033A58]">{reservation.guests} people</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Table:</span>
                            <span className="font-medium text-[#033A58]">{reservation.table}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="flex-1 border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white">
                            Modify
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 border-red-300 text-red-600 hover:bg-red-50">
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6 border-0 shadow-lg">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-[#033A58]">Make New Reservation</h3>
                  </div>
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <Calendar className="w-16 h-16 mx-auto text-[#C6A767] mb-4" />
                    <p className="text-gray-600 mb-4">Ready to dine with us again?</p>
                    <Button 
                      className="bg-[#C6A767] hover:bg-[#B8860B] text-white"
                      onClick={() => onNavigate?.('reservations')}
                    >
                      Book a Table
                    </Button>
                  </div>
                </Card>
              </div>
            </TabsContent>

            {/* Loyalty Tab */}
            <TabsContent value="loyalty">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="p-6 border-0 shadow-lg">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-[#033A58]">Loyalty Points</h3>
                    <div className={`${getTierColor(user.membershipTier)} text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1`}>
                      {getTierIcon(user.membershipTier)}
                      <span>{user.membershipTier}</span>
                    </div>
                  </div>
                  
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-[#C6A767] mb-2">
                      {user.loyaltyPoints.toLocaleString()}
                    </div>
                    <p className="text-gray-600">Available Points</p>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Progress to Platinum</span>
                      <span className="text-sm font-medium text-[#C6A767]">
                        {user.loyaltyPoints}/5000
                      </span>
                    </div>
                    <Progress value={(user.loyaltyPoints / 5000) * 100} className="h-2" />
                    <p className="text-xs text-gray-500 mt-1">
                      {5000 - user.loyaltyPoints} points to next tier
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-[#033A58]">Tier Benefits:</h4>
                    <div className="space-y-2">
                      {user.membershipTier === 'Gold' && (
                        <>
                          <div className="flex items-center space-x-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>15% discount on all orders</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Priority reservation booking</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Free delivery on orders over $30</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>Birthday month special offers</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-0 shadow-lg">
                  <h3 className="text-xl font-bold text-[#033A58] mb-6">Redeem Rewards</h3>
                  <div className="space-y-4">
                    {[
                      { name: 'Free Appetizer', points: 500, available: true },
                      { name: '$10 Dining Credit', points: 1000, available: true },
                      { name: 'Free Main Course', points: 1500, available: true },
                      { name: 'Private Dining Experience', points: 3000, available: false }
                    ].map((reward, index) => (
                      <div key={index} className={`p-4 rounded-lg border-2 ${reward.available ? 'border-[#C6A767]/20 bg-[#C6A767]/5' : 'border-gray-200 bg-gray-50 opacity-60'}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-[#033A58]">{reward.name}</p>
                            <p className="text-sm text-gray-600">{reward.points} points</p>
                          </div>
                          <Button 
                            size="sm" 
                            disabled={!reward.available || user.loyaltyPoints < reward.points}
                            className="bg-[#C6A767] hover:bg-[#B8860B] text-white disabled:bg-gray-300"
                          >
                            {reward.available && user.loyaltyPoints >= reward.points ? 'Redeem' : 'Locked'}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="p-6 border-0 shadow-lg">
                  <h3 className="text-xl font-bold text-[#033A58] mb-6">Profile Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[#033A58] mb-2">Full Name</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={user.name}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none"
                          readOnly
                        />
                        <Button size="sm" variant="outline" className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white">
                          <Edit3 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-[#033A58] mb-2">Email</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="email"
                          value={user.email}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none"
                          readOnly
                        />
                        <Button size="sm" variant="outline" className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white">
                          <Edit3 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-[#033A58] mb-2">Phone</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="tel"
                          value={user.phone}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none"
                          readOnly
                        />
                        <Button size="sm" variant="outline" className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white">
                          <Edit3 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-[#033A58] mb-3">Dietary Preferences</h4>
                      <div className="flex flex-wrap gap-2">
                        {user.preferences.dietaryRestrictions.map((restriction, index) => (
                          <Badge key={index} className="bg-[#C6A767] text-white border-0">
                            {restriction}
                          </Badge>
                        ))}
                        <Button size="sm" variant="outline" className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white h-6">
                          + Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-0 shadow-lg">
                  <h3 className="text-xl font-bold text-[#033A58] mb-6">Account Settings</h3>
                  <div className="space-y-6">
                    
                    {/* Notification Settings */}
                    <div>
                      <h4 className="font-medium text-[#033A58] mb-3 flex items-center">
                        <Bell className="w-4 h-4 mr-2" />
                        Notifications
                      </h4>
                      <div className="space-y-3">
                        {[
                          { label: 'Order updates', key: 'orderUpdates' as keyof typeof notificationSettings },
                          { label: 'Promotional offers', key: 'promotionalOffers' as keyof typeof notificationSettings },
                          { label: 'Reservation reminders', key: 'reservationReminders' as keyof typeof notificationSettings },
                          { label: 'Loyalty program updates', key: 'loyaltyUpdates' as keyof typeof notificationSettings }
                        ].map((setting, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm text-gray-700">{setting.label}</span>
                            <div 
                              className={`w-10 h-6 rounded-full transition-colors ${notificationSettings[setting.key] ? 'bg-[#C6A767]' : 'bg-gray-300'} relative cursor-pointer`}
                              onClick={() => toggleNotificationSetting(setting.key)}
                            >
                              <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${notificationSettings[setting.key] ? 'translate-x-5' : 'translate-x-1'}`} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Security */}
                    <div>
                      <h4 className="font-medium text-[#033A58] mb-3 flex items-center">
                        <Shield className="w-4 h-4 mr-2" />
                        Security
                      </h4>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white">
                          Change Password
                        </Button>
                        <Button variant="outline" className="w-full justify-start border-gray-300 text-gray-600 hover:bg-gray-50">
                          Two-Factor Authentication
                        </Button>
                      </div>
                    </div>

                    {/* Payment Methods */}
                    <div>
                      <h4 className="font-medium text-[#033A58] mb-3 flex items-center">
                        <CreditCard className="w-4 h-4 mr-2" />
                        Payment Methods
                      </h4>
                      <Button variant="outline" className="w-full justify-start border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white">
                        Manage Payment Methods
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      {/* ItemCustomizationModal */}
      <ItemCustomizationModal
        isOpen={isCustomizationModalOpen}
        onClose={() => setIsCustomizationModalOpen(false)}
        item={selectedItem}
        onAddToCart={handleAddToCartFromModal}
      />

      {/* OrderNowPage-style Customization Popup */}
      {isCustomizationModalOpen && selectedItem && (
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
    </div>
  );
}