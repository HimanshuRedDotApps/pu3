import { useState } from 'react';
import { motion } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Plus, Minus, X, Star, Clock, Users } from 'lucide-react';
import { CartItem } from './CartSidebar';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Spicy' | 'Extra Spicy';
  cookingTime?: string;
  servingSize?: string;
  isPopular?: boolean;
  isVegetarian?: boolean;
  isHalal?: boolean;
}

interface Customization {
  spiceLevel: 'Mild' | 'Medium' | 'Spicy' | 'Extra Spicy';
  addOns: string[];
  portionSize: 'Regular' | 'Large' | 'Extra Large';
  specialInstructions: string;
}

interface ItemCustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: MenuItem | null;
  onAddToCart: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
}

const spiceLevels = [
  { value: 'Mild', label: 'Mild', description: 'Perfect for those who prefer gentle flavors' },
  { value: 'Medium', label: 'Medium', description: 'A balanced kick with authentic Malay spices' },
  { value: 'Spicy', label: 'Spicy', description: 'Traditional spice level, bold and flavorful' },
  { value: 'Extra Spicy', label: 'Extra Spicy', description: 'For the brave - intense heat and flavor' }
];

const addOnOptions = [
  { id: 'extra-rice', name: 'Extra Rice', price: 2.50 },
  { id: 'extra-protein', name: 'Extra Protein', price: 5.00 },
  { id: 'extra-vegetables', name: 'Extra Vegetables', price: 3.00 },
  { id: 'extra-sauce', name: 'Extra Sauce', price: 1.50 },
  { id: 'fried-egg', name: 'Fried Egg', price: 2.00 },
  { id: 'keropok', name: 'Keropok (Crackers)', price: 3.50 }
];

const portionSizes = [
  { value: 'Regular', label: 'Regular', price: 0, description: 'Standard portion' },
  { value: 'Large', label: 'Large', price: 3.00, description: '30% more food' },
  { value: 'Extra Large', label: 'Extra Large', price: 6.00, description: '50% more food' }
];

