import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Separator } from '../components/ui/separator';
import PageHeader from '../components/PageHeader';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send
} from 'lucide-react';

export default function ContactPage() {
  // State for form inputs
  const [phoneNumber, setPhoneNumber] = useState('');

  // Function to handle phone number input
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Remove any non-digit characters
    const digitsOnly = value.replace(/\D/g, '');
    // Limit to 8 digits
    const limitedDigits = digitsOnly.slice(0, 8);
    setPhoneNumber(limitedDigits);
  };

  // Function to copy email to clipboard
  const copyEmailToClipboard = async () => {
    try {
      await navigator.clipboard.writeText('pu3restaurant@gmail.com');
      toast.success('Email address copied to clipboard!');
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = 'pu3restaurant@gmail.com';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      toast.success('Email address copied to clipboard!');
    }
  };

  // Function to open Google Maps
  const openGoogleMaps = () => {
    const address = '111 Somerset Road #02-20, 111 Somerset Singapore 238164';
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://maps.google.com/?q=${encodedAddress}`, '_blank');
  };

  // Function to open phone dialer
  const openPhoneDialer = () => {
    window.location.href = 'tel:+6592720034';
  };

  return (
    <div className="min-h-screen bg-[#fefdf9]">
      {/* Page Header */}
      <PageHeader 
        title="Contact Us"
        backgroundImage="https://images.unsplash.com/photo-1604398094161-816e77159455?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250YWN0JTIwcmVzdGF1cmFudCUyMHRlYW18ZW58MXx8fHwxNzU4MDg3NzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-[#033A58] mb-8">Get in Touch</h2>
            
            <div className="space-y-6">
              {/* Location */}
              <div 
                className="flex items-start space-x-4 cursor-pointer group hover:bg-gray-50 p-3 rounded-lg transition-colors duration-200"
                onClick={openGoogleMaps}
              >
                <div className="w-12 h-12 bg-[#C6A767] rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#D6AD60] transition-colors duration-200">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#033A58] mb-1 group-hover:text-[#C6A767] transition-colors duration-200">Location</h3>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-200">
                    111 Somerset Road #02-20<br />
                    111 Somerset Singapore 238164
                  </p>
                  <p className="text-xs text-[#C6A767] mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">Click to open in Google Maps</p>
                </div>
              </div>

              {/* Phone */}
              <div 
                className="flex items-start space-x-4 cursor-pointer group hover:bg-gray-50 p-3 rounded-lg transition-colors duration-200"
                onClick={openPhoneDialer}
              >
                <div className="w-12 h-12 bg-[#C6A767] rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#D6AD60] transition-colors duration-200">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#033A58] mb-1 group-hover:text-[#C6A767] transition-colors duration-200">Phone</h3>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-200">+65 9272 0034</p>
                  <p className="text-xs text-[#C6A767] mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">Click to call</p>
                </div>
              </div>

              {/* Email */}
              <div 
                className="flex items-start space-x-4 cursor-pointer group hover:bg-gray-50 p-3 rounded-lg transition-colors duration-200"
                onClick={copyEmailToClipboard}
              >
                <div className="w-12 h-12 bg-[#C6A767] rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#D6AD60] transition-colors duration-200">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#033A58] mb-1 group-hover:text-[#C6A767] transition-colors duration-200">Email</h3>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-200">pu3restaurant@gmail.com</p>
                  <p className="text-xs text-[#C6A767] mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">Click to copy email address</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4 p-3 rounded-lg">
                <div className="w-12 h-12 bg-[#C6A767] rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#033A58] mb-1">Opening Hours</h3>
                  <div className="text-gray-600">
                    <p>Monday - Sunday</p>
                    <p>11:30 AM - 10:30 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="p-8 border-[#8b4513]/10">
              <h2 className="text-3xl font-bold text-[#033A58] mb-8">Send us a Message</h2>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#033A58] mb-2">
                      First Name
                    </label>
                    <Input 
                      placeholder="Your first name"
                      className="border-[#8b4513]/20 focus:border-[#C6A767]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#033A58] mb-2">
                      Last Name
                    </label>
                    <Input 
                      placeholder="Your last name"
                      className="border-[#8b4513]/20 focus:border-[#C6A767]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#033A58] mb-2">
                    Email
                  </label>
                  <Input 
                    type="email"
                    placeholder="your.email@example.com"
                    className="border-[#8b4513]/20 focus:border-[#C6A767]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#033A58] mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">+65</span>
                    </div>
                    <Input 
                      type="tel"
                      placeholder="1234 5678"
                      className="border-[#8b4513]/20 focus:border-[#C6A767] pl-12"
                      value={phoneNumber}
                      onChange={handlePhoneChange}
                      maxLength={8}
                      pattern="[0-9]*"
                      inputMode="numeric"
                    />
                  </div>
                  {phoneNumber.length > 0 && phoneNumber.length < 8 && (
                    <p className="text-xs text-red-500 mt-1">Please enter 8 digits</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#033A58] mb-2">
                    Message
                  </label>
                  <Textarea 
                    rows={5}
                    placeholder="Tell us more about your inquiry..."
                    className="border-[#8b4513]/20 focus:border-[#C6A767] resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-[#C6A767] hover:bg-[#D6AD60] text-white"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>

      </div>
    </div>
  );
}