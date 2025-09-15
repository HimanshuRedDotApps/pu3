import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Clock, MapPin, ChefHat, Award, Users, ArrowRight } from 'lucide-react';
import { PageName } from '../components/Router';
import MouseScrollIndicator from '../components/MouseScrollIndicator';
import heroImage from 'figma:asset/4ba30a4b656ba3bd1eecac370dd03a477ab2df5f.png';

interface HomePageProps {
  onNavigate?: (page: PageName) => void;
  onAddToCart?: (item: any) => void;
}

export default function HomePage({ onNavigate, onAddToCart }: HomePageProps) {
  const featuredDishes = [
    {
      name: "Nasi Lemak Royale",
      description: "Our signature dish with coconut rice, rendang, and traditional accompaniments",
      price: "S$18.90",
      image: "https://images.unsplash.com/photo-1663861622943-d21bb13f414f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNpJTIwbGVtYWslMjBtYWxheXNpYW4lMjBmb29kfGVufDF8fHx8MTc1Njk5Mzg4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Beef Rendang Premium",
      description: "Slow-cooked beef in rich coconut curry with authentic spices",
      price: "S$22.90",
      image: "https://images.unsplash.com/photo-1565791955315-def31c729d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Char Kway Teow",
      description: "Wok-fried flat rice noodles with prawns, Chinese sausage, and bean sprouts",
      price: "S$12.90",
      image: "https://images.unsplash.com/photo-1730177871173-94898b9a17ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXJ2YWwubmV3JTIwY29va2luZyUyMGNsYXNzJTIwZGVtb25zdHJhdGlvbnxlbnwxfHx8fDE3NTc0ODQ1ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const highlights = [
    {
      icon: ChefHat,
      title: "Master Chefs",
      description: "30+ years of culinary expertise bringing authentic Malay flavors to life"
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Singapore's Best Malay Restaurant 2023 & Heritage Food Excellence"
    },
    {
      icon: Users,
      title: "Family Legacy",
      description: "4 generations of traditional recipes preserved and perfected"
    }
  ];

  const upcomingEvents = [
    {
      title: "Traditional Malay Cultural Night",
      date: "March 15, 2024",
      time: "7:00 PM - 10:00 PM",
      description: "Experience authentic Malay dance performances and traditional music while enjoying our signature dishes.",
      price: "S$45 per person",
      image: "https://images.unsplash.com/photo-1741272689174-f7f03b09a0ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheSUyMGN1bHR1cmFsJTIwZXZlbnQlMjB0cmFkaXRpb25hbCUyMGRhbmNlfGVufDF8fHx8MTc1NzQ4NDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Cultural"
    },
    {
      title: "Live Jazz & Rendang Night",
      date: "March 22, 2024", 
      time: "8:00 PM - 11:00 PM",
      description: "Smooth jazz melodies paired with our award-winning rendang and signature cocktails for a perfect evening.",
      price: "S$35 per person",
      image: "https://images.unsplash.com/photo-1631972963465-08a7b7da9b04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZlJTIwY29va2luZyUyMGNsYXNzJTIwZGVtb25zdHJhdGlvbnxlbnwxfHx8fDE3NTc0ODQ1ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Music"
    },
    {
      title: "Master Chef Cooking Workshop",
      date: "March 29, 2024",
      time: "2:00 PM - 5:00 PM", 
      description: "Learn the secrets of authentic Malay cooking from our master chefs. Includes hands-on preparation and tasting.",
      price: "S$68 per person",
      image: "https://images.unsplash.com/photo-1578366941741-9e517759c620?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZyUyMGNsYXNzJTIwZGVtb25zdHJhdGlvbnxlbnwxfHx8fDE3NTc0ODQ1ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Workshop"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={heroImage}
            alt="Traditional Malay Feast - Authentic Cuisine on Banana Leaves"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center">
            <motion.div
              className="text-center max-w-4xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-8 leading-tight lg:whitespace-nowrap">
                Taste the <span className="text-[#C6A767]">Soul of Singapore</span>
              </h1>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8 py-4 transition-all duration-300 hover:shadow-xl"
                  onClick={() => onNavigate?.('reservations')}
                >
                  Book Your Table
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-white bg-white/10 text-white hover:bg-white hover:text-[#033A58] px-8 py-4 transition-all duration-300"
                  onClick={() => onNavigate?.('order-now')}
                >
                  Order Now
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mouse Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <MouseScrollIndicator 
            onClick={() => {
              const nextSection = document.querySelector('section:nth-child(2)');
              if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          />
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-[#033A58] mb-6">
              Why We're Singapore's
              <span className="text-[#C6A767]"> Favorite</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our commitment to authenticity, quality, and tradition has made us a beloved dining destination for locals and visitors alike.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <Card className="p-8 text-center border-0 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.15)] transition-all duration-300 bg-gradient-to-br from-white to-gray-50">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#C6A767] to-[#D6AD60] rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <highlight.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#033A58] mb-4">{highlight.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{highlight.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-[#033A58] mb-6">
              Culinary
              <span className="text-[#C6A767]"> Masterpieces</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Each dish is a celebration of traditional Malay cuisine, crafted with the finest ingredients and time-honored techniques.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {featuredDishes.map((dish, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-[#033A58] mb-2">{dish.name}</h3>
                    <p className="text-gray-600 mb-3 leading-relaxed flex-1 text-sm">{dish.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-xl font-bold text-[#C6A767]">{dish.price}</span>
                      <Button 
                        size="sm" 
                        className="bg-[#C6A767] hover:bg-[#D6AD60] text-white transition-all duration-300"
                        onClick={() => onNavigate?.('order-now')}
                      >
                        Order Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Button 
              size="lg" 
              variant="outline"
              className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white px-8 py-4 transition-all duration-300 hover:shadow-lg"
              onClick={() => onNavigate?.('order-now')}
            >
              View Complete Menu
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-[#033A58] mb-6">
              Upcoming
              <span className="text-[#C6A767]"> Events</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Join us for special cultural experiences, live performances, and culinary workshops that celebrate the rich heritage of Malay cuisine.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                  <div className="relative aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-[#C6A767] text-white px-3 py-1">
                        {event.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#033A58] mb-3">{event.title}</h3>
                    <div className="flex items-center text-gray-500 mb-2">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{event.date} • {event.time}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-4">{event.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-[#C6A767]">{event.price}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Button 
              size="lg" 
              variant="outline"
              className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white px-8 py-4 transition-all duration-300 hover:shadow-lg"
              onClick={() => onNavigate?.('events')}
            >
              View All Events
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-gradient-to-br from-[#033A58] via-[#033A58] to-[#024A6B] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1656249705682-9d3ce3fe4178?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheSUyMGN1bHR1cmFsJTIwZXZlbnQlMjB0cmFkaXRpb25hbCUyMGRhbmNlfGVufDF8fHwxNzU3MzUzMTkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')] bg-cover bg-center opacity-10"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready for an Unforgettable
              <span className="text-[#C6A767]"> Dining Experience?</span>
            </h2>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Join us for an authentic journey through the rich flavors and traditions of Malaysian cuisine.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8 py-4 transition-all duration-300 hover:shadow-xl"
                onClick={(e) => {
                  e.preventDefault();
                  console.log('Make Reservation clicked, onNavigate:', typeof onNavigate);
                  if (onNavigate) {
                    onNavigate('reservations');
                  } else {
                    console.error('onNavigate function not available');
                    // Fallback navigation
                    window.location.hash = '#reservations';
                  }
                }}
              >
                Make Reservation
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-[#033A58] text-[#033A58] hover:bg-[#033A58] hover:text-white px-8 py-4 transition-all duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  console.log('Contact Us clicked, onNavigate:', typeof onNavigate);
                  if (onNavigate) {
                    onNavigate('contact');
                  } else {
                    console.error('onNavigate function not available');
                    // Fallback navigation
                    window.location.hash = '#contact';
                  }
                }}
              >
                Contact Us
              </Button>
            </div>

            <div className="mt-12 grid sm:grid-cols-3 gap-8 text-center">
              <div>
                <Clock className="w-8 h-8 text-[#C6A767] mx-auto mb-2" />
                <p className="font-semibold">Opening Hours</p>
                <p className="text-gray-300">Daily 11:30 AM - 10:30 PM</p>
              </div>
              <div>
                <MapPin className="w-8 h-8 text-[#C6A767] mx-auto mb-2" />
                <p className="font-semibold">Location</p>
                <p className="text-gray-300">Somerset, Singapore</p>
              </div>
              <div>
                <Users className="w-8 h-8 text-[#C6A767] mx-auto mb-2" />
                <p className="font-semibold">Reservations</p>
                <p className="text-gray-300">+65 9272 0034</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}