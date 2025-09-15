import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { MapPin, Phone, Mail, Clock, Navigation, Star } from 'lucide-react';

export default function ContactSection() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: ["111 Somerset Road #02-20", "111 Somerset Singapore 238164", "Somerset Area"],
      link: "https://maps.google.com",
      linkText: "Get Directions"
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+65 9272 0034", "WhatsApp: +65 9272 0034"],
      link: "tel:+6592720034",
      linkText: "Call Now"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["pu3restaurant@gmail.com", "reservations@pu3restaurant@gmail.com"],
      link: "mailto:pu3restaurant@gmail.com",
      linkText: "Send Email"
    },
    {
      icon: Clock,
      title: "Opening Hours",
      details: ["Monday - Sunday", "11:00 AM - 10:00 PM", "Last order: 9:30 PM"],
      link: null,
      linkText: null
    }
  ];

  const highlights = [
    { icon: Navigation, text: "2 minutes walk from Somerset MRT" },
    { icon: Star, text: "Located in 111 Somerset Mall" },
    { icon: MapPin, text: "Private dining rooms for events" }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-[#f4f1eb] to-[#fefdf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-[#228b22]/10 text-[#228b22] border-[#228b22]/20">
            Visit Us
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2d1810] mb-6">
            Find Us in the Heart of
            <span className="text-[#b8860b]"> Somerset</span>
          </h2>
          <p className="text-lg text-[#6b5b52] max-w-3xl mx-auto leading-relaxed">
            Located in the vibrant Somerset district, we're easily accessible and surrounded by Singapore's premier 
            shopping and entertainment areas. Come experience authentic Malay cuisine in our warm and welcoming atmosphere.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-[#2d1810] mb-8">Get in Touch</h3>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info, index) => (
                <Card key={index} className="p-6 border-[#8b4513]/10 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#daa520] to-[#b8860b] rounded-lg flex items-center justify-center">
                        <info.icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[#2d1810] mb-2">{info.title}</h4>
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-sm text-[#6b5b52] mb-1">{detail}</p>
                      ))}
                      {info.link && (
                        <Button 
                          variant="link" 
                          className="h-auto p-0 mt-2 text-[#b8860b] hover:text-[#daa520]"
                          asChild
                        >
                          <a href={info.link} target="_blank" rel="noopener noreferrer">
                            {info.linkText}
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-[#228b22]/10 rounded-full flex items-center justify-center">
                    <highlight.icon className="w-4 h-4 text-[#228b22]" />
                  </div>
                  <span className="text-[#6b5b52]">{highlight.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map & Quick Actions */}
          <div>
            {/* Map Placeholder */}
            <Card className="mb-6 overflow-hidden border-[#8b4513]/10">
              <div className="aspect-video bg-gradient-to-br from-[#228b22]/10 to-[#daa520]/10 flex items-center justify-center relative">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[#b8860b] mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-[#2d1810] mb-2">Interactive Map</h4>
                  <p className="text-sm text-[#6b5b52] mb-4">Click to view full map and directions</p>
                  <Button 
                    className="bg-[#b8860b] hover:bg-[#daa520] text-white"
                    asChild
                  >
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                      Open in Google Maps
                    </a>
                  </Button>
                </div>
                
                {/* Decorative map elements */}
                <div className="absolute top-4 left-4 w-3 h-3 bg-[#228b22] rounded-full animate-pulse"></div>
                <div className="absolute bottom-6 right-6 w-2 h-2 bg-[#daa520] rounded-full animate-pulse delay-300"></div>
                <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-[#8b4513] rounded-full animate-pulse delay-700"></div>
              </div>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button 
                size="lg" 
                className="bg-[#228b22] hover:bg-[#228b22]/90 text-white h-auto py-4 flex-col space-y-2"
              >
                <Phone className="w-5 h-5" />
                <span>Call for Takeaway</span>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-[#b8860b] text-[#b8860b] hover:bg-[#b8860b] hover:text-white h-auto py-4 flex-col space-y-2"
              >
                <Navigation className="w-5 h-5" />
                <span>Get Directions</span>
              </Button>
            </div>

            {/* Special Notice */}
            <Card className="mt-6 p-4 bg-[#daa520]/5 border-[#daa520]/20">
              <div className="flex items-start space-x-3">
                <Star className="w-5 h-5 text-[#daa520] mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[#2d1810] mb-1">Group Bookings Welcome</h4>
                  <p className="text-sm text-[#6b5b52]">
                    Planning a special event? We offer private dining rooms and customized menus for groups of 10 or more. 
                    Contact us for special arrangements and pricing.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}