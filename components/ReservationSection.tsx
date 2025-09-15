import { useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Calendar, Clock, Users, Star, CheckCircle } from 'lucide-react';

export default function ReservationSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    occasion: '',
    requests: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Reservation submitted:', formData);
  };

  const timeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
  ];

  const occasions = [
    'Casual Dining', 'Birthday Celebration', 'Anniversary', 'Business Meeting',
    'Family Gathering', 'Date Night', 'Special Occasion', 'Other'
  ];

  const features = [
    {
      icon: CheckCircle,
      title: "Guaranteed Seating",
      description: "Your table will be ready when you arrive"
    },
    {
      icon: Star,
      title: "Special Arrangements",
      description: "Let us know about dietary requirements or celebrations"
    },
    {
      icon: Users,
      title: "Group Friendly",
      description: "Accommodating parties from 1 to 20 guests"
    }
  ];

  return (
    <section id="reservations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-[#b8860b]/10 text-[#8b4513] border-[#b8860b]/20">
            Reservations
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2d1810] mb-6">
            Book Your
            <span className="text-[#b8860b]"> Perfect Dining Experience</span>
          </h2>
          <p className="text-lg text-[#6b5b52] max-w-3xl mx-auto leading-relaxed">
            Secure your table at Pu3 Restaurant and get ready for an unforgettable journey through authentic Malay flavors. 
            We look forward to serving you with warm hospitality and exceptional cuisine.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Reservation Form */}
          <div className="lg:col-span-2">
            <Card className="p-8 border-[#8b4513]/10 shadow-xl">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-[#daa520] to-[#b8860b] rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2d1810]">Make a Reservation</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]"
                      required
                    />
                  </div>
                </div>

                <div>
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
                </div>

                {/* Reservation Details */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="date">Preferred Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="time">Preferred Time *</Label>
                    <Select value={formData.time} onValueChange={(value) => setFormData({ ...formData, time: value })}>
                      <SelectTrigger className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]">
                        <Clock className="w-4 h-4 mr-2" />
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>{time}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="guests">Number of Guests *</Label>
                    <Select value={formData.guests} onValueChange={(value) => setFormData({ ...formData, guests: value })}>
                      <SelectTrigger className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]">
                        <Users className="w-4 h-4 mr-2" />
                        <SelectValue placeholder="Guests" />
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
                </div>

                <div>
                  <Label htmlFor="occasion">Occasion (Optional)</Label>
                  <Select value={formData.occasion} onValueChange={(value) => setFormData({ ...formData, occasion: value })}>
                    <SelectTrigger className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]">
                      <SelectValue placeholder="Select occasion" />
                    </SelectTrigger>
                    <SelectContent>
                      {occasions.map((occasion) => (
                        <SelectItem key={occasion} value={occasion}>{occasion}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="requests">Special Requests or Dietary Requirements</Label>
                  <Textarea
                    id="requests"
                    value={formData.requests}
                    onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
                    className="mt-1 border-[#8b4513]/20 focus:border-[#b8860b] focus:ring-[#b8860b]"
                    placeholder="Please let us know about any allergies, dietary restrictions, or special arrangements..."
                    rows={3}
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-[#b8860b] hover:bg-[#daa520] text-white py-4"
                >
                  Confirm Reservation
                </Button>
              </form>
            </Card>
          </div>

          {/* Sidebar Information */}
          <div className="space-y-6">
            {/* Features */}
            <Card className="p-6 border-[#8b4513]/10">
              <h4 className="font-bold text-[#2d1810] mb-4">Why Book with Us?</h4>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-[#228b22]/10 rounded-full flex items-center justify-center">
                        <feature.icon className="w-4 h-4 text-[#228b22]" />
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-[#2d1810] mb-1">{feature.title}</h5>
                      <p className="text-sm text-[#6b5b52]">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Contact Info */}
            <Card className="p-6 border-[#8b4513]/10 bg-gradient-to-br from-[#daa520]/5 to-[#b8860b]/5">
              <h4 className="font-bold text-[#2d1810] mb-4">Need Immediate Assistance?</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-[#b8860b]" />
                  <span className="text-sm text-[#6b5b52]">Open Daily 11AM - 10PM</span>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full border-[#b8860b] text-[#b8860b] hover:bg-[#b8860b] hover:text-white"
                  asChild
                >
                  <a href="tel:+6562345678">Call +65 6234 5678</a>
                </Button>
              </div>
            </Card>

            {/* Policy */}
            <Card className="p-6 border-[#8b4513]/10">
              <h4 className="font-bold text-[#2d1810] mb-3">Reservation Policy</h4>
              <ul className="text-sm text-[#6b5b52] space-y-2">
                <li>• Reservations can be made up to 30 days in advance</li>
                <li>• Please arrive within 15 minutes of your reservation time</li>
                <li>• Cancellations must be made at least 2 hours in advance</li>
                <li>• Large groups (8+) may require a deposit</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}