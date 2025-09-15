import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ArrowRight, Gift, Percent, Crown } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import PageHeader from '../components/PageHeader';
import { toast } from 'sonner@2.0.3';
import offersHeaderImage from 'figma:asset/cd1e82a06015bfb5cb58dcdbd6407afde9b55a9c.png';

interface PromotionsPageProps {
  onNavigate?: (page: string) => void;
}

export default function PromotionsPage({ onNavigate }: PromotionsPageProps) {
  const handleCategoryAction = (categoryId: string, categoryTitle: string) => {
    switch (categoryId) {
      case 'membership-benefits':
        // Navigate to login/signup for membership
        toast.success(`🎉 Ready to unlock ${categoryTitle}?`, {
          description: "Sign up today to start earning exclusive rewards and benefits!"
        });
        if (onNavigate) {
          setTimeout(() => onNavigate('login-signup'), 1500);
        }
        break;
      case 'special-offers':
        // Navigate to special offers page
        toast.success(`🎁 ${categoryTitle} Available!`, {
          description: "Check out our amazing special deals and limited-time offers!"
        });
        if (onNavigate) {
          setTimeout(() => onNavigate('special-offers'), 1500);
        }
        break;
      case 'daily-promotions':
        // Navigate to order now for daily deals
        toast.success(`⏰ ${categoryTitle} Active Now!`, {
          description: "Order now to take advantage of today's amazing deals!"
        });
        if (onNavigate) {
          setTimeout(() => onNavigate('order-now'), 1500);
        }
        break;
      default:
        toast.info(`Coming Soon!`, {
          description: `${categoryTitle} details will be available soon. Stay tuned!`
        });
    }
  };

  const promotionCategories = [
    {
      id: 'membership-benefits',
      title: 'Membership Benefits',
      description: 'Exclusive rewards and perks for our loyal members with tiered benefits',
      icon: Crown,
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600',
      color: 'bg-[#C6A767]',
      textColor: 'text-[#C6A767]',
      features: [
        'Earn loyalty points on every order',
        'Tiered membership levels',
        'Birthday special treats',
        'Priority reservations'
      ]
    },
    {
      id: 'special-offers',
      title: 'Special Offers',
      description: 'Limited-time deals and seasonal promotions for unforgettable dining experiences',
      icon: Percent,
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600',
      color: 'bg-[#D6AD60]',
      textColor: 'text-[#D6AD60]',
      features: [
        'Weekly family feast specials',
        'Happy hour discounts',
        'Group booking bonuses',
        'Seasonal menu promotions'
      ]
    },
    {
      id: 'daily-promotions',
      title: 'Daily Promotions',
      description: 'Daily deals and time-based promotions to make every visit special',
      icon: Gift,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600',
      color: 'bg-[#033A58]',
      textColor: 'text-[#033A58]',
      features: [
        'Lunch express deals',
        'After 3PM specials',
        'Weekend brunch offers',
        'Student discounts'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#fefdf9]">
      {/* Page Header */}
      <PageHeader 
        title="Offers & Promotions"
        subtitle="Discover amazing deals, exclusive benefits, and special promotions"
        backgroundImage={offersHeaderImage}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Promotion Categories Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {promotionCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 group cursor-pointer">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-t-lg">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                    
                    {/* Category Icon */}
                    <div className="absolute top-4 left-4">
                      <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center`}>
                        <category.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className={`text-xl font-bold ${category.textColor} mb-3`}>{category.title}</h3>
                    <p className="text-[#6b5b52] mb-4 leading-relaxed text-sm">{category.description}</p>
                    
                    {/* Features List */}
                    <div className="space-y-2 mb-6">
                      {category.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-[#6b5b52]">
                          <div className="w-1.5 h-1.5 bg-[#C6A767] rounded-full mr-3 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button
                      onClick={() => handleCategoryAction(category.id, category.title)}
                      className={`w-full ${category.color} hover:opacity-90 text-white transition-all duration-200`}
                    >
                      Explore {category.title}
                      <ArrowRight className="w-4 h-4 ml-2" />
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