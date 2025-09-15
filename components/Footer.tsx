import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ArrowUp
} from 'lucide-react';
import { PageName } from './Router';
import logoImage from 'figma:asset/b41fa3302d99dad5d1a2903cb4e235f03fdfc531.png';
import redDotLogo from 'figma:asset/3f20f4c9b914f9ca8000bd8892632708d024b86e.png';

// Custom social media icons as SVG components
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <defs>
      <linearGradient id="tiktok-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF0050" />
        <stop offset="100%" stopColor="#00F2EA" />
      </linearGradient>
    </defs>
    <path 
      fill="url(#tiktok-gradient)"
      d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
    />
  </svg>
);

interface FooterProps {
  onNavigate?: (page: PageName) => void;
  currentPage?: PageName;
}

export default function Footer({ onNavigate, currentPage }: FooterProps) {
  const quickLinks = [
    { name: 'Home', page: 'home' as PageName },
    { name: 'Menu', page: 'order-now' as PageName },
    { name: 'About Us', page: 'about' as PageName },
    { name: 'Portfolio', page: 'portfolio' as PageName },
    { name: 'Venue Bookings', page: 'venue-booking' as PageName },
    { name: 'Events', page: 'events' as PageName },
    { name: 'Offers & Promotions', page: 'promotions' as PageName },
    { name: 'Catering', page: 'catering' as PageName },
    { name: 'Contact Us', page: 'contact' as PageName }
  ];

  const services = [
    { name: 'Dine-In', href: '#' },
    { name: 'Takeaway', href: '#' },
    { name: 'Catering Services', href: '#' },
    { name: 'Private Events', href: '#' },
    { name: 'Gift Vouchers', href: '#' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white relative">
      {/* Scroll to Top Button */}
      <button
        className="absolute -top-6 right-8 w-12 h-12 bg-[#b8860b] hover:bg-[#daa520] text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
        onClick={scrollToTop}
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Newsletter Section - Only show on home page */}
      {currentPage === 'home' && (
        <div className="border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-2">Stay Connected</h3>
                <p className="text-gray-300">
                  Subscribe to our newsletter for exclusive offers, new menu items, and special events.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-[#daa520] focus:ring-[#daa520] flex-1"
                />
                <Button className="bg-[#b8860b] hover:bg-[#daa520] text-white whitespace-nowrap transition-colors">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-12">
          {/* Restaurant Info */}
          <div>
            <div 
              className="flex items-center mb-6 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onNavigate?.('home')}
            >
              <img
                src={logoImage}
                alt="Pu3 Restaurant Logo"
                className="h-16 w-16 object-contain"
              />
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              The PU3 takes pride in inviting you to one of Singapore's most sumptuous and diverse Halal Buffet Singapore restaurant.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              {[
                { icon: MapPin, text: "111 Somerset Road #02-20, 111 Somerset Singapore 238164" },
                { icon: Phone, text: "+65 9272 0034" },
                { icon: Mail, text: "pu3restaurant@gmail.com" },
                { icon: Clock, text: "Daily 11:00 AM - 10:00 PM" }
              ].map((contact, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-3 group"
                >
                  <contact.icon className="w-5 h-5 text-[#daa520] flex-shrink-0" />
                  <span className="text-gray-300 group-hover:text-white transition-colors duration-200">{contact.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="ml-8">
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => onNavigate?.(link.page)}
                    className="text-gray-300 hover:text-[#daa520] transition-colors duration-200 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Map Widget */}
          <div>
            <h3 className="text-lg font-bold mb-6">Find Us</h3>
            <div 
              className="relative group cursor-pointer rounded-lg overflow-hidden border-2 border-[#daa520]/30 hover:border-[#daa520] transition-all duration-300 hover:shadow-lg"
              onClick={() => window.open('https://maps.google.com/maps?q=111+Somerset+Road+%2302-20,+111+Somerset+Singapore+238164', '_blank')}
            >
              {/* Map Iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7964949189785!2d103.83736!3d1.30037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da19b276b42773%3A0x8b7bb99c8a2b5c8e!2s111%20Somerset%20Rd%2C%20Singapore!5e0!3m2!1sen!2ssg!4v1699000000000!5m2!1sen!2ssg"
                width="100%"
                height="150"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="pointer-events-none group-hover:brightness-110 transition-all duration-300"
              />
              
              {/* Clickable Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/70 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm font-medium">View in Google Maps</span>
                </div>
              </div>

              {/* Location Pin Indicator */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-6 h-6 bg-red-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            
            {/* Map Caption */}
            <p className="text-xs text-gray-400 mt-3 text-center">
              Click map to get directions to our restaurant
            </p>

            {/* Social Media */}
            <div className="mt-8">
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <button 
                  className="w-10 h-10 bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-full flex items-center justify-center transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 duration-200"
                  aria-label="Follow us on Facebook"
                  onClick={() => window.open('https://www.facebook.com/pu3restaurant', '_blank', 'noopener,noreferrer')}
                >
                  <FacebookIcon />
                </button>
                <button 
                  className="w-10 h-10 bg-gradient-to-r from-[#E4405F] via-[#F56040] to-[#FCAF45] hover:from-[#D73502] hover:via-[#E1306C] hover:to-[#FD1D1D] text-white rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl transform hover:scale-105 duration-200"
                  aria-label="Follow us on Instagram"
                  onClick={() => window.open('https://www.instagram.com/pu3restaurant/', '_blank', 'noopener,noreferrer')}
                >
                  <InstagramIcon />
                </button>
                <button 
                  className="w-10 h-10 bg-gray-700 hover:bg-gray-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 duration-200"
                  aria-label="Follow us on X"
                  onClick={() => window.open('https://twitter.com/pu3restaurant', '_blank', 'noopener,noreferrer')}
                >
                  <XIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-white/10" />

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-400 text-sm">
            © 2024 Pu3 Restaurant. All rights reserved. | Privacy Policy | Terms of Service
          </div>
          <div className="flex items-center space-x-2 text-gray-400 text-sm">
            <span>Powered by </span>
            <a 
              href="https://reddotinnovative.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-[rgb(239_51_64)] hover:text-[rgb(220_38_51)] transition-colors duration-200 hover:underline"
            >
              <img 
                src={redDotLogo} 
                alt="Red Dot Innovative Logo" 
                className="w-4 h-4 object-contain"
              />
              <span>Red Dot Innovative</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}