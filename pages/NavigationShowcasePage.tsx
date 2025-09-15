import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { PageName } from '../components/Router';
import NavigationShowcase from '../components/NavigationShowcase';

interface NavigationShowcasePageProps {
  onNavigate: (page: PageName) => void;
  currentPage: PageName;
}

export default function NavigationShowcasePage({ onNavigate, currentPage }: NavigationShowcasePageProps) {
  const [showNavigation, setShowNavigation] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fefdf9] via-[#f9f7f1] to-[#f4f1eb] flex items-center justify-center p-8">
      <div className="text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold text-[#033A58] mb-6">
            Navigation Showcase
          </h1>
          <p className="text-xl text-[#6b5b52] mb-8 leading-relaxed">
            Experience our beautiful two-tone navigation design inspired by modern restaurant interfaces.
          </p>
          
          <Button
            onClick={() => setShowNavigation(true)}
            className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            Open Navigation Showcase
          </Button>
        </motion.div>

        <motion.div 
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-2xl font-bold text-[#033A58] mb-3">Design Features</h3>
            <ul className="text-left space-y-2 text-[#6b5b52]">
              <li>• Two-tone color scheme</li>
              <li>• Smooth animations</li>
              <li>• Interactive hover effects</li>
              <li>• Responsive design</li>
              <li>• Brand-consistent styling</li>
            </ul>
          </div>

          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-2xl font-bold text-[#033A58] mb-3">Navigation Items</h3>
            <ul className="text-left space-y-2 text-[#6b5b52]">
              <li>• Home</li>
              <li>• About Us</li>
              <li>• Venue Bookings</li>
              <li>• Events</li>
              <li>• Offers</li>
              <li>• Catering</li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Navigation Showcase Component */}
      <NavigationShowcase
        currentPage={currentPage}
        onNavigate={onNavigate}
        isVisible={showNavigation}
        onClose={() => setShowNavigation(false)}
      />
    </div>
  );
}