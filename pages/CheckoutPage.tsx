import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Checkbox } from '../components/ui/checkbox';
import { Separator } from '../components/ui/separator';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  CreditCard, 
  Smartphone, 
  Building, 
  User, 
  Mail, 
  Phone,
  CheckCircle,
  Gift,
  AlertCircle,
  Calendar as CalendarIcon,
  Minus,
  Plus,
  ChevronDown
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CartItem } from '../components/CartSidebar';

interface CheckoutPageProps {
  onNavigate?: (page: string) => void;
  cartItems: CartItem[];
  onClearCart?: () => void;
  user?: any;
  isAuthenticated?: boolean;
}

interface OrderDetails {
  orderType: 'delivery' | 'pickup' | 'dine-in';
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  deliveryInfo: {
    address: string;
    unit: string;
    postalCode: string;
    deliveryNotes: string;
    preferredDate: Date | undefined;
    timeSlot: string;
  };
  pickupInfo: {
    location: string;
    time: string;
  };
  paymentMethod: 'card' | 'paynow' | 'cash';
  specialRequests: string;
  promoCode: string;
}

export default function CheckoutPage({ 
  onNavigate, 
  cartItems, 
  onClearCart, 
  user, 
  isAuthenticated 
}: CheckoutPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    orderType: 'delivery',
    customerInfo: {
      firstName: user?.name?.split(' ')[0] || '',
      lastName: user?.name?.split(' ').slice(1).join(' ') || '',
      email: user?.email || '',
      phone: user?.phone || ''
    },
    deliveryInfo: {
      address: '',
      unit: '',
      postalCode: '',
      deliveryNotes: '',
      preferredDate: undefined,
      timeSlot: ''
    },
    pickupInfo: {
      location: 'main-restaurant',
      time: ''
    },
    paymentMethod: 'card',
    specialRequests: '',
    promoCode: ''
  });
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [rewardPointsToUse, setRewardPointsToUse] = useState(0);
  const [rewardPointsError, setRewardPointsError] = useState('');
  const [isPromoDropdownOpen, setIsPromoDropdownOpen] = useState(false);

  // Calculate totals
  const subtotal = cartItems.reduce((total, item) => {
    const itemTotal = item.price + (item.customizationPrice || 0);
    return total + (itemTotal * item.quantity);
  }, 0);

  const deliveryFee = orderDetails.orderType === 'delivery' ? 3.50 : 0;
  const serviceFee = subtotal * 0.1; // 10% service fee
  const gst = (subtotal + deliveryFee + serviceFee) * 0.08; // 8% GST
  const discount = subtotal * (promoDiscount / 100);
  const rewardPointsDiscount = rewardPointsToUse * 0.01; // 1 point = $0.01
  const total = subtotal + deliveryFee + serviceFee + gst - discount - rewardPointsDiscount;

  const pickupLocations = [
    {
      id: 'main-restaurant',
      name: 'Main Restaurant',
      address: '#02-03 100 Orchard Rd, Singapore 238840',
      timing: 'Open daily: 11:00 AM - 10:00 PM'
    },
    {
      id: 'plaza-singapura',
      name: 'Plaza Singapura Outlet',
      address: '#04-12 Plaza Singapura, 68 Orchard Rd, Singapore 238839',
      timing: 'Open daily: 10:00 AM - 9:30 PM'
    }
  ];

  const timeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
  ];

  // Delivery time slots (different from pickup times)
  const deliveryTimeSlots = [
    '11:00 AM - 12:00 PM',
    '12:00 PM - 1:00 PM', 
    '1:00 PM - 2:00 PM',
    '2:00 PM - 3:00 PM',
    '3:00 PM - 4:00 PM',
    '4:00 PM - 5:00 PM',
    '5:00 PM - 6:00 PM',
    '6:00 PM - 7:00 PM',
    '7:00 PM - 8:00 PM',
    '8:00 PM - 9:00 PM'
  ];

  const promoCodes = {
    'WELCOME10': { discount: 10, description: 'Welcome offer - 10% off your order' },
    'FIRST15': { discount: 15, description: 'First-time customer - 15% off your order' },
    'LOYALGOLD': { discount: 12, description: 'Gold member exclusive - 12% off your order' }
  };

  // Helper function to format date
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-SG', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Get minimum date (today)
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const handleStepNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleStepPrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePromoCode = () => {
    const code = orderDetails.promoCode.toUpperCase().trim();
    setPromoError('');
    
    if (!code) {
      setPromoError('Please enter a promo code');
      return;
    }
    
    if (promoCodes[code as keyof typeof promoCodes]) {
      setPromoDiscount(promoCodes[code as keyof typeof promoCodes].discount);
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code');
      setPromoDiscount(0);
      setPromoApplied(false);
    }
  };

  const selectPromoCode = (code: string) => {
    setOrderDetails(prev => ({ ...prev, promoCode: code }));
    setPromoDiscount(promoCodes[code as keyof typeof promoCodes].discount);
    setPromoApplied(true);
    setPromoError('');
    setIsPromoDropdownOpen(false);
  };

  const removePromoCode = () => {
    setPromoDiscount(0);
    setPromoApplied(false);
    setPromoError('');
    setOrderDetails(prev => ({ ...prev, promoCode: '' }));
  };

  const handleRewardPointsChange = (value: string) => {
    const points = parseInt(value) || 0;
    setRewardPointsError('');
    
    // Always update the input value so users can see what they're typing
    setRewardPointsToUse(points);
    
    // Show validation errors without preventing input updates
    if (points < 0) {
      setRewardPointsError('Points cannot be negative');
      return;
    }
    
    if (points > (user?.loyaltyPoints || 0)) {
      setRewardPointsError(`You only have ${user?.loyaltyPoints || 0} points available`);
      return;
    }
    
    // Minimum 100 points required to redeem
    if (points > 0 && points < 100) {
      setRewardPointsError('Minimum 100 points required to redeem');
      return;
    }
  };

  const useAllRewardPoints = () => {
    const availablePoints = user?.loyaltyPoints || 0;
    if (availablePoints >= 100) {
      setRewardPointsToUse(availablePoints);
      setRewardPointsError('');
    }
  };

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setOrderPlaced(true);
    setIsPlacingOrder(false);
    
    // Clear cart after successful order
    if (onClearCart) {
      onClearCart();
    }
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-[#fefdf9] pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="w-24 h-24 bg-[#C6A767]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-12 h-12 text-[#C6A767]" />
            </div>
            <h1 className="text-3xl font-bold text-[#033A58] mb-4">Your Cart is Empty</h1>
            <p className="text-[#6b5b52] mb-8">Add some items to your cart before proceeding to checkout.</p>
            <Button
              onClick={() => onNavigate?.('menu')}
              className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8 py-3"
            >
              Browse Menu
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#fefdf9] pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-[#033A58] mb-4">Order Confirmed!</h1>
            <p className="text-[#6b5b52] mb-8">
              Thank you for your order. We'll send you a confirmation email shortly.
            </p>
            <div className="bg-white rounded-lg p-6 shadow-sm mb-8 max-w-md mx-auto">
              <h3 className="font-bold text-[#033A58] mb-2">Order Details</h3>
              <p className="text-sm text-[#6b5b52]">Order #: ORD-{Date.now()}</p>
              <p className="text-sm text-[#6b5b52]">Total: S${total.toFixed(2)}</p>
              <p className="text-sm text-[#6b5b52]">
                {orderDetails.orderType === 'delivery' ? 'Delivery' : 'Pickup'} in 30-45 minutes
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => onNavigate?.('home')}
                variant="outline"
                className="border-[#C6A767] text-[#C6A767]"
              >
                Back to Home
              </Button>
              <Button
                onClick={() => onNavigate?.('menu')}
                className="bg-[#C6A767] hover:bg-[#D6AD60] text-white"
              >
                Order Again
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#033A58] mb-4">Contact Information</h2>
              
              {isAuthenticated && user ? (
                // Logged in user - show information directly without tabs
                <div className="space-y-4">
                  <div className="bg-[#C6A767]/10 border border-[#C6A767]/20 rounded-lg p-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-[#C6A767] rounded-full flex items-center justify-center">
                        {user.avatar ? (
                          <img 
                            src={user.avatar} 
                            alt={user.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        ) : (
                          <User className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-[#033A58]">Welcome back, {user.name}!</p>
                        <p className="text-sm text-[#6b5b52]">
                          {user.membershipTier} Member • {user.loyaltyPoints} points available
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={orderDetails.customerInfo.firstName}
                        onChange={(e) => setOrderDetails(prev => ({
                          ...prev,
                          customerInfo: { ...prev.customerInfo, firstName: e.target.value }
                        }))}
                        className="mt-1"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={orderDetails.customerInfo.lastName}
                        onChange={(e) => setOrderDetails(prev => ({
                          ...prev,
                          customerInfo: { ...prev.customerInfo, lastName: e.target.value }
                        }))}
                        className="mt-1"
                        placeholder="Enter your last name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">E-Mail</Label>
                      <Input
                        id="email"
                        type="email"
                        value={orderDetails.customerInfo.email}
                        onChange={(e) => setOrderDetails(prev => ({
                          ...prev,
                          customerInfo: { ...prev.customerInfo, email: e.target.value }
                        }))}
                        className="mt-1"
                        placeholder="Enter your email address"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Contact No.</Label>
                      <Input
                        id="phone"
                        value={orderDetails.customerInfo.phone}
                        onChange={(e) => setOrderDetails(prev => ({
                          ...prev,
                          customerInfo: { ...prev.customerInfo, phone: e.target.value }
                        }))}
                        className="mt-1"
                        placeholder="Enter your contact number"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                // Not logged in - show tabs for guest/login
                <Tabs defaultValue="guest" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="guest">Continue as Guest</TabsTrigger>
                    <TabsTrigger value="login">Login</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="guest" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={orderDetails.customerInfo.firstName}
                          onChange={(e) => setOrderDetails(prev => ({
                            ...prev,
                            customerInfo: { ...prev.customerInfo, firstName: e.target.value }
                          }))}
                          className="mt-1"
                          placeholder="Enter your first name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={orderDetails.customerInfo.lastName}
                          onChange={(e) => setOrderDetails(prev => ({
                            ...prev,
                            customerInfo: { ...prev.customerInfo, lastName: e.target.value }
                          }))}
                          className="mt-1"
                          placeholder="Enter your last name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">E-Mail</Label>
                        <Input
                          id="email"
                          type="email"
                          value={orderDetails.customerInfo.email}
                          onChange={(e) => setOrderDetails(prev => ({
                            ...prev,
                            customerInfo: { ...prev.customerInfo, email: e.target.value }
                          }))}
                          className="mt-1"
                          placeholder="Enter your email address"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Contact No.</Label>
                        <Input
                          id="phone"
                          value={orderDetails.customerInfo.phone}
                          onChange={(e) => setOrderDetails(prev => ({
                            ...prev,
                            customerInfo: { ...prev.customerInfo, phone: e.target.value }
                          }))}
                          className="mt-1"
                          placeholder="Enter your contact number"
                        />
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="login" className="space-y-4">
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-[#C6A767]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <User className="w-8 h-8 text-[#C6A767]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#033A58] mb-2">Already have an account?</h3>
                      <p className="text-[#6b5b52] mb-6">Sign in to access your saved information and faster checkout.</p>
                      <Button
                        onClick={() => onNavigate?.('login-signup')}
                        className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8 py-3"
                      >
                        Go to Login
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#033A58] mb-4">Order Type</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div
                  onClick={() => setOrderDetails(prev => ({ ...prev, orderType: 'delivery' }))}
                  className={`p-6 h-auto border-2 transition-all duration-200 cursor-pointer rounded-lg ${
                    orderDetails.orderType === 'delivery'
                      ? 'border-[#C6A767] bg-[#C6A767] text-white'
                      : 'border-gray-200 text-gray-900 bg-white'
                  }`}
                >
                  <div className="flex flex-col items-center text-center">
                    <MapPin className={`w-6 h-6 mb-2 ${
                      orderDetails.orderType === 'delivery' ? 'text-white' : 'text-gray-600'
                    }`} />
                    <div>
                      <div className="font-medium">Delivery</div>
                    </div>
                  </div>
                </div>
                
                <div
                  onClick={() => setOrderDetails(prev => ({ ...prev, orderType: 'pickup' }))}
                  className={`p-6 h-auto border-2 transition-all duration-200 cursor-pointer rounded-lg ${
                    orderDetails.orderType === 'pickup'
                      ? 'border-[#C6A767] bg-[#C6A767] text-white'
                      : 'border-gray-200 text-gray-900 bg-white'
                  }`}
                >
                  <div className="flex flex-col items-center text-center">
                    <Building className={`w-6 h-6 mb-2 ${
                      orderDetails.orderType === 'pickup' ? 'text-white' : 'text-gray-600'
                    }`} />
                    <div>
                      <div className="font-medium">Pickup</div>
                    </div>
                  </div>
                </div>
                
                <div
                  onClick={() => setOrderDetails(prev => ({ ...prev, orderType: 'dine-in' }))}
                  className={`p-6 h-auto border-2 transition-all duration-200 cursor-pointer rounded-lg ${
                    orderDetails.orderType === 'dine-in'
                      ? 'border-[#C6A767] bg-[#C6A767] text-white'
                      : 'border-gray-200 text-gray-900 bg-white'
                  }`}
                >
                  <div className="flex flex-col items-center text-center">
                    <User className={`w-6 h-6 mb-2 ${
                      orderDetails.orderType === 'dine-in' ? 'text-white' : 'text-gray-600'
                    }`} />
                    <div>
                      <div className="font-medium">Dine In</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#033A58] mb-4">
                {orderDetails.orderType === 'delivery' ? 'Delivery Details' : 
                 orderDetails.orderType === 'pickup' ? 'Pickup Details' : 'Dine-in Details'}
              </h2>

              {orderDetails.orderType === 'delivery' && (
                <div>
                  <h3 className="text-xl font-bold text-[#033A58] mb-4">Delivery Address</h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address">Street Address</Label>
                      <Input
                        id="address"
                        value={orderDetails.deliveryInfo.address}
                        onChange={(e) => setOrderDetails(prev => ({
                          ...prev,
                          deliveryInfo: { ...prev.deliveryInfo, address: e.target.value }
                        }))}
                        className="mt-1"
                        placeholder="Enter your street address"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="unit">Unit Number</Label>
                        <Input
                          id="unit"
                          value={orderDetails.deliveryInfo.unit}
                          onChange={(e) => setOrderDetails(prev => ({
                            ...prev,
                            deliveryInfo: { ...prev.deliveryInfo, unit: e.target.value }
                          }))}
                          className="mt-1"
                          placeholder="Unit number"
                        />
                      </div>
                      <div>
                        <Label htmlFor="postal">Postal Code</Label>
                        <Input
                          id="postal"
                          value={orderDetails.deliveryInfo.postalCode}
                          onChange={(e) => setOrderDetails(prev => ({
                            ...prev,
                            deliveryInfo: { ...prev.deliveryInfo, postalCode: e.target.value }
                          }))}
                          className="mt-1"
                          placeholder="Postal code"
                        />
                      </div>
                    </div>
                    
                    {/* Preferred Delivery Date */}
                    <div>
                      <Label>Preferred Delivery Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <button
                            type="button"
                            className="w-full mt-1 justify-start text-left font-normal flex items-center h-10 px-3 py-2 border border-input bg-background rounded-md text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {orderDetails.deliveryInfo.preferredDate ? (
                              formatDate(orderDetails.deliveryInfo.preferredDate)
                            ) : (
                              <span>Select delivery date</span>
                            )}
                          </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={orderDetails.deliveryInfo.preferredDate}
                            onSelect={(date) => setOrderDetails(prev => ({
                              ...prev,
                              deliveryInfo: { ...prev.deliveryInfo, preferredDate: date }
                            }))}
                            disabled={(date) =>
                              date < today || date < tomorrow
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Delivery Time Slot */}
                    <div>
                      <Label>Preferred Delivery Time</Label>
                      <RadioGroup
                        value={orderDetails.deliveryInfo.timeSlot}
                        onValueChange={(value) => setOrderDetails(prev => ({
                          ...prev,
                          deliveryInfo: { ...prev.deliveryInfo, timeSlot: value }
                        }))}
                        className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2"
                      >
                        {deliveryTimeSlots.map((slot) => (
                          <div key={slot} className="flex items-center space-x-2 p-3 border rounded-lg">
                            <RadioGroupItem value={slot} id={slot} />
                            <Label htmlFor={slot} className="text-sm cursor-pointer flex items-center">
                              <Clock className="w-4 h-4 mr-2 text-[#C6A767]" />
                              {slot}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div>
                      <Label htmlFor="notes">Delivery Notes (Optional)</Label>
                      <Textarea
                        id="notes"
                        value={orderDetails.deliveryInfo.deliveryNotes}
                        onChange={(e) => setOrderDetails(prev => ({
                          ...prev,
                          deliveryInfo: { ...prev.deliveryInfo, deliveryNotes: e.target.value }
                        }))}
                        className="mt-1"
                        placeholder="Special instructions for delivery..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {orderDetails.orderType === 'pickup' && (
                <div>
                  <div className="space-y-4">
                    <div>
                      <Label>Pickup Location</Label>
                      <RadioGroup
                        value={orderDetails.pickupInfo.location}
                        onValueChange={(value) => setOrderDetails(prev => ({
                          ...prev,
                          pickupInfo: { ...prev.pickupInfo, location: value }
                        }))}
                        className="mt-2 space-y-3"
                      >
                        {pickupLocations.map((location) => (
                          <div key={location.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                            <RadioGroupItem value={location.id} id={location.id} />
                            <Label htmlFor={location.id} className="flex-1 cursor-pointer">
                              <div>
                                <div className="font-medium">{location.name}</div>
                                <div className="text-sm text-[#6b5b52]">{location.address}</div>
                                <div className="text-sm text-[#6b5b52]">{location.timing}</div>
                              </div>
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                    <div>
                      <Label>Pickup Time</Label>
                      <RadioGroup
                        value={orderDetails.pickupInfo.time}
                        onValueChange={(value) => setOrderDetails(prev => ({
                          ...prev,
                          pickupInfo: { ...prev.pickupInfo, time: value }
                        }))}
                        className="mt-2 grid grid-cols-3 gap-2"
                      >
                        {timeSlots.map((time) => (
                          <div key={time} className="flex items-center space-x-2 p-2 border rounded">
                            <RadioGroupItem value={time} id={time} />
                            <Label htmlFor={time} className="text-sm cursor-pointer">{time}</Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  </div>
                </div>
              )}

              {orderDetails.orderType === 'dine-in' && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-[#C6A767]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-[#C6A767]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#033A58] mb-2">Dine-In Order</h3>
                  <p className="text-[#6b5b52] mb-4">Your order will be prepared for dine-in service.</p>
                  <p className="text-sm text-[#6b5b52]">Please proceed to the next step to complete your order.</p>
                </div>
              )}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#033A58] mb-4">Payment Method</h2>
              <RadioGroup
                value={orderDetails.paymentMethod}
                onValueChange={(value) => setOrderDetails(prev => ({ 
                  ...prev, 
                  paymentMethod: value as 'card' | 'paynow' | 'cash' 
                }))}
                className="space-y-4"
              >
                <div className="flex items-center space-x-3 p-4 border rounded-lg">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex-1 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="w-5 h-5 text-[#C6A767]" />
                      <div>
                        <div className="font-medium">Credit/Debit Card</div>
                        <div className="text-sm text-[#6b5b52]">Visa, Mastercard, AMEX</div>
                      </div>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg">
                  <RadioGroupItem value="paynow" id="paynow" />
                  <Label htmlFor="paynow" className="flex-1 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="w-5 h-5 text-[#C6A767]" />
                      <div>
                        <div className="font-medium">PayNow</div>
                        <div className="text-sm text-[#6b5b52]">Instant bank transfer</div>
                      </div>
                    </div>
                  </Label>
                </div>
                {orderDetails.orderType !== 'delivery' && (
                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                    <RadioGroupItem value="cash" id="cash" />
                    <Label htmlFor="cash" className="flex-1 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <Building className="w-5 h-5 text-[#C6A767]" />
                        <div>
                          <div className="font-medium">Cash on {orderDetails.orderType === 'pickup' ? 'Pickup' : 'Arrival'}</div>
                          <div className="text-sm text-[#6b5b52]">Pay when you arrive</div>
                        </div>
                      </div>
                    </Label>
                  </div>
                )}
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
              <Textarea
                id="specialRequests"
                value={orderDetails.specialRequests}
                onChange={(e) => setOrderDetails(prev => ({ 
                  ...prev, 
                  specialRequests: e.target.value 
                }))}
                className="mt-1"
                placeholder="Any special dietary requirements or preparation requests..."
              />
            </div>

            {/* Reward Points Section */}
            {isAuthenticated && user?.loyaltyPoints && user.loyaltyPoints > 0 && (
              <div className="space-y-3">
                <Label>Use Reward Points</Label>
                <div className="bg-[#C6A767]/10 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-[#033A58]">
                      Available Points: {user.loyaltyPoints.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#6b5b52]">
                      1 point = S$0.01
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <Input
                      type="number"
                      value={rewardPointsToUse || ''}
                      onChange={(e) => handleRewardPointsChange(e.target.value)}
                      placeholder="Enter points to use"
                      className="flex-1 border-2 border-[#C6A767] bg-white text-lg font-medium placeholder:text-[#C6A767]/60 focus:ring-2 focus:ring-[#C6A767] focus:border-[#D6AD60] transition-all duration-200"
                      min="0"
                      max={user.loyaltyPoints}
                    />
                    <Button
                      type="button"
                      onClick={useAllRewardPoints}
                      size="sm"
                      variant="outline"
                      className="border-[#C6A767] text-[#C6A767] whitespace-nowrap"
                      disabled={user.loyaltyPoints < 100}
                    >
                      Use All
                    </Button>
                  </div>
                  {rewardPointsError && (
                    <p className="text-sm text-red-600 mt-2">{rewardPointsError}</p>
                  )}
                  {rewardPointsToUse > 0 && !rewardPointsError && (
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Gift className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-800">
                          Using {rewardPointsToUse.toLocaleString()} points = S${rewardPointsDiscount.toFixed(2)} discount
                        </span>
                      </div>
                    </div>
                  )}
                  <p className="text-xs text-[#6b5b52] mt-2">
                    Minimum 100 points required to redeem
                  </p>
                </div>
              </div>
            )}
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#033A58] mb-6">Review Your Order</h2>
              
              {/* Order Summary */}
              <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
                <h3 className="font-bold text-[#033A58] mb-4">Order Summary</h3>
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div key={`${item.id}-${JSON.stringify(item.customizations)}`} className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="font-medium">{item.name}</div>
                        {item.customizations && Object.keys(item.customizations).length > 0 && (
                          <div className="text-sm text-[#6b5b52]">
                            {Object.entries(item.customizations).map(([key, value]) => (
                              <span key={key}>{key}: {value} </span>
                            ))}
                          </div>
                        )}
                        <div className="text-sm text-[#6b5b52]">Qty: {item.quantity}</div>
                      </div>
                      <div className="font-medium">
                        S${((item.price + (item.customizationPrice || 0)) * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer & Order Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="font-bold text-[#033A58] mb-4">Customer Details</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Name:</span> {orderDetails.customerInfo.firstName} {orderDetails.customerInfo.lastName}</p>
                    <p><span className="font-medium">Email:</span> {orderDetails.customerInfo.email}</p>
                    <p><span className="font-medium">Phone:</span> {orderDetails.customerInfo.phone}</p>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="font-bold text-[#033A58] mb-4">
                    {orderDetails.orderType === 'delivery' ? 'Delivery Details' : 
                     orderDetails.orderType === 'pickup' ? 'Pickup Details' : 'Dine-in Details'}
                  </h3>
                  <div className="space-y-2 text-sm">
                    {orderDetails.orderType === 'delivery' && (
                      <>
                        <p><span className="font-medium">Address:</span> {orderDetails.deliveryInfo.address}</p>
                        {orderDetails.deliveryInfo.unit && (
                          <p><span className="font-medium">Unit:</span> {orderDetails.deliveryInfo.unit}</p>
                        )}
                        <p><span className="font-medium">Postal Code:</span> {orderDetails.deliveryInfo.postalCode}</p>
                        {orderDetails.deliveryInfo.preferredDate && (
                          <p><span className="font-medium">Date:</span> {formatDate(orderDetails.deliveryInfo.preferredDate)}</p>
                        )}
                        {orderDetails.deliveryInfo.timeSlot && (
                          <p><span className="font-medium">Time:</span> {orderDetails.deliveryInfo.timeSlot}</p>
                        )}
                      </>
                    )}
                    {orderDetails.orderType === 'pickup' && (
                      <>
                        <p><span className="font-medium">Location:</span> {
                          pickupLocations.find(loc => loc.id === orderDetails.pickupInfo.location)?.name
                        }</p>
                        {orderDetails.pickupInfo.time && (
                          <p><span className="font-medium">Time:</span> {orderDetails.pickupInfo.time}</p>
                        )}
                      </>
                    )}
                    <p><span className="font-medium">Payment:</span> {
                      orderDetails.paymentMethod === 'card' ? 'Credit/Debit Card' :
                      orderDetails.paymentMethod === 'paynow' ? 'PayNow' : 'Cash'
                    }</p>
                  </div>
                </div>
              </div>

              {orderDetails.specialRequests && (
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="font-bold text-[#033A58] mb-4">Special Requests</h3>
                  <p className="text-sm">{orderDetails.specialRequests}</p>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#fefdf9] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate?.('menu')}
              className="border-[#C6A767] text-[#C6A767]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Menu
            </Button>
            <h1 className="text-3xl font-bold text-[#033A58]">Checkout</h1>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep 
                    ? 'bg-[#C6A767] text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 5 && (
                  <div className={`w-12 h-1 ${
                    step < currentStep ? 'bg-[#C6A767]' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <p className="text-sm text-[#6b5b52]">
              Step {currentStep} of 5: {
                currentStep === 1 ? 'Contact Information' :
                currentStep === 2 ? 'Order Type' :
                currentStep === 3 ? 'Details' :
                currentStep === 4 ? 'Payment' :
                'Review'
              }
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                {renderStepContent()}
                
                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handleStepPrev}
                    disabled={currentStep === 1}
                    className="border-[#C6A767] text-[#C6A767]"
                  >
                    Previous
                  </Button>
                  
                  {currentStep < 5 ? (
                    <Button
                      onClick={handleStepNext}
                      className="bg-[#C6A767] hover:bg-[#D6AD60] text-white"
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      onClick={handlePlaceOrder}
                      disabled={isPlacingOrder}
                      className="bg-[#C6A767] hover:bg-[#D6AD60] text-white"
                    >
                      {isPlacingOrder ? 'Processing...' : 'Place Order'}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="text-[#033A58]">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Cart Items */}
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div key={`${item.id}-${JSON.stringify(item.customizations)}`} className="flex justify-between items-start text-sm">
                      <div className="flex-1">
                        <div className="font-medium">{item.name}</div>
                        {item.customizations && Object.keys(item.customizations).length > 0 && (
                          <div className="text-xs text-[#6b5b52]">
                            {Object.entries(item.customizations).map(([key, value]) => (
                              <span key={key}>{key}: {value} </span>
                            ))}
                          </div>
                        )}
                        <div className="text-xs text-[#6b5b52]">Qty: {item.quantity}</div>
                      </div>
                      <div className="font-medium">
                        S${((item.price + (item.customizationPrice || 0)) * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Promo Code Section */}
                <div className="space-y-3">
                  <Label>Promo Code</Label>
                  {!promoApplied ? (
                    <div className="flex space-x-2">
                      <Input
                        value={orderDetails.promoCode}
                        onChange={(e) => setOrderDetails(prev => ({ 
                          ...prev, 
                          promoCode: e.target.value 
                        }))}
                        placeholder="Enter promo code"
                        className="flex-1"
                      />
                      <Button
                        onClick={handlePromoCode}
                        size="sm"
                        variant="outline"
                        className="border-[#C6A767] text-[#C6A767]"
                      >
                        Apply
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Gift className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-800">
                          {orderDetails.promoCode} ({promoDiscount}% off)
                        </span>
                      </div>
                      <Button
                        onClick={removePromoCode}
                        size="sm"
                        variant="ghost"
                        className="text-red-600 hover:text-red-700 p-1"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                  {promoError && (
                    <p className="text-sm text-red-600">{promoError}</p>
                  )}
                </div>

                <Separator />

                {/* Cost Breakdown */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>S${subtotal.toFixed(2)}</span>
                  </div>
                  {deliveryFee > 0 && (
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>S${deliveryFee.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Service Fee (10%)</span>
                    <span>S${serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (8%)</span>
                    <span>S${gst.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({promoDiscount}%)</span>
                      <span>-S${discount.toFixed(2)}</span>
                    </div>
                  )}
                  {rewardPointsDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Reward Points ({rewardPointsToUse.toLocaleString()} pts)</span>
                      <span>-S${rewardPointsDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>S${total.toFixed(2)}</span>
                  </div>
                </div>


              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}