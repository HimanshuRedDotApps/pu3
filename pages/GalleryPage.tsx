import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PageBreadcrumbs } from '../components/PageBreadcrumbs';
import { X, ChevronLeft, ChevronRight, Camera, Users, ChefHat, Award, Utensils, Music, Calendar, Heart } from 'lucide-react';

interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

interface GalleryCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  coverImage: string;
  images: GalleryImage[];
}

interface GalleryPageProps {
  onNavigate?: (page: string) => void;
}

export default function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories: GalleryCategory[] = [
    {
      id: 'restaurant-interior',
      name: 'Restaurant Interior',
      description: 'Step inside our beautifully designed dining spaces',
      icon: Utensils,
      coverImage: 'https://images.unsplash.com/photo-1667388968964-4aa652df0a9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBkaW5pbmd8ZW58MXx8fHwxNzU3NTg2NjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1667388968964-4aa652df0a9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Main dining hall with traditional decor' },
        { id: '2', url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Intimate seating area with warm lighting' },
        { id: '3', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Elegant dining setup for special occasions' },
        { id: '4', url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Traditional Malaysian interior elements' },
        { id: '5', url: 'https://images.unsplash.com/photo-1552566692-66ad76b4e3ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Comfortable seating with cultural artwork' },
        { id: '6', url: 'https://images.unsplash.com/photo-1551076805-e1869033e561?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Modern touches with traditional charm' },
        { id: '7', url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Outdoor dining terrace with garden view' },
        { id: '8', url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Reception area with welcoming ambiance' },
        { id: '9', url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Bar area with signature cocktail station' }
      ]
    },
    {
      id: 'food-photography',
      name: 'Food Photography',
      description: 'Discover our signature dishes and culinary creations',
      icon: Camera,
      coverImage: 'https://images.unsplash.com/photo-1646340925478-844ca7a38e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHklMjBhc2lhbnxlbnwxfHx8fDE3NTc2NzUwODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1646340925478-844ca7a38e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Signature Nasi Lemak with traditional accompaniments' },
        { id: '2', url: 'https://images.unsplash.com/photo-1565791955315-def31c729d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Premium Beef Rendang slow-cooked to perfection' },
        { id: '3', url: 'https://images.unsplash.com/photo-1663861622943-d21bb13f414f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Authentic Malaysian curry selection' },
        { id: '4', url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Fresh seafood dishes with aromatic spices' },
        { id: '5', url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Traditional satay with peanut sauce' },
        { id: '6', url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Colorful vegetarian options and sides' },
        { id: '7', url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Artisanal desserts and sweet treats' },
        { id: '8', url: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Fresh fruit selection and healthy options' },
        { id: '9', url: 'https://images.unsplash.com/photo-1577303935007-0d306ee134d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Signature beverages and traditional drinks' }
      ]
    },
    {
      id: 'kitchen-chefs',
      name: 'Kitchen & Chefs',
      description: 'Meet our talented culinary team in action',
      icon: ChefHat,
      coverImage: 'https://images.unsplash.com/photo-1697659602792-31dcb2a5a4ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZyUyMGtpdGNoZW58ZW58MXx8fHwxNzU3NjA2ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1697659602792-31dcb2a5a4ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Head chef preparing signature dishes' },
        { id: '2', url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Kitchen team working in harmony' },
        { id: '3', url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Traditional cooking techniques in action' },
        { id: '4', url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Fresh ingredients preparation process' },
        { id: '5', url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Master chef demonstrating technique' },
        { id: '6', url: 'https://images.unsplash.com/photo-1547573854-74d2a71d0826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'State-of-the-art kitchen facilities' },
        { id: '7', url: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Spice selection and flavor preparation' },
        { id: '8', url: 'https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Pastry chef creating dessert masterpieces' },
        { id: '9', url: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Final plating and presentation artistry' }
      ]
    },
    {
      id: 'events-celebrations',
      name: 'Events & Celebrations',
      description: 'Special moments and memorable gatherings',
      icon: Calendar,
      coverImage: 'https://images.unsplash.com/photo-1667689494772-cf6865dca8d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudHMlMjBjZWxlYnJhdGlvbnMlMjByZXN0YXVyYW50fGVufDF8fHx8MTc1NzY3NTExM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1667689494772-cf6865dca8d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Wedding celebration dinner setup' },
        { id: '2', url: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Corporate event networking dinner' },
        { id: '3', url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Birthday party celebration moments' },
        { id: '4', url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Anniversary dinner romantic setting' },
        { id: '5', url: 'https://images.unsplash.com/photo-1515169067868-5387ec356754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Festival celebration with traditional music' },
        { id: '6', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7bf7637?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Family reunion gathering moments' },
        { id: '7', url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Cultural festival celebration' },
        { id: '8', url: 'https://images.unsplash.com/photo-1529258283598-8d6fe60b27f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Holiday season special events' },
        { id: '9', url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Community gathering celebrations' }
      ]
    },
    {
      id: 'cultural-performances',
      name: 'Cultural Performances',
      description: 'Traditional Malaysian music and dance shows',
      icon: Music,
      coverImage: 'https://images.unsplash.com/photo-1751502859021-1c04af6b6ea2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMHBlcmZvcm1hbmNlJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU3Njc1MDk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1751502859021-1c04af6b6ea2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Traditional Malay dance performance' },
        { id: '2', url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Live traditional music ensemble' },
        { id: '3', url: 'https://images.unsplash.com/photo-1571266028243-d220dee7dce2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Cultural storytelling through dance' },
        { id: '4', url: 'https://images.unsplash.com/photo-1518376220-a3adc3835a46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Traditional instrument performances' },
        { id: '5', url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Colorful traditional costumes' },
        { id: '6', url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Musicians playing gamelan instruments' },
        { id: '7', url: 'https://images.unsplash.com/photo-1542359197-aaa6a9e3e6b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Shadow puppet show entertainment' },
        { id: '8', url: 'https://images.unsplash.com/photo-1506377711776-dbdc2f3c20d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Festival celebration performances' },
        { id: '9', url: 'https://images.unsplash.com/photo-1549451371-64aa98a6f632?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Interactive cultural workshops' }
      ]
    },
    {
      id: 'private-dining',
      name: 'Private Dining',
      description: 'Exclusive dining experiences for special occasions',
      icon: Users,
      coverImage: 'https://images.unsplash.com/photo-1673081752959-addbc864f678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcml2YXRlJTIwZGluaW5nJTIwZXZlbnRzfGVufDF8fHx8MTc1NzY3NTEwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1673081752959-addbc864f678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Elegant private dining room setup' },
        { id: '2', url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'VIP dining area with premium service' },
        { id: '3', url: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Intimate setting for business meetings' },
        { id: '4', url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Romantic dinner for two setup' },
        { id: '5', url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Family celebration private space' },
        { id: '6', url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Corporate dinner private room' },
        { id: '7', url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Chef\'s table exclusive experience' },
        { id: '8', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Wine tasting private sessions' },
        { id: '9', url: 'https://images.unsplash.com/photo-1552566692-66ad76b4e3ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Group celebration private dining' }
      ]
    },
    {
      id: 'catering-services',
      name: 'Catering Services',
      description: 'Professional catering for events and occasions',
      icon: Utensils,
      coverImage: 'https://images.unsplash.com/photo-1583331030773-1ac64d1d00db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRlcmluZyUyMHNlcnZpY2UlMjBidWZmZXR8ZW58MXx8fHwxNzU3Njc1MDk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1583331030773-1ac64d1d00db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRlcmluZyUyMHNlcnZpY2UlMjBidWZmZXR8ZW58MXx8fHwxNzU3Njc1MDk2fDA&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Buffet setup for corporate events' },
        { id: '2', url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Wedding catering service display' },
        { id: '3', url: 'https://images.unsplash.com/photo-1555244162-803834f70033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Party catering with diverse menu' },
        { id: '4', url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'On-site cooking demonstrations' },
        { id: '5', url: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Delivery catering service setup' },
        { id: '6', url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Event plating and presentation' },
        { id: '7', url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Professional catering team service' },
        { id: '8', url: 'https://images.unsplash.com/photo-1564759298141-2ba040dee21c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Outdoor event catering setup' },
        { id: '9', url: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Custom menu catering options' }
      ]
    },
    {
      id: 'awards-recognition',
      name: 'Awards & Recognition',
      description: 'Our achievements and industry recognition',
      icon: Award,
      coverImage: 'https://images.unsplash.com/photo-1615565496802-649d91b0b30d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwYXdhcmRzJTIwcmVjb2duaXRpb258ZW58MXx8fHwxNzU3Njc1MTA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1615565496802-649d91b0b30d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Best Malay Restaurant Award 2023' },
        { id: '2', url: 'https://images.unsplash.com/photo-1618826461052-e6be6b643b2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Excellence in Culinary Arts Certificate' },
        { id: '3', url: 'https://images.unsplash.com/photo-1569705460033-cfaa4bf9f822?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Customer Service Excellence Award' },
        { id: '4', url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Heritage Restaurant Recognition' },
        { id: '5', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7bf7637?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Tourism Board Recommended Dining' },
        { id: '6', url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Food Safety Excellence Certification' },
        { id: '7', url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Community Choice Award Winner' },
        { id: '8', url: 'https://images.unsplash.com/photo-1551024695-1ee91a106c45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Environmental Sustainability Recognition' },
        { id: '9', url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Cultural Preservation Award' }
      ]
    },
    {
      id: 'customer-moments',
      name: 'Customer Moments',
      description: 'Happy memories and dining experiences shared',
      icon: Heart,
      coverImage: 'https://images.unsplash.com/photo-1616538994032-f7619b8bebb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwY3VzdG9tZXJzJTIwZGluaW5nfGVufDF8fHx8MTc1NzY3NTExMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1616538994032-f7619b8bebb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Families enjoying dinner together' },
        { id: '2', url: 'https://images.unsplash.com/photo-1529258283598-8d6fe60b27f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Friends celebrating special moments' },
        { id: '3', url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Couples enjoying romantic dinners' },
        { id: '4', url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Business lunch meetings success' },
        { id: '5', url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Multi-generational family gatherings' },
        { id: '6', url: 'https://images.unsplash.com/photo-1545128485-c400e7702796?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'International visitors experiencing culture' },
        { id: '7', url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Children enjoying traditional dishes' },
        { id: '8', url: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Food enthusiasts exploring flavors' },
        { id: '9', url: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080', caption: 'Special occasion celebrations' }
      ]
    }
  ];

  const openSlideshow = (category: GalleryCategory) => {
    setSelectedCategory(category);
    setCurrentImageIndex(0);
  };

  const closeSlideshow = () => {
    setSelectedCategory(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedCategory) {
      setCurrentImageIndex((prev) => 
        prev === selectedCategory.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedCategory) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedCategory.images.length - 1 : prev - 1
      );
    }
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="min-h-screen bg-[#fefdf9] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Breadcrumbs */}
        <PageBreadcrumbs 
          items={[
            { label: 'Home', href: '/' },
            { label: 'Our Portfolio', href: '/portfolio' },
            { label: 'Gallery' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Gallery Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="cursor-pointer"
              onClick={() => openSlideshow(category)}
            >
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="relative aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={category.coverImage}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Category Icon */}
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-[#C6A767] rounded-full flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Image Count Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-black/70 text-white border-0">
                      {category.images.length} photos
                    </Badge>
                  </div>

                  {/* Hover Content */}
                  <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
                    <p className="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Slideshow Modal */}
        <AnimatePresence>
          {selectedCategory && (
            <motion.div
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Close Button */}
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4 text-white hover:bg-white/20 z-10"
                onClick={closeSlideshow}
              >
                <X className="w-6 h-6" />
              </Button>

              {/* Category Title */}
              <div className="absolute top-4 left-4 text-white z-10">
                <h2 className="text-2xl font-bold">{selectedCategory.name}</h2>
                <p className="text-gray-300">
                  {currentImageIndex + 1} of {selectedCategory.images.length}
                </p>
              </div>

              {/* Main Image */}
              <div className="relative w-full h-full flex items-center justify-center px-16">
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="relative max-w-4xl max-h-[80vh] w-full"
                >
                  <ImageWithFallback
                    src={selectedCategory.images[currentImageIndex].url}
                    alt={selectedCategory.images[currentImageIndex].caption}
                    className="w-full h-full object-contain"
                  />
                </motion.div>

                {/* Navigation Buttons */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute left-4 text-white hover:bg-white/20 w-12 h-12 rounded-full"
                  onClick={prevImage}
                >
                  <ChevronLeft className="w-6 h-6" />
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-4 text-white hover:bg-white/20 w-12 h-12 rounded-full"
                  onClick={nextImage}
                >
                  <ChevronRight className="w-6 h-6" />
                </Button>
              </div>

              {/* Thumbnail Strip */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 max-w-full overflow-x-auto px-4">
                {selectedCategory.images.map((image, index) => (
                  <button
                    key={image.id}
                    className={`relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-200 ${
                      currentImageIndex === index 
                        ? 'border-[#C6A767] opacity-100' 
                        : 'border-white/30 opacity-60 hover:opacity-80'
                    }`}
                    onClick={() => goToImage(index)}
                  >
                    <ImageWithFallback
                      src={image.url}
                      alt={image.caption}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}