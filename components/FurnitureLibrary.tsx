import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useDesignStore } from '@/stores/useDesignStore';
import type { FurnitureItem } from '@/stores/useDesignStore';
import { Armchair, TableProperties, Sofa, Archive } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const furnitureTemplates = [
  {
    type: 'chair' as const,
    name: 'Modern Chair',
    width: 0.6,
    length: 0.6,
    height: 0.8,
    color: '#8B4513',
    material: 'wood' as const,
    icon: Armchair
  },
  {
    type: 'chair' as const,
    name: 'Dining Chair',
    width: 0.5,
    length: 0.5,
    height: 0.9,
    color: '#654321',
    material: 'wood' as const,
    icon: Armchair
  },
  {
    type: 'table' as const,
    name: 'Dining Table',
    width: 1.8,
    length: 0.9,
    height: 0.75,
    color: '#8B4513',
    material: 'wood' as const,
    icon: TableProperties
  },
  {
    type: 'table' as const,
    name: 'Coffee Table',
    width: 1.2,
    length: 0.6,
    height: 0.4,
    color: '#654321',
    material: 'wood' as const,
    icon: TableProperties
  },
  {
    type: 'table' as const,
    name: 'Side Table',
    width: 0.5,
    length: 0.5,
    height: 0.6,
    color: '#8B4513',
    material: 'wood' as const,
    icon: TableProperties
  },
  {
    type: 'sofa' as const,
    name: '3-Seat Sofa',
    width: 2.2,
    length: 0.9,
    height: 0.8,
    color: '#4A5568',
    material: 'fabric' as const,
    icon: Sofa
  },
  {
    type: 'sofa' as const,
    name: '2-Seat Loveseat',
    width: 1.5,
    length: 0.9,
    height: 0.8,
    color: '#2D3748',
    material: 'fabric' as const,
    icon: Sofa
  },
  {
    type: 'cabinet' as const,
    name: 'TV Stand',
    width: 1.5,
    length: 0.4,
    height: 0.6,
    color: '#654321',
    material: 'wood' as const,
    icon: Archive
  },
  {
    type: 'cabinet' as const,
    name: 'Bookshelf',
    width: 0.8,
    length: 0.3,
    height: 1.8,
    color: '#8B4513',
    material: 'wood' as const,
    icon: Archive
  }
];

export const FurnitureLibrary = () => {
  const { addFurniture, currentDesign } = useDesignStore();
  const { toast } = useToast();

  const handleAddFurniture = (template: typeof furnitureTemplates[0]) => {
    if (!currentDesign) {
      toast({
        title: 'No Design',
        description: 'Please create a design first.',
        variant: 'destructive',
      });
      return;
    }

    // Calculate center position in the room
    const centerX = currentDesign.room.width / 2;
    const centerY = currentDesign.room.length / 2;

    const newFurniture: Omit<FurnitureItem, 'id'> = {
      ...template,
      position: { x: centerX, y: centerY, z: 0 },
      rotation: { x: 0, y: 0, z: 0 }
    };

    addFurniture(newFurniture);
    
    toast({
      title: 'Furniture Added',
      description: `${template.name} has been added to your design.`,
    });
  };

  return (
    <div className="space-y-3">
      {furnitureTemplates.map((template, index) => (
        <Card key={index} className="furniture-item cursor-pointer">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <template.icon className="w-4 h-4 text-primary" />
              <CardTitle className="text-sm">{template.name}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs text-muted-foreground">
                {template.width}×{template.length}m
              </div>
              <Badge variant="outline" className="text-xs">
                {template.material}
              </Badge>
            </div>
            
            <div className="flex items-center gap-2 mb-3">
              <div 
                className="w-4 h-4 rounded border border-border"
                style={{ backgroundColor: template.color }}
              />
              <span className="text-xs text-muted-foreground">
                {template.color}
              </span>
            </div>

            <Button
              size="sm"
              onClick={() => handleAddFurniture(template)}
              className="w-full"
              variant="outline"
            >
              Add to Room
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};