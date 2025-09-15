import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Leaf, BookOpen, Heart, Award, ArrowRight, Star, Users, Calendar, Trophy, Utensils } from 'lucide-react';

interface AboutPageProps {
  onNavigate?: (page: 'home' | 'about' | 'menu' | 'delivery' | 'order-now' | 'catering' | 'reservations' | 'venue-booking' | 'events' | 'portfolio' | 'promotions' | 'contact') => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const values = [
    {
      icon: Leaf,
      title: "Authentic Ingredients",
      description: "Fresh, locally sourced ingredients and spices imported directly from Malaysia to ensure authentic flavors in every dish."
    },
    {
      icon: BookOpen,
      title: "Traditional Recipes",
      description: "Four generations of family recipes, carefully preserved and passed down to maintain the true essence of Malay cuisine."
    },
    {
      icon: Heart,
      title: "Warm Hospitality",
      description: "Experience the genuine warmth of Malay hospitality, where every guest is treated like family in our welcoming environment."
    },
    {
      icon: Award,
      title: "Culinary Awards",
      description: "Recognized for excellence with multiple awards, including Singapore's Best Malay Restaurant and Heritage Food Excellence."
    }
  ];

  const timeline = [
    {
      year: "1950s - 1980s",
      title: "The Foundation Years",
      description: "Our culinary journey began with traditional recipes passed down through generations. During these formative decades, we established our commitment to authentic flavors and quality ingredients.",
      icon: Users
    },
    {
      year: "1995",
      title: "Modern Evolution",
      description: "A pivotal year that marked our expansion and modernization. We embraced innovative culinary techniques while preserving our traditional roots, setting the foundation for sustainable growth.",
      icon: Utensils
    },
    {
      year: "2012",
      title: "Digital Transformation",
      description: "We entered the digital age, bringing our exceptional dining experience to a wider audience through innovative technology and enhanced customer service while maintaining our culinary excellence.",
      icon: Star
    }
  ];

  return (
    <div className="pt-24">
      {/* Story Split Layout */}
      <section className="py-24 bg-[#fefdf9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-8">
                <div>
                  <span className="text-[#C6A767] font-medium tracking-wide uppercase text-sm">Our Heritage Story</span>
                  <h2 className="text-5xl font-bold text-[#1B3A35] mt-4 mb-8">
                    From Grandmother's Kitchen to Singapore's Heart
                  </h2>
                </div>
                
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p>
                    In 1998, our journey began with Nenek Siti's weathered recipe book and an unwavering 
                    commitment to preserving the authentic flavors of our homeland. What started as a humble 
                    stall in Geylang Serai has blossomed into Singapore's most celebrated Malay restaurant.
                  </p>
                  
                  <p>
                    Every morning, our master chefs arrive before dawn to stone-grind fresh spices and prepare 
                    our signature rempah using techniques passed down through four generations. This dedication 
                    to authenticity has earned us recognition not just as a restaurant, but as custodians of 
                    culinary heritage.
                  </p>
                  
                  <p>
                    Today, from our prestigious Marina Bay location, we continue to serve dishes that tell the 
                    story of Singapore's Malay community—each plate a testament to tradition, passion, and 
                    the unbreakable bonds of family legacy.
                  </p>
                </div>

                <div className="pt-8">
                  <div className="flex items-center space-x-8">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#C6A767]">25+</div>
                      <div className="text-sm text-gray-600 uppercase tracking-wide">Years Legacy</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#C6A767]">4</div>
                      <div className="text-sm text-gray-600 uppercase tracking-wide">Generations</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#C6A767]">50K+</div>
                      <div className="text-sm text-gray-600 uppercase tracking-wide">Happy Guests</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1748612224332-224014c0e105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwd2FybSUyMGxpZ2h0aW5nfGVufDF8fHx8MTc1NzQwMjgxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Elegant Restaurant Interior"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Floating accent card */}
              <motion.div
                className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#C6A767] rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-[#1B3A35]">4.9/5 Rating</div>
                    <div className="text-sm text-gray-600">Singapore's #1 Malay Restaurant</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-[#C6A767] font-medium tracking-wide uppercase text-sm">Our Core Values</span>
            <h2 className="text-5xl font-bold text-[#1B3A35] mt-4">
              What Makes Us Different
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <Card className="p-8 text-center border-0 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 h-full bg-gradient-to-b from-white to-gray-50">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#C6A767] to-[#D6AD60] rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1B3A35] mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Timeline */}
      <section className="py-32 bg-[#fefdf9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-[#C6A767] font-medium tracking-wide uppercase text-sm">Our Heritage Timeline</span>
            <h2 className="text-5xl font-bold text-[#1B3A35] mt-4">
              25 Years of Culinary Excellence
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#C6A767]/30 md:transform md:-translate-x-0.25"></div>

            <div className="space-y-16">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Timeline node */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-[#C6A767] rounded-full md:transform md:-translate-x-2 border-4 border-white shadow-lg z-10"></div>
                  
                  {/* Content card */}
                  <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${index % 2 === 0 ? '' : 'md:mr-0'}`}>
                    <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#C6A767] to-[#D6AD60] rounded-xl flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-2xl font-bold text-[#C6A767] mb-2">{item.year}</div>
                          <h3 className="text-xl font-bold text-[#1B3A35] mb-3">{item.title}</h3>
                          <p className="text-gray-600 leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#1B3A35] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1695088219482-f7f7b57f7c27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0cmFkaXRpb25hbCUyMHNwaWNlcyUyMGluZ3JlZGllbnRzJTIwYXV0aGVudGljJTIwY29va2luZ3xlbnwxfHx8fDE3NTc0ODMwMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')] bg-cover bg-center opacity-10"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-8">
              Experience Our Heritage 
              <span className="text-[#C6A767] block">On Your Plate</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto">
              Join us for an authentic journey through 25 years of culinary excellence. 
              Taste the traditions that have made us Singapore's most beloved Malay restaurant.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg" 
                className="bg-[#C6A767] hover:bg-[#D6AD60] text-white px-8 py-4 transition-all duration-300 hover:shadow-xl group"
                onClick={() => onNavigate?.('menu')}
              >
                Discover Our Menu
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white px-8 py-4 transition-all duration-300"
                onClick={() => onNavigate?.('reservations')}
              >
                Book a Table
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}