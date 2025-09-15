import { motion } from 'motion/react';
import { Card, CardContent } from '../components/ui/card';
import { Calendar, Clock } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import PageHeader from '../components/PageHeader';

export default function EventsPage() {
  const upcomingEvents = [
    {
      title: 'Ramadan Buffet Special',
      date: 'March 15-April 15, 2024',
      time: '6:00 PM - 10:00 PM',
      description: 'Join us for an authentic Ramadan breaking fast experience with traditional Malay dishes and festive atmosphere.',
      image: 'ramadan-feast'
    },
    {
      title: 'Malaysian Food Festival',
      date: 'April 20-22, 2024',
      time: '11:00 AM - 10:00 PM',
      description: 'Celebrate the rich culinary heritage of Malaysia with special dishes and cultural performances.',
      image: 'food-festival'
    },
    {
      title: 'Cooking Workshop: Nasi Lemak',
      date: 'May 5, 2024',
      time: '2:00 PM - 5:00 PM',
      description: 'Learn to prepare authentic Nasi Lemak from our head chef in this hands-on workshop.',
      image: 'cooking-class'
    },
    {
      title: 'Traditional Tea Ceremony',
      date: 'May 12, 2024',
      time: '3:00 PM - 5:00 PM',
      description: 'Experience the art of traditional Malaysian tea ceremony with authentic teas and sweets.',
      image: 'tea-ceremony'
    },
    {
      title: 'Spice Market Tour & Cooking',
      date: 'May 18, 2024',
      time: '9:00 AM - 2:00 PM',
      description: 'Explore local spice markets and learn to create aromatic Malaysian dishes from scratch.',
      image: 'spice-market'
    },
    {
      title: 'Heritage Night Dinner',
      date: 'May 25, 2024',
      time: '7:00 PM - 11:00 PM',
      description: 'An elegant evening celebrating Malay heritage with live music and traditional performances.',
      image: 'heritage-dinner'
    },
    {
      title: 'Family Feast Weekend',
      date: 'June 1-2, 2024',
      time: '12:00 PM - 9:00 PM',
      description: 'Bring the whole family for a weekend of Malaysian delicacies and fun activities for kids.',
      image: 'family-feast'
    },
    {
      title: 'Chef\'s Table Experience',
      date: 'June 8, 2024',
      time: '6:30 PM - 9:30 PM',
      description: 'An intimate dining experience with our head chef showcasing signature Malaysian dishes.',
      image: 'chef-table'
    },
    {
      title: 'Durian Festival',
      date: 'June 15, 2024',
      time: '2:00 PM - 6:00 PM',
      description: 'Celebrate the king of fruits with various durian preparations and traditional desserts.',
      image: 'durian-festival'
    }
  ];

  return (
    <div className="min-h-screen bg-[#fefdf9]">
      {/* Page Header */}
      <PageHeader 
        title="Upcoming Events"
        backgroundImage="https://images.unsplash.com/photo-1736866143401-5c02dac428b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYW4lMjBjdWx0dXJhbCUyMGV2ZW50cyUyMGNlbGVicmF0aW9uJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU4MDA3NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="h-full"
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 group overflow-hidden">
                  {/* Event Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={`https://images.unsplash.com/photo-${
                        index === 0 ? '1576867757315-1e79a43720cd' : 
                        index === 1 ? '1555939594-58d7cb561ad1' : 
                        index === 2 ? '1556909114-f6e7ad7d3136' :
                        index === 3 ? '1581349485608-3e42c6ac0026' :
                        index === 4 ? '1596040033229-a0724c13bc8e' :
                        index === 5 ? '1567306301408-112eb5cebaff' :
                        index === 6 ? '1604908176997-125f25cc6f3d' :
                        index === 7 ? '1544025162-18861cc6b8ef' :
                        '1595257841889-ba35ad7ba462'
                      }?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600`}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                    
                    {/* Event Type Badge */}
                    <div className="absolute top-3 right-3">
                      <div className="bg-[#C6A767] text-white px-3 py-1 rounded-full text-xs font-medium">
                        {index < 3 ? 'Featured' : index < 6 ? 'Workshop' : 'Special'}
                      </div>
                    </div>
                  </div>
                  
                  {/* Event Content */}
                  <CardContent className="p-5">
                    {/* Event Title */}
                    <h3 className="text-lg font-bold text-[#C6A767] mb-3 line-clamp-2 leading-tight">
                      {event.title}
                    </h3>
                    
                    {/* Event Details */}
                    <div className="space-y-2 mb-3">
                      <div className="flex items-start text-sm text-[#6b5b52]">
                        <Calendar className="w-4 h-4 mr-2 mt-0.5 text-[#C6A767] flex-shrink-0" />
                        <span className="leading-tight">{event.date}</span>
                      </div>
                      <div className="flex items-start text-sm text-[#6b5b52]">
                        <Clock className="w-4 h-4 mr-2 mt-0.5 text-[#C6A767] flex-shrink-0" />
                        <span className="leading-tight">{event.time}</span>
                      </div>
                    </div>
                    
                    {/* Event Description */}
                    <p className="text-[#6b5b52] text-sm leading-relaxed line-clamp-3">
                      {event.description}
                    </p>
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