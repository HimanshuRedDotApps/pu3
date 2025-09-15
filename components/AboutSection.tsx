import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, Award, Users, Clock } from 'lucide-react';

export default function AboutSection() {
  const features = [
    {
      icon: Heart,
      title: "Family Recipes",
      description: "Traditional recipes passed down through four generations of passionate cooks."
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized for authentic Malay cuisine and exceptional dining experience."
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "Proudly serving the Singapore community for over 25 years with love and dedication."
    },
    {
      icon: Clock,
      title: "Fresh Daily",
      description: "All spices ground fresh daily and ingredients sourced from local markets."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-[#fefdf9] to-[#f4f1eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-[#daa520]/10 text-[#8b4513] border-[#daa520]/20">
            Our Story
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2d1810] mb-6">
            A Heritage of
            <span className="text-[#b8860b]"> Authentic Flavors</span>
          </h2>
          <p className="text-lg text-[#6b5b52] max-w-3xl mx-auto leading-relaxed">
            Founded in 1998, Pu3 Restaurant has been Singapore's beloved destination for authentic Malay cuisine. 
            Our journey began with a simple mission: to preserve and share the rich culinary traditions of our ancestors.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-[#2d1810] mb-4">
                Where Tradition Meets Excellence
              </h3>
              <p className="text-[#6b5b52] mb-6 leading-relaxed">
                Every dish at Pu3 tells a story. From our signature Nasi Lemak with its perfectly aromatic coconut rice 
                to our slow-cooked Rendang that simmers for hours to achieve that perfect depth of flavor, we honor 
                the authentic cooking methods that have been refined over centuries.
              </p>
              <p className="text-[#6b5b52] leading-relaxed">
                Our chefs, led by Masterchef Siti Aminah, bring over 30 years of experience in traditional Malay cooking. 
                We source our spices directly from trusted suppliers and grind them fresh daily to ensure every bite 
                delivers the authentic taste our grandmothers would recognize.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="p-6 border-[#8b4513]/10 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#daa520] to-[#b8860b] rounded-lg flex items-center justify-center">
                        <feature.icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#2d1810] mb-2">{feature.title}</h4>
                      <p className="text-sm text-[#6b5b52] leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1565791955315-def31c729d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5kYW5nJTIwY3VycnklMjBtYWxheXNpYW4lMjBjdWlzaW5lfGVufDF8fHx8MTc1Njk5Mzg4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Traditional Rendang Preparation"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Stats Card */}
            <Card className="absolute -bottom-8 -left-8 p-6 bg-white border-[#8b4513]/10 shadow-2xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#b8860b] mb-1">25+</div>
                <div className="text-sm text-[#6b5b52]">Years of Excellence</div>
              </div>
            </Card>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#daa520]/20 to-[#b8860b]/20 rounded-full blur-xl"></div>
            <div className="absolute top-1/2 -left-6 w-16 h-16 bg-gradient-to-br from-[#228b22]/20 to-[#8b4513]/20 rounded-full blur-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
}