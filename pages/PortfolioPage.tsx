import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import PageHeader from '../components/PageHeader';
import portfolioHeaderImage from 'figma:asset/d20df39b79f58c8bd1c663e3ca95dab99fe4177c.png';

import { PageName } from '../components/Router';
import { Camera, Users } from 'lucide-react';

interface PortfolioPageProps {
  onNavigate: (page: PageName) => void;
}

export default function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const portfolioSections = [
    {
      id: 'gallery',
      title: 'Gallery',
      subtitle: 'Visual Journey Through Our Culinary Excellence',
      icon: Camera,
      image: 'https://images.unsplash.com/photo-1687068281755-45ad7855e2e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600',
      page: 'gallery' as PageName,
    },
    {
      id: 'clientele',
      title: 'Clientele',
      subtitle: 'Testimonials from Our Valued Guests',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600',
      page: 'clientele' as PageName,
    }
  ];

  return (
    <div className="min-h-screen bg-[#fefdf9]">
      {/* Page Header */}
      <PageHeader 
        title="Our Portfolio"
        backgroundImage={portfolioHeaderImage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Portfolio Options */}
        <div className="grid md:grid-cols-2 gap-6 mb-16 max-w-4xl mx-auto">
          {portfolioSections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
              onClick={() => onNavigate(section.page)}
            >
              <Card className="h-64 overflow-hidden hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02] border-[#8b4513]/10 p-0">
                <div className="relative h-full overflow-hidden">
                  <ImageWithFallback
                    src={section.image}
                    alt={section.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                  
                  {/* Icon */}
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 bg-[#C6A767] rounded-full flex items-center justify-center shadow-lg">
                      <section.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{section.title}</h3>
                    <p className="text-sm text-gray-200">{section.subtitle}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>


      </div>
    </div>
  );
}