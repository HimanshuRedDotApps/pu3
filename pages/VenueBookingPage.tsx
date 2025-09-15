import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Calendar, Clock, Users, CheckCircle, MapPin, Building, Star, Crown, Heart, Coffee, Sun, Moon, Phone } from 'lucide-react';
import PageHeader from '../components/PageHeader';

// Custom social media icons to match Footer
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function VenueBookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    selectedVenue: '',
    name: '',
    email: '',
    phone: '',
    date: '',
    eventType: '',
    timeSlotType: '',
    numberOfPax: '',
    remarks: ''
  });

  // Add ref for scroll target
  const pageTopRef = useRef<HTMLDivElement>(null);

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
    setCurrentStep(4); // Show success step
    // Use immediate scroll to top for better UX
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, 100);
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      // Use immediate scroll to top for better UX
      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      // Use immediate scroll to top for better UX
      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  // Event Types
  const eventTypes = [
    'Wedding Reception',
    'Corporate Event',
    'Birthday Party',
    'Anniversary Celebration',
    'Business Meeting',
    'Product Launch',
    'Team Building',
    'Graduation Party',
    'Conference',
    'Seminar',
    'Workshop',
    'Other'
  ];

  // Venue Options with enhanced details
  const venues = [
    {
      id: 'main-hall',
      name: 'Main Banquet Hall',
      capacity: '80-120 guests',
      image: 'https://images.unsplash.com/photo-1754466511796-b2070527672d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYW5xdWV0JTIwaGFsbCUyMGVsZWdhbnQlMjBiYWxscm9vbXxlbnwxfHx8fDE3NTc4NzM0MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Our largest venue perfect for grand celebrations and corporate events with premium amenities and professional staging.',
      socialMedia: {
        instagram: 'https://instagram.com/pu3mainbanquet',
        facebook: 'https://facebook.com/pu3mainbanquet',
        twitter: 'https://twitter.com/pu3mainbanquet'
      },
      features: ['Audio/Visual System', 'Dance Floor', 'Stage Area', 'Private Bar', 'Catering Kitchen', 'Parking Available'],
      highlights: ['Premium sound system', 'LED lighting', 'Climate controlled', 'Professional staging']
    },
    {
      id: 'private-dining',
      name: 'Private Dining Room',
      capacity: '20-40 guests',
      image: 'https://images.unsplash.com/photo-1705591932166-d5f01adb2b53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcHJpdmF0ZSUyMGRpbmluZyUyMHJvb20lMjByZXN0YXVyYW50fGVufDF8fHx8MTc1Nzg3MzQyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Elegant private space ideal for intimate gatherings and exclusive business meetings with personalized service.',
      socialMedia: {
        instagram: 'https://instagram.com/pu3privatedining',
        facebook: 'https://facebook.com/pu3privatedining',
        twitter: 'https://twitter.com/pu3privatedining'
      },
      features: ['Intimate Setting', 'Round Tables', 'Private Entrance', 'Personalized Menu', 'Dedicated Service'],
      highlights: ['Exclusive access', 'Custom menu options', 'Personal butler service', 'Wine cellar access']
    },
    {
      id: 'garden-pavilion',
      name: 'Garden Pavilion',
      capacity: '30-60 guests',
      image: 'https://images.unsplash.com/photo-1729603370373-bf46f17a9d06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwZ2FyZGVuJTIwcGF2aWxpb24lMjB3ZWRkaW5nJTIwdmVudWV8ZW58MXx8fHwxNzU3ODczNDI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Beautiful outdoor venue surrounded by lush greenery for unique and memorable events with natural lighting.',
      socialMedia: {
        instagram: 'https://instagram.com/pu3gardenpavilion',
        facebook: 'https://facebook.com/pu3gardenpavilion',
        twitter: 'https://twitter.com/pu3gardenpavilion'
      },
      features: ['Outdoor Setting', 'Garden Views', 'Natural Lighting', 'Al Fresco Dining', 'Weather Protection'],
      highlights: ['Tropical garden setting', 'Open-air dining', 'Photo opportunities', 'Sunset views']
    },
    {
      id: 'boardroom',
      name: 'Executive Boardroom',
      capacity: '10-25 guests',
      image: 'https://images.unsplash.com/photo-1709803857154-d20ee16ff763?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBleGVjdXRpdmUlMjBib2FyZHJvb20lMjBjb25mZXJlbmNlJTIwcm9vbXxlbnwxfHx8fDE3NTc4NzM0Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Professional environment perfect for meetings, presentations, and small conferences with high-tech amenities.',
      socialMedia: {
        instagram: 'https://instagram.com/pu3boardroom',
        facebook: 'https://facebook.com/pu3boardroom',
        twitter: 'https://twitter.com/pu3boardroom'
      },
      features: ['Conference Setup', 'Presentation Screen', 'High-Speed WiFi', 'Catering Service', 'Video Conferencing'],
      highlights: ['4K display screens', 'Video conferencing', 'High-speed internet', 'Executive catering']
    }
  ];

  // Time Slot Types
  const timeSlotTypes = [
    {
      id: 'morning',
      name: 'Morning Session',
      time: '9:00 AM - 1:00 PM',
      icon: Sun,
      description: 'Perfect for breakfast meetings, workshops, and seminars'
    },
    {
      id: 'afternoon',
      name: 'Afternoon Session',
      time: '2:00 PM - 6:00 PM',
      icon: Coffee,
      description: 'Ideal for lunch events, training sessions, and team meetings'
    },
    {
      id: 'evening',
      name: 'Evening Session',
      time: '6:00 PM - 11:00 PM',
      icon: Moon,
      description: 'Perfect for dinner events, celebrations, and receptions'
    }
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
            <h3 className="text-xl font-bold text-[#2d1810] mb-2">Choose Your Perfect Venue</h3>
            <p className="text-[#6b5b52] mb-6">Select from our premium venue options to create the perfect setting for your event.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {venues.map((venue) => (
                <motion.div
                  key={venue.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`h-full rounded-lg border-2 cursor-pointer transition-all duration-200 overflow-hidden ${
                    formData.selectedVenue === venue.id
                      ? 'border-[#C6A767] bg-[#C6A767]/5 ring-2 ring-[#C6A767]/20'
                      : 'border-[#8b4513]/20 hover:border-[#C6A767]/50 hover:bg-[#f4f1eb]/50'
                  }`}
                  onClick={() => setFormData({ ...formData, selectedVenue: venue.id })}
                >
                  {/* Venue Image */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img 
                      src={venue.image} 
                      alt={venue.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                    
                    {/* Selection Indicator */}
                    <div className={`absolute top-3 right-3 w-5 h-5 rounded-full border-2 border-white ${
                      formData.selectedVenue === venue.id ? 'bg-[#C6A767]' : 'bg-white/50'
                    } flex items-center justify-center`}>
                      {formData.selectedVenue === venue.id && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                  </div>
                  
                  {/* Venue Details */}
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex-1">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-base font-bold text-[#2d1810] line-clamp-1 flex-1">{venue.name}</h4>
                        <div className="text-right ml-2">
                          <p className="text-xs text-[#6b5b52] whitespace-nowrap">{venue.capacity}</p>
                        </div>
                      </div>
                      
                      {/* Description */}
                      <p className="text-[#6b5b52] text-xs leading-relaxed line-clamp-2 mb-3">{venue.description}</p>
                      
                      {/* Social Media Icons - Left Aligned */}
                      <div className="flex items-center justify-start space-x-2 mb-3">
                        <motion.a
                          href={venue.socialMedia.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-6 h-6 bg-gradient-to-r from-[#E4405F] via-[#F56040] to-[#FCAF45] hover:from-[#D73502] hover:via-[#E1306C] hover:to-[#FD1D1D] text-white rounded-full flex items-center justify-center transition-all shadow-sm hover:shadow-md transform hover:scale-105 duration-200"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <InstagramIcon />
                        </motion.a>
                        <motion.a
                          href={venue.socialMedia.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-6 h-6 bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-full flex items-center justify-center transition-colors shadow-sm hover:shadow-md transform hover:scale-105 duration-200"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FacebookIcon />
                        </motion.a>
                        <motion.a
                          href={venue.socialMedia.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-6 h-6 bg-gray-700 hover:bg-gray-600 text-white rounded-full flex items-center justify-center transition-colors shadow-sm hover:shadow-md transform hover:scale-105 duration-200"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <XIcon />
                        </motion.a>
                      </div>
                    </div>

                    {/* Selection Status */}
                    {formData.selectedVenue === venue.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[#C6A767]/10 border border-[#C6A767]/30 rounded-md p-2 text-left"
                      >
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-3 h-3 text-[#C6A767] flex-shrink-0" />
                          <span className="text-xs font-medium text-[#C6A767]">Selected Venue</span>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );
      
      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="text-xl font-bold text-[#2d1810] mb-6">Personal Information</h3>
            <p className="text-[#6b5b52] mb-6">Please provide your contact details for the venue booking.</p>
            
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
                    className="mt-1 border-[#8b4513]/20 focus:border-[#C6A767] focus:ring-[#C6A767]"
                    placeholder="Enter your full name"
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
                    className="mt-1 border-[#8b4513]/20 focus:border-[#C6A767] focus:ring-[#C6A767]"
                    placeholder="Enter your email address"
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
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <span className="text-[#6b5b52] font-medium">+65</span>
                  </div>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => {
                      // Only allow digits and limit to 8 characters
                      const value = e.target.value.replace(/\D/g, '').slice(0, 8);
                      setFormData({ ...formData, phone: value });
                    }}
                    className="mt-1 border-[#8b4513]/20 focus:border-[#C6A767] focus:ring-[#C6A767] pl-12"
                    placeholder="XXXX XXXX"
                    maxLength={8}
                    required
                  />
                </div>
              </motion.div>
              
              {/* Show selected venue summary */}
              {formData.selectedVenue && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#f4f1eb] rounded-lg p-4 mt-6"
                >
                  <h4 className="font-semibold text-[#2d1810] mb-2">Selected Venue</h4>
                  <div className="flex items-center gap-3">
                    <Building className="w-5 h-5 text-[#C6A767]" />
                    <div>
                      <p className="font-medium text-[#2d1810]">
                        {venues.find(v => v.id === formData.selectedVenue)?.name}
                      </p>
                      <p className="text-sm text-[#6b5b52]">
                        {venues.find(v => v.id === formData.selectedVenue)?.capacity}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        );
      
      case 3:
        const selectedVenue = venues.find(venue => venue.id === formData.selectedVenue);
        const selectedTimeSlot = timeSlotTypes.find(slot => slot.id === formData.timeSlotType);
        
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="text-xl font-bold text-[#2d1810] mb-6">Venue Booking Details</h3>
            <p className="text-[#6b5b52] mb-6">Complete your booking with event details and preferences.</p>
            
            <div className="space-y-6">
              {/* Date Selection */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Label htmlFor="date">Event Date *</Label>
                <div className="relative mt-1">
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="border-[#8b4513]/20 focus:border-[#C6A767] focus:ring-[#C6A767] pr-10"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <Calendar className="w-4 h-4 text-[#6b5b52]" />
                  </div>
                </div>
              </motion.div>

              {/* Event Type Selection */}
              <div>
                <Label htmlFor="eventType">Event Type *</Label>
                <Select value={formData.eventType} onValueChange={(value) => setFormData({ ...formData, eventType: value })}>
                  <SelectTrigger className="mt-1 border-[#8b4513]/20 focus:border-[#C6A767] focus:ring-[#C6A767]">
                    <Star className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Select event type" />
                  </SelectTrigger>
                  <SelectContent>
                    {eventTypes.map((event) => (
                      <SelectItem key={event} value={event}>
                        {event}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Time Slot Type Selection */}
              {formData.eventType && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Label className="text-base font-medium text-[#2d1810]">Select Time Slot *</Label>
                  <div className="grid md:grid-cols-3 gap-4 mt-3">
                    {timeSlotTypes.map((slot) => {
                      const IconComponent = slot.icon;
                      return (
                        <motion.div
                          key={slot.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                            formData.timeSlotType === slot.id
                              ? 'border-[#C6A767] bg-[#C6A767]/5'
                              : 'border-[#8b4513]/20 hover:border-[#C6A767]/50'
                          }`}
                          onClick={() => setFormData({ ...formData, timeSlotType: slot.id })}
                        >
                          <div className="text-center">
                            <IconComponent className="w-6 h-6 mx-auto mb-2 text-[#C6A767]" />
                            <h4 className="font-medium text-[#2d1810]">{slot.name}</h4>
                            <p className="text-sm text-[#6b5b52] mt-1">{slot.time}</p>
                            <p className="text-xs text-[#6b5b52] mt-2">{slot.description}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Number of Pax */}
              {formData.timeSlotType && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Label htmlFor="numberOfPax">Number of Guests *</Label>
                  <Select value={formData.numberOfPax} onValueChange={(value) => setFormData({ ...formData, numberOfPax: value })}>
                    <SelectTrigger className="mt-1 border-[#8b4513]/20 focus:border-[#C6A767] focus:ring-[#C6A767]">
                      <Users className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Select number of guests" />
                    </SelectTrigger>
                    <SelectContent>
                      {[...Array(15)].map((_, i) => {
                        const value = (i + 1) * 10;
                        return (
                          <SelectItem key={value} value={String(value)}>
                            {value} {value === 10 ? 'Guest' : 'Guests'}
                          </SelectItem>
                        );
                      })}
                      <SelectItem value="150+">150+ Guests</SelectItem>
                    </SelectContent>
                  </Select>
                </motion.div>
              )}

              {/* Remarks */}
              {formData.numberOfPax && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ scale: 1.01 }}
                  className="transition-all"
                >
                  <Label htmlFor="remarks">Remarks or Special Requirements</Label>
                  <Textarea
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                    className="mt-1 border-[#8b4513]/20 focus:border-[#C6A767] focus:ring-[#C6A767]"
                    placeholder="Please let us know about any special arrangements, catering preferences, equipment needs, or other requirements..."
                    rows={3}
                  />
                </motion.div>
              )}
            </div>
          </motion.div>
        );
      
      case 4:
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
            <h3 className="text-2xl font-bold text-[#2d1810] mb-4">Venue Booking Submitted!</h3>
            <p className="text-[#6b5b52] mb-6 leading-relaxed">
              Thank you for choosing Pu3 Restaurant for your special event. Our team will review your booking request 
              and contact you within 24 hours to confirm availability and discuss details.
            </p>
            <div className="bg-[#f4f1eb] rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-[#2d1810] mb-2">Booking Summary</h4>
              <p className="text-sm text-[#6b5b52]">
                {formData.name} • {formData.eventType} • {formData.numberOfPax} guests • {formData.date}
              </p>
              <p className="text-sm text-[#6b5b52]">
                {venues.find(v => v.id === formData.selectedVenue)?.name} • {timeSlotTypes.find(t => t.id === formData.timeSlotType)?.name}
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                className="bg-[#C6A767] hover:bg-[#D6AD60] text-white"
                onClick={() => {
                  setCurrentStep(1);
                  setFormData({
                    selectedVenue: '',
                    name: '',
                    email: '',
                    phone: '',
                    date: '',
                    eventType: '',
                    timeSlotType: '',
                    numberOfPax: '',
                    remarks: ''
                  });
                }}
              >
                Make Another Booking
              </Button>
            </motion.div>
          </motion.div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#fefdf9]">
      {/* Scroll target ref */}
      <div ref={pageTopRef} className="absolute top-0" />
      
      {/* Page Header */}
      <PageHeader 
        title="Venue Booking"
        backgroundImage="https://images.unsplash.com/photo-1624763149686-1893acf73092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwdmVudWUlMjBib29raW5nJTIwZXZlbnQlMjBoYWxsJTIwYmFucXVldHxlbnwxfHx8fDE3NTgwMDc1OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      />

      {/* Main Content - Fixed positioning to ensure content appears at top */}
      <section className="py-6 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Booking Form - Fixed height container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <Card className="p-8 border-[#8b4513]/10 shadow-xl min-h-[600px]">
              {/* Progress Indicator */}
              {currentStep < 4 && (
                <motion.div 
                  className="mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center justify-center space-x-4 mb-3">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex items-center">
                        <motion.div 
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                            currentStep >= step 
                              ? 'bg-[#C6A767] text-white' 
                              : 'bg-gray-200 text-gray-500'
                          }`}
                          whileHover={{ scale: 1.1 }}
                          animate={{ 
                            backgroundColor: currentStep >= step ? '#C6A767' : '#e5e7eb'
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          {currentStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                        </motion.div>
                        {step < 3 && (
                          <motion.div 
                            className={`w-16 h-1 mx-2 rounded transition-colors duration-300 ${
                              currentStep > step ? 'bg-[#C6A767]' : 'bg-gray-200'
                            }`}
                            animate={{ 
                              backgroundColor: currentStep > step ? '#C6A767' : '#e5e7eb'
                            }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center space-x-12 text-sm text-[#6b5b52]">
                    <span>Choose Venue</span>
                    <span>Personal Info</span>
                    <span>Booking Details</span>
                  </div>
                </motion.div>
              )}

              {/* Step Content Container - Positioned at top */}
              <div className="relative">
                <form onSubmit={handleSubmit}>
                  <AnimatePresence mode="wait">
                    {renderStepContent()}
                  </AnimatePresence>

                  {/* Form Navigation - Positioned at bottom of form */}
                  {currentStep < 4 && (
                    <motion.div 
                      className="flex justify-between mt-8 pt-6 border-t border-[#8b4513]/10"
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
                        {currentStep === 3 ? (
                          <Button 
                            type="submit" 
                            className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8"
                            disabled={!formData.selectedVenue || !formData.name || !formData.email || !formData.phone || !formData.date || !formData.eventType || !formData.timeSlotType || !formData.numberOfPax}
                          >
                            Submit Booking Request
                          </Button>
                        ) : (
                          <Button 
                            type="button" 
                            onClick={nextStep}
                            className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8"
                            disabled={
                              (currentStep === 1 && !formData.selectedVenue) ||
                              (currentStep === 2 && (!formData.name || !formData.email || !formData.phone))
                            }
                          >
                            Next Step
                          </Button>
                        )}
                      </motion.div>
                    </motion.div>
                  )}
                </form>
              </div>
            </Card>
          </motion.div>

          {/* Contact Information Card */}
          {/* // ... remove this code ... */}

          {/* Need Immediate Assistance Card - Same as ReservationPage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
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