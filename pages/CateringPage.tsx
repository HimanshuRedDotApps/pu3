import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import PageHeader from '../components/PageHeader';
import cateringImage from 'figma:asset/0db8b3ec1db8c4d02417bbf7e90b38a6913629a7.png';
import cateringHeaderImage from 'figma:asset/d20df39b79f58c8bd1c663e3ca95dab99fe4177c.png';

interface CateringPageProps {
  onNavigate?: (page: string, options?: { cateringType?: 'full-setup' | 'mini-catering' }) => void;
}

export default function CateringPage({ onNavigate }: CateringPageProps) {
  const cateringOptions = [
    {
      id: 'full-setup',
      title: 'Full Set Up Catering',
      caption: 'Delight your guests with our wide range of delicious dishes complete with set-up. Full set up buffet minimum 50 pax.',
      image: cateringImage
    },
    {
      id: 'mini-catering',
      title: 'Mini Catering',
      caption: 'Cater to events with our convenient and fuss-free Mini Buffet catering or Bento packed meals to fuel any event and functions. Mini Buffet minimum 15 pax. Bento minimum 20 pax.',
      image: cateringImage
    }
  ];

  return (
    <div className="min-h-screen bg-[#fefdf9]">
      {/* Page Header */}
      <PageHeader 
        title="Catering Services"
        backgroundImage={cateringHeaderImage}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Catering Options Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-16 max-w-5xl mx-auto">
            {cateringOptions.map((option, index) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 group">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-t-lg">
                    <ImageWithFallback
                      src={option.image}
                      alt={option.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>
                  
                  <CardContent className="p-5">
                    <h3 className="text-xl font-bold text-[#033A58] mb-2">{option.title}</h3>
                    <p className="text-[#6b5b52] mb-4 leading-relaxed text-sm">{option.caption}</p>
                    
                    <Button
                      onClick={() => onNavigate?.(option.id === 'full-setup' ? 'full-set-catering' : 'mini-catering')}
                      className="w-full bg-[#C6A767] hover:bg-[#D6AD60] text-white"
                    >
                      View Menu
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