export default function ItemCustomizationModal({ 
  isOpen, 
  onClose, 
  item, 
  onAddToCart 
}: ItemCustomizationModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [customization, setCustomization] = useState<Customization>({
    spiceLevel: 'Medium',
    addOns: [],
    portionSize: 'Regular',
    specialInstructions: ''
  });

  if (!item) return null;

  const handleAddOnChange = (addOnId: string, checked: boolean) => {
    setCustomization(prev => ({
      ...prev,
      addOns: checked 
        ? [...prev.addOns, addOnId]
        : prev.addOns.filter(id => id !== addOnId)
    }));
  };

  const calculateTotalPrice = () => {
    let total = item.price;
    
    // Add portion size cost
    const portionSize = portionSizes.find(p => p.value === customization.portionSize);
    if (portionSize) {
      total += portionSize.price;
    }
    
    // Add add-ons cost
    customization.addOns.forEach(addOnId => {
      const addOn = addOnOptions.find(a => a.id === addOnId);
      if (addOn) {
        total += addOn.price;
      }
    });
    
    return total * quantity;
  };

  const handleAddToCart = () => {
    const addOnDetails = customization.addOns.map(addOnId => {
      const addOn = addOnOptions.find(a => a.id === addOnId);
      return addOn ? { id: addOn.id, name: addOn.name, price: addOn.price } : null;
    }).filter(Boolean);

    const customizations = {
      spiceLevel: customization.spiceLevel,
      addOns: addOnDetails,
      portionSize: customization.portionSize,
      specialInstructions: customization.specialInstructions.trim() || undefined
    };

    onAddToCart({
      id: `${item.id}-${Date.now()}`, // Unique ID for customized item
      name: item.name,
      price: calculateTotalPrice() / quantity, // Price per item with customizations
      image: item.image,
      customizations,
      quantity
    });

    // Reset form and close modal
    setQuantity(1);
    setCustomization({
      spiceLevel: 'Medium',
      addOns: [],
      portionSize: 'Regular',
      specialInstructions: ''
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-[#fefdf9]">
        <DialogHeader className="pb-4">
          <DialogTitle className="text-2xl font-bold text-[#033A58]">
            Customise as per your taste
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Personalize your {item.name} with your preferred options
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Item Details */}
          <div className="flex space-x-4 p-4 bg-white rounded-lg shadow-sm border border-[#C6A767]/20">
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="text-xl font-bold text-[#033A58]">{item.name}</h3>
                {item.isPopular && (
                  <Badge className="bg-[#C6A767] text-white border-0 text-xs">
                    <Star className="w-3 h-3 mr-1" />
                    Popular
                  </Badge>
                )}
              </div>
              <p className="text-gray-600 text-sm mb-2">{item.description}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                {item.cookingTime && (
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{item.cookingTime}</span>
                  </div>
                )}
                {item.servingSize && (
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{item.servingSize}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Spice Level */}
          <div className="space-y-3">
            <h4 className="font-semibold text-[#033A58]">Spice Level</h4>
            <RadioGroup
              value={customization.spiceLevel}
              onValueChange={(value) => setCustomization(prev => ({ 
                ...prev, 
                spiceLevel: value as Customization['spiceLevel'] 
              }))}
              className="space-y-2"
            >
              {spiceLevels.map((level) => (
                <div key={level.value} className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-[#C6A767]/50 transition-colors">
                  <RadioGroupItem value={level.value} id={level.value} />
                  <Label htmlFor={level.value} className="flex-1 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-[#033A58]">{level.label}</span>
                      <span className="text-sm text-gray-500">{level.description}</span>
                    </div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Portion Size */}
          <div className="space-y-3">
            <h4 className="font-semibold text-[#033A58]">Portion Size</h4>
            <RadioGroup
              value={customization.portionSize}
              onValueChange={(value) => setCustomization(prev => ({ 
                ...prev, 
                portionSize: value as Customization['portionSize'] 
              }))}
              className="space-y-2"
            >
              {portionSizes.map((size) => (
                <div key={size.value} className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-[#C6A767]/50 transition-colors">
                  <RadioGroupItem value={size.value} id={size.value} />
                  <Label htmlFor={size.value} className="flex-1 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-medium text-[#033A58]">{size.label}</span>
                        <span className="text-sm text-gray-500 ml-2">{size.description}</span>
                      </div>
                      {size.price > 0 && (
                        <span className="text-[#C6A767] font-medium">+${size.price.toFixed(2)}</span>
                      )}
                    </div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Add-ons */}
          <div className="space-y-3">
            <h4 className="font-semibold text-[#033A58]">Add-ons</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {addOnOptions.map((addOn) => (
                <div key={addOn.id} className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-[#C6A767]/50 transition-colors">
                  <Checkbox
                    id={addOn.id}
                    checked={customization.addOns.includes(addOn.id)}
                    onCheckedChange={(checked) => handleAddOnChange(addOn.id, checked as boolean)}
                  />
                  <Label htmlFor={addOn.id} className="flex-1 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-[#033A58]">{addOn.name}</span>
                      <span className="text-[#C6A767] font-medium">+${addOn.price.toFixed(2)}</span>
                    </div>
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Special Instructions */}
          <div className="space-y-3">
            <h4 className="font-semibold text-[#033A58]">Special Instructions</h4>
            <Textarea
              placeholder="Any special requests or dietary requirements..."
              value={customization.specialInstructions}
              onChange={(e) => setCustomization(prev => ({ 
                ...prev, 
                specialInstructions: e.target.value 
              }))}
              className="min-h-[80px] bg-white border-gray-200 focus:border-[#C6A767] focus:ring-[#C6A767]"
            />
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#C6A767]/10 to-[#D6AD60]/10 rounded-lg border border-[#C6A767]/20">
            <div className="flex items-center space-x-4">
              <span className="font-semibold text-[#033A58]">Quantity:</span>
              <div className="flex items-center space-x-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="font-bold text-[#033A58] min-w-[2rem] text-center">{quantity}</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setQuantity(quantity + 1)}
                  className="border-[#C6A767] text-[#C6A767] hover:bg-[#C6A767] hover:text-white"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-sm text-gray-600">Total</div>
              <div className="text-2xl font-bold text-[#033A58]">
                ${calculateTotalPrice().toFixed(2)}
              </div>
            </div>
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={handleAddToCart}
            className="w-full bg-[#C6A767] hover:bg-[#B8860B] text-white py-4 text-lg font-semibold"
          >
            Add to Cart - ${calculateTotalPrice().toFixed(2)}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}