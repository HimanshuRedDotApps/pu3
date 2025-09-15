import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Calendar, Clock, Users, Star, CheckCircle, Gift, Heart, Award, Phone, Coffee, Utensils, Moon } from 'lucide-react';

export default function ReservationPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '',
    date: '',
    timeOfDay: '',
    specificTime: '',
    selectedOffer: '',
    specialRequests: ''
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(3); // Show success step
  };

  const nextStep = () => {
    if (currentStep < 2) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  // Time slots with different offers
  const timeSlots = [
    {
      id: 'breakfast',
      time: '8:00 AM - 10:30 AM',
      label: 'Breakfast',
      icon: Coffee,
      slots: [
        '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM'
      ],
      offers: [
        {
          id: 'breakfast-traditional',
          name: 'Traditional Malay Breakfast',
          description: 'Authentic morning feast with nasi lemak and local favorites',
          price: 'From $18/person',
          highlights: ['Fresh coconut rice', 'Traditional sambal', 'Morning coffee included']
        },
        {
          id: 'breakfast-light',
          name: 'Light Continental Breakfast',
          description: 'Perfect for business meetings or casual morning dining',
          price: 'From $15/person',
          highlights: ['Fresh pastries', 'Premium coffee selection', 'Quick service']
        }
      ]
    },
    {
      id: 'lunch',
      time: '11:00 AM - 2:30 PM',
      label: 'Lunch',
      icon: Utensils,
      slots: [
        '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM'
      ],
      offers: [
        {
          id: 'lunch-express',
          name: 'Express Lunch Menu',
          description: 'Quick 2-course lunch perfect for business meetings',
          price: 'From $28/person',
          highlights: ['45-minute service', 'Business-friendly atmosphere', 'WiFi available']
        },
        {
          id: 'lunch-traditional',
          name: 'Traditional Lunch Set',
          description: 'Authentic Malay lunch experience with traditional dishes',
          price: 'From $35/person',
          highlights: ['Traditional recipes', 'Sharing portions', 'Cultural experience']
        }
      ]
    },
    {
      id: 'dinner',
      time: '6:00 PM - 10:00 PM',
      label: 'Dinner',
      icon: Moon,
      slots: [
        '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'
      ],
      offers: [
        {
          id: 'dinner-signature',
          name: 'Signature Dinner Experience',
          description: 'Premium 4-course dinner featuring our chef\'s specialties',
          price: 'From $65/person',
          highlights: ['4-course meal', 'Premium ingredients', 'Chef\'s recommendations']
        },
        {
          id: 'dinner-family',
          name: 'Family Sharing Menu',
          description: 'Large portions perfect for family gatherings',
          price: 'From $45/person',
          highlights: ['Family-style serving', 'Generous portions', 'Kid-friendly options']
        },
        {
          id: 'dinner-celebration',
          name: 'Celebration Package',
          description: 'Special menu for birthdays and anniversaries',
          price: 'From $58/person',
          highlights: ['Complimentary cake', 'Special decorations', 'Memorable experience']
        }
      ]
    }
  ];

  const occasions = [
    'Casual Dining', 'Birthday Celebration', 'Anniversary', 'Business Meeting',
    'Family Gathering', 'Date Night', 'Special Occasion', 'Other'
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="text-xl font-bold text-[#2d1810] mb-6">Personal Information</h3>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]"
                    required
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]"
                    required
                  />
                </motion.div>
              </div>
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Label htmlFor="phone">Phone Number *</Label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6b5b52] font-medium">
                    +65
                  </span>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
                      if (value.length <= 8) {
                        setFormData({ ...formData, phone: value });
                      }
                    }}
                    className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b] pl-12"
                    placeholder="1234 5678"
                    maxLength={8}
                    pattern="[0-9]{8}"
                    required
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        );
      
      case 2:
        const selectedTimeOfDay = timeSlots.find(slot => slot.id === formData.timeOfDay);
        
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="text-xl font-bold text-[#2d1810] mb-6">Booking Details</h3>
            <div className="space-y-6">
              {/* Guest Selection and Date */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="guests">Number of Guest(s) *</Label>
                  <Select value={formData.guests} onValueChange={(value) => setFormData({ ...formData, guests: value })}>
                    <SelectTrigger className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]">
                      <Users className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Select guests" />
                    </SelectTrigger>
                    <SelectContent>
                      {[...Array(20)].map((_, i) => (
                        <SelectItem key={i + 1} value={String(i + 1)}>
                          {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Label htmlFor="date">When are you visiting? *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </motion.div>
              </div>

              {/* Time of Day Selection */}
              {formData.date && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Label className="text-base font-medium text-[#2d1810]">Select the time of day *</Label>
                  <div className="grid md:grid-cols-3 gap-4 mt-3">
                    {timeSlots.map((slot) => {
                      const IconComponent = slot.icon;
                      return (
                        <motion.div
                          key={slot.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                            formData.timeOfDay === slot.id
                              ? 'border-[#b8860b] bg-[#b8860b]/5'
                              : 'border-[#8b4513]/20 hover:border-[#b8860b]/50'
                          }`}
                          onClick={() => setFormData({ ...formData, timeOfDay: slot.id, specificTime: '' })}
                        >
                          <div className="text-center">
                            <IconComponent className="w-6 h-6 mx-auto mb-2 text-[#b8860b]" />
                            <h4 className="font-medium text-[#2d1810]">{slot.label}</h4>
                            <p className="text-sm text-[#6b5b52] mt-1">{slot.time}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Specific Time Slot Selection */}
              {formData.timeOfDay && selectedTimeOfDay && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Label className="text-base font-medium text-[#2d1810]">Select your preferred time slot *</Label>
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-3 mt-3">
                    {selectedTimeOfDay.slots.map((time) => (
                      <motion.button
                        key={time}
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-3 rounded-lg border-2 text-center transition-all duration-200 ${
                          formData.specificTime === time
                            ? 'border-[#b8860b] bg-[#b8860b]/10 text-[#2d1810]'
                            : 'border-[#8b4513]/20 hover:border-[#b8860b]/50 text-[#6b5b52]'
                        }`}
                        onClick={() => setFormData({ ...formData, specificTime: time })}
                      >
                        <div className="flex flex-col items-center">
                          <Clock className="w-4 h-4 mb-1" />
                          <span className="text-sm font-medium">{time}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}



              {/* Special Requests */}
              {formData.specificTime && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ scale: 1.01 }}
                  className="transition-all"
                >
                  <Label htmlFor="specialRequests">Special Requests or Dietary Requirements</Label>
                  <Textarea
                    id="specialRequests"
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]"
                    placeholder="Please let us know about any allergies, dietary restrictions, or special arrangements..."
                    rows={3}
                  />
                </motion.div>
              )}
            </div>
          </motion.div>
        );
      
      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-gradient-to-br from-[#228b22] to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-[#2d1810] mb-4">Reservation Confirmed!</h3>
            <p className="text-[#6b5b52] mb-6 leading-relaxed">
              Thank you for choosing Pu3 Restaurant. We've sent a confirmation email with all the details. 
              We look forward to serving you an exceptional dining experience.
            </p>
            <div className="bg-[#f4f1eb] rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-[#2d1810] mb-2">Reservation Details</h4>
              <p className="text-sm text-[#6b5b52]">
                {formData.name} • {formData.guests} guests • {formData.date} at {formData.specificTime}
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                className="bg-[#C6A767] hover:bg-[#D6AD60] text-white"
                onClick={() => setCurrentStep(1)}
              >
                Make Another Reservation
              </Button>
            </motion.div>
          </motion.div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#fefdf9] pt-20">
      {/* Main Content */}
      <section className="py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Reservation Form - Full Width */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <Card className="p-8 border-[#8b4513]/10 shadow-xl">
              {/* Progress Indicator */}
              {currentStep < 3 && (
                <motion.div 
                  className="mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center justify-center space-x-4 mb-3">
                    {[1, 2].map((step) => (
                      <div key={step} className="flex items-center">
                        <motion.div 
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                            currentStep >= step 
                              ? 'bg-[#b8860b] text-white' 
                              : 'bg-gray-200 text-gray-500'
                          }`}
                          whileHover={{ scale: 1.1 }}
                          animate={{ 
                            backgroundColor: currentStep >= step ? '#b8860b' : '#e5e7eb'
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          {currentStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                        </motion.div>
                        {step < 2 && (
                          <motion.div 
                            className={`w-16 h-1 mx-2 rounded transition-colors duration-300 ${
                              currentStep > step ? 'bg-[#b8860b]' : 'bg-gray-200'
                            }`}
                            animate={{ 
                              backgroundColor: currentStep > step ? '#b8860b' : '#e5e7eb'
                            }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center space-x-16 text-sm text-[#6b5b52]">
                    <span>Personal Info</span>
                    <span>Booking & Offers</span>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit}>
                <AnimatePresence mode="wait">
                  {renderStepContent()}
                </AnimatePresence>

                {/* Form Navigation */}
                {currentStep < 3 && (
                  <motion.div 
                    className="flex justify-between mt-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div>
                      {currentStep > 1 && (
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button 
                            type="button" 
                            variant="outline"
                            onClick={prevStep}
                            className="border-[#8b4513]/20 text-[#2d1810] hover:bg-[#f4f1eb]"
                          >
                            Previous Step
                          </Button>
                        </motion.div>
                      )}
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {currentStep === 2 ? (
                        <Button 
                          type="submit" 
                          className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8"
                          disabled={!formData.guests || !formData.date || !formData.timeOfDay || !formData.specificTime}
                        >
                          Confirm Reservation
                        </Button>
                      ) : (
                        <Button 
                          type="button" 
                          onClick={nextStep}
                          className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8"
                          disabled={currentStep === 1 && (!formData.name || !formData.email || !formData.phone)}
                        >
                          Next Step
                        </Button>
                      )}
                    </motion.div>
                  </motion.div>
                )}
              </form>
            </Card>
          </motion.div>

          {/* Restaurant Details and Opening Hours Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Restaurant Details Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 border-[#8b4513]/10 bg-gradient-to-br from-[#f4f1eb] to-[#fefdf9] h-full">
                <div className="text-center h-full flex flex-col">
                  <div className="w-12 h-12 bg-[#C6A767] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h4 className="font-bold mb-3 text-[#2d1810]">Restaurant Details</h4>
                  <div className="space-y-2 text-sm text-[#6b5b52] flex-1 flex flex-col justify-center">
                    <p className="font-medium text-[#2d1810]">Pu3 Authentic Malay Restaurant</p>
                    <p>123 Orchard Road, #02-45</p>
                    <p>Singapore 238874</p>
                    <div className="pt-2 border-t border-[#8b4513]/10 space-y-1">
                      <p>
                        <span className="font-medium text-[#2d1810]">Capacity:</span> 120 guests
                      </p>
                      <p>
                        <span className="font-medium text-[#2d1810]">Cuisine:</span> Traditional Malay
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Opening Hours Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 border-[#8b4513]/10 bg-gradient-to-br from-[#f4f1eb] to-[#fefdf9] h-full">
                <div className="text-center h-full flex flex-col">
                  <div className="w-12 h-12 bg-[#033A58] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold mb-3 text-[#2d1810]">Opening Hours</h4>
                  <div className="space-y-2 text-sm text-[#6b5b52] flex-1 flex flex-col justify-center">
                    <div className="flex justify-between">
                      <span>Monday - Thursday</span>
                      <span className="font-medium text-[#2d1810]">11:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Friday - Saturday</span>
                      <span className="font-medium text-[#2d1810]">11:00 AM - 11:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-medium text-[#2d1810]">11:00 AM - 10:00 PM</span>
                    </div>
                    <div className="pt-2 border-t border-[#8b4513]/10">
                      <p className="text-xs text-[#6b5b52]">
                        Last order 30 minutes before closing
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Need Help Card - Below Main Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="p-6 border-[#8b4513]/10 bg-gradient-to-r from-[#2d1810] to-[#8b4513] text-white">
              <div className="text-center">
                <Phone className="w-8 h-8 mx-auto mb-4 text-[#daa520]" />
                <h4 className="font-bold mb-2">Need Immediate Assistance?</h4>
                <p className="text-sm text-gray-200 mb-4">Open Daily 11AM - 10PM</p>
                <Button 
                  variant="outline" 
                  className="border-[#daa520] text-[#daa520] hover:bg-[#daa520] hover:text-white bg-transparent"
                  asChild
                >
                  <a href="tel:+6562345678">Call +65 6234 5678</a>
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}