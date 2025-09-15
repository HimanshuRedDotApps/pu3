import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Clock, Users, CalendarDays, ChefHat, Percent, Gift, Heart, Star } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PageBreadcrumbs } from '../components/PageBreadcrumbs';
import { toast } from 'sonner@2.0.3';

// Import restaurant promotional images
import mojitoMocktailsImage from 'figma:asset/bfa70e965319af482bd82aaabb535d55816f1d34.png';
import after3pmSpecialImage from 'figma:asset/cd1e82a06015bfb5cb58dcdbd6407afde9b55a9c.png';
import rotiKiraiSetImage from 'figma:asset/67cdf392d57f75eec65fb88c80a6de9350737b28.png';

interface SpecialOffersPageProps {
  onNavigate?: (page: string) => void;
}

export default function SpecialOffersPage({ onNavigate }: SpecialOffersPageProps) {
  const handleOfferAction = (offerTitle: string, action: string) => {
    switch (action) {
      case 'reserve':
        toast.success(`🎉 ${offerTitle} - Reservation Ready!`, {
          description: "Let's make a reservation to enjoy this special offer!"
        });
        if (onNavigate) {
          setTimeout(() => onNavigate('reservations'), 1500);
        }
        break;
      case 'order':
        toast.success(`🍽️ ${offerTitle} - Ready to Order!`, {
          description: "Add these delicious items to your cart now!"
        });
        if (onNavigate) {
          setTimeout(() => onNavigate('order-now'), 1500);
        }
        break;
      case 'join':
        toast.success(`👑 ${offerTitle} - Join Our Community!`, {
          description: "Sign up to unlock this exclusive offer!"
        });
        if (onNavigate) {
          setTimeout(() => onNavigate('login-signup'), 1500);
        }
        break;
      default:
        toast.info(`Coming Soon!`, {
          description: `${offerTitle} details will be available soon. Stay tuned!`
        });
    }
  };

  const specialOffers = [
    {
      id: 'mojito-mocktails',
      title: 'Mojito Mocktails Special',
      description: 'Refresh yourself with our signature Lychee Mojito and Rose Spritz. Two colorful mocktails perfect for any time of day.',
      discount: 'ONLY S$5.90',
      originalPrice: 'S$6.44',
      offerPrice: 'S$5.90',
      validUntil: 'Daily 3-6PM',
      terms: 'Available for dine-in only',
      image: mojitoMocktailsImage,
      type: 'Beverage Deal',
      color: 'bg-green-600',
      textColor: 'text-green-600',
      icon: Clock,
      action: 'order',
      features: [
        'Lychee Mojito with fresh mint',
        'Rose Spritz with lime garnish',
        'Refreshing and Instagram-worthy',
        'Perfect for hot Singapore weather',
        'Available for dine-in only'
      ]
    },
    {
      id: 'after3pm-special',
      title: 'After 3PM Special',
      description: 'Enjoy our complete set meal after 3PM on weekdays. Features traditional curry with yellow noodles and teh tarik.',
      discount: 'ONLY S$10.80',
      originalPrice: 'S$14.50',
      offerPrice: 'S$10.80',
      validUntil: 'Weekdays After 3PM',
      terms: 'Weekdays and walk-in only',
      image: after3pmSpecialImage,
      type: 'Afternoon Deal',
      color: 'bg-[#D6AD60]',
      textColor: 'text-[#D6AD60]',
      icon: Clock,
      action: 'order',
      features: [
        'Traditional curry with chicken',
        'Yellow mee noodles freshly made',
        'Fresh cucumber and egg garnish',
        'Teh tarik included',
        'Perfect afternoon comfort meal'
      ]
    },
    {
      id: 'roti-kirai-set',
      title: 'Roti Kirai Set Plus Teh Tarik',
      description: 'Experience authentic Malay dining with our signature Roti Kirai set, perfectly paired with traditional teh tarik.',
      discount: 'ONLY S$10.80',
      originalPrice: 'S$11.77',
      offerPrice: 'S$10.80',
      validUntil: 'Daily Special',
      terms: 'Halal certified, advance booking recommended',
      image: rotiKiraiSetImage,
      type: 'Signature Set',
      color: 'bg-[#C6A767]',
      textColor: 'text-[#C6A767]',
      icon: ChefHat,
      action: 'order',
      features: [
        'Authentic Roti Kirai with curry',
        'Fresh vegetables and garnishes',
        'Traditional teh tarik drink',
        '100% Halal certified',
        'Authentic Malay flavors'
      ]
    },
    {
      id: 'family-feast-friday',
      title: 'Family Feast Friday',
      description: 'Bring the whole family for our special Friday feast. Perfect for quality time with authentic Malay flavors.',
      discount: '25% OFF',
      originalPrice: 'S$120.00',
      offerPrice: 'S$90.00',
      validUntil: 'Every Friday',
      terms: 'For families of 4 or more',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600',
      type: 'Weekly Special',
      color: 'bg-[#033A58]',
      textColor: 'text-[#033A58]',
      icon: Users,
      action: 'reserve',
      features: [
        'Signature Nasi Lemak for the family',
        'Beef Rendang (serves 4)',
        'Vegetable curry and sambal',
        'Traditional desserts included',
        'Complimentary welcome drinks'
      ]
    },
    {
      id: 'birthday-celebration',
      title: 'Birthday Celebration Special',
      description: 'Make your special day memorable with our complimentary birthday treats and surprise desserts.',
      discount: 'FREE Dessert',
      originalPrice: 'S$25.00',
      offerPrice: 'FREE',
      validUntil: 'Year Round',
      terms: 'Minimum 4 people, advance booking required',
      image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600',
      type: 'Special Occasion',
      color: 'bg-[#C6A767]',
      textColor: 'text-[#C6A767]',
      icon: Gift,
      action: 'reserve',
      features: [
        'Complimentary birthday dessert platter',
        'Personalized celebration setup',
        'Birthday song and surprise',
        'Special photo opportunity',
        'Priority seating arrangement'
      ]
    },
    {
      id: 'student-discount',
      title: 'Student Discount',
      description: 'Special pricing for students with valid student ID. Perfect for budget-friendly authentic dining.',
      discount: '10% OFF',
      originalPrice: 'Regular Price',
      offerPrice: '10% Discount',
      validUntil: 'Year Round',
      terms: 'Valid student ID required',
      image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600',
      type: 'Student Deal',
      color: 'bg-[#D6AD60]',
      textColor: 'text-[#D6AD60]',
      icon: Star,
      action: 'order',
      features: [
        'Valid on all menu items',
        'No minimum order required',
        'Applies to dine-in and takeaway',
        'Available every day',
        'Student-friendly portions'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#fefdf9] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Breadcrumbs */}
        <PageBreadcrumbs 
          items={[
            { label: 'Home', href: '/' },
            { label: 'Offers & Promotions', href: '/promotions' },
            { label: 'Special Offers' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Special Offers Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-8"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialOffers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="h-full"
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 group overflow-hidden flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                    
                    {/* Discount Badge */}
                    <div className="absolute top-3 right-3">
                      <Badge className={`${offer.color} text-white px-2.5 py-1 text-xs font-bold`}>
                        {offer.discount}
                      </Badge>
                    </div>

                    {/* Type Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge variant="secondary" className="bg-white/90 text-gray-800 px-2 py-0.5 text-xs">
                        {offer.type}
                      </Badge>
                    </div>

                    {/* Icon */}
                    <div className="absolute bottom-3 left-3">
                      <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                        <offer.icon className={`w-4 h-4 ${offer.textColor}`} />
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <div className="flex-1">
                      <h3 className={`text-lg font-bold ${offer.textColor} mb-2 line-clamp-2`}>{offer.title}</h3>
                      <p className="text-[#6b5b52] mb-3 text-sm leading-relaxed line-clamp-2">{offer.description}</p>
                      
                      {/* Pricing Info */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-base font-bold text-[#033A58]">{offer.offerPrice}</span>
                          {offer.originalPrice !== 'Regular Price' && offer.originalPrice !== 'Standard Points' && (
                            <span className="text-xs text-gray-500 line-through">{offer.originalPrice}</span>
                          )}
                        </div>
                        <Percent className={`w-4 h-4 ${offer.textColor}`} />
                      </div>

                      {/* Offer Details */}
                      <div className="space-y-1 mb-3">
                        <div className="flex items-start text-xs text-[#6b5b52]">
                          <Clock className="w-3 h-3 mr-2 mt-0.5 text-[#C6A767] flex-shrink-0" />
                          <span><strong>Valid:</strong> {offer.validUntil}</span>
                        </div>
                        <div className="text-xs text-[#6b5b52] pl-5">
                          <strong>Terms:</strong> {offer.terms}
                        </div>
                      </div>

                      {/* Features List */}
                      <div className="space-y-1 mb-4">
                        {offer.features.slice(0, 3).map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start text-xs text-[#6b5b52]">
                            <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full mr-2 mt-1.5 flex-shrink-0" />
                            <span className="leading-tight">{feature}</span>
                          </div>
                        ))}
                        {offer.features.length > 3 && (
                          <div className="text-xs text-[#C6A767] font-medium pl-3.5">
                            +{offer.features.length - 3} more benefits
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Button at bottom */}
                    <Button
                      onClick={() => handleOfferAction(offer.title, offer.action)}
                      className={`w-full ${offer.color} hover:opacity-90 text-white transition-all duration-200 text-sm py-2`}
                    >
                      {offer.action === 'reserve' && 'Make Reservation'}
                      {offer.action === 'order' && 'Order Now'}
                      {offer.action === 'join' && 'Join & Unlock'}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}