import { useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star, Flame, Leaf } from 'lucide-react';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('signature');

  const categories = [
    { id: 'signature', name: 'Signature Dishes', icon: Star },
    { id: 'main', name: 'Main Courses', icon: Flame },
    { id: 'sides', name: 'Sides & Appetizers', icon: Leaf }
  ];

  const menuItems = {
    signature: [
      {
        name: "Nasi Lemak Royale",
        description: "Our signature coconut rice served with rendang, sambal prawns, crispy anchovies, peanuts, and cucumber",
        price: "S$18.90",
        image: "https://images.unsplash.com/photo-1663861622943-d21bb13f414f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNpJTIwbGVtYWslMjBtYWxheXNpYW4lMjBmb29kfGVufDF8fHx8MTc1Njk5Mzg4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Bestseller", "Halal"],
        spicy: false
      },
      {
        name: "Beef Rendang Premium",
        description: "Slow-cooked beef in rich coconut curry with traditional spices, tender and full of flavor",
        price: "S$22.90",
        image: "https://images.unsplash.com/photo-1565791955315-def31c729d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5kYW5nJTIwY3VycnklMjBtYWxheXNpYW4lMjBjdWlzaW5lfGVufDF8fHx8MTc1Njk5Mzg4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Chef's Choice"],
        spicy: true
      }
    ],
    main: [
      {
        name: "Char Kway Teow",
        description: "Wok-fried flat rice noodles with prawns, Chinese sausage, eggs, and bean sprouts",
        price: "S$12.90",
        image: "https://images.unsplash.com/photo-1730177871173-94898b9a17ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWUlMjBnb3JlbmclMjBmcmllZCUyMG5vb2RsZXN8ZW58MXx8fHwxNzU2OTkzODg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Popular"],
        spicy: false
      },
      {
        name: "Laksa Singapore",
        description: "Rich coconut curry noodle soup with prawns, fish cake, and aromatic spices",
        price: "S$14.90",
        image: "https://images.unsplash.com/photo-1701773169812-750e47f0ab19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWtzYSUyMG5vb2RsZSUyMHNvdXAlMjBhc2lhbnxlbnwxfHx8fDE3NTY5OTM4ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Traditional"],
        spicy: true
      }
    ],
    sides: [
      {
        name: "Satay Skewers",
        description: "Grilled marinated chicken or beef skewers served with peanut sauce and ketupat",
        price: "S$1.80/stick",
        image: "https://images.unsplash.com/photo-1624200203500-d6a3363d1272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXRheSUyMGdyaWxsZWQlMjBtZWF0JTIwc2tld2Vyc3xlbnwxfHx8fDE3NTY5OTM4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Grilled Fresh"],
        spicy: false
      },
      {
        name: "Roti Prata",
        description: "Crispy and fluffy flatbread served with curry dipping sauce",
        price: "S$3.50",
        image: "https://images.unsplash.com/photo-1710173856676-ccdb9b297d35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3RpJTIwcHJhdGElMjBmbGF0YnJlYWQlMjBpbmRpYW58ZW58MXx8fHwxNzU2OTkzODg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        badges: ["Crispy"],
        spicy: false
      }
    ]
  };

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-[#228b22]/10 text-[#228b22] border-[#228b22]/20">
            Our Menu
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2d1810] mb-6">
            Discover
            <span className="text-[#b8860b]"> Authentic Flavors</span>
          </h2>
          <p className="text-lg text-[#6b5b52] max-w-3xl mx-auto leading-relaxed">
            From traditional family recipes to modern interpretations, each dish is crafted with the finest ingredients 
            and authentic spices to bring you the true taste of Malay cuisine.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                activeCategory === category.id 
                ? "bg-[#b8860b] hover:bg-[#daa520] text-white shadow-lg" 
                : "border-[#8b4513]/20 text-[#2d1810] hover:bg-[#f4f1eb]"
              }`}
            >
              <category.icon className="w-4 h-4 mr-2" />
              {category.name}
            </Button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {menuItems[activeCategory].map((item, index) => (
            <Card key={index} className="overflow-hidden border-[#8b4513]/10 hover:shadow-xl transition-all duration-300 group">
              <div className="md:flex">
                <div className="md:w-1/3 relative">
                  <div className="aspect-square md:aspect-auto md:h-full overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {item.spicy && (
                    <div className="absolute top-3 left-3">
                      <Badge variant="destructive" className="bg-red-500 hover:bg-red-600">
                        <Flame className="w-3 h-3 mr-1" />
                        Spicy
                      </Badge>
                    </div>
                  )}
                </div>
                
                <div className="md:w-2/3 p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {item.badges.map((badge, badgeIndex) => (
                      <Badge 
                        key={badgeIndex} 
                        variant="secondary" 
                        className="bg-[#daa520]/10 text-[#8b4513] border-[#daa520]/20 text-xs"
                      >
                        {badge}
                      </Badge>
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#2d1810] mb-2">{item.name}</h3>
                  <p className="text-[#6b5b52] mb-4 leading-relaxed">{item.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#b8860b]">{item.price}</span>
                    <Button 
                      size="sm" 
                      className="bg-[#228b22] hover:bg-[#228b22]/90 text-white"
                    >
                      Add to Order
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Full Menu CTA */}
        <div className="text-center mt-12">
          <p className="text-[#6b5b52] mb-6">Want to see our complete menu with full descriptions and nutritional information?</p>
          <Button 
            size="lg" 
            variant="outline"
            className="border-[#b8860b] text-[#b8860b] hover:bg-[#b8860b] hover:text-white px-8 py-4"
          >
            View Full Menu PDF
          </Button>
        </div>
      </div>
    </section>
  );
}