import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useDesignStore } from '@/stores/useDesignStore';
import type { Room } from '@/stores/useDesignStore';
import { useToast } from '@/hooks/use-toast';

export const RoomForm = () => {
  const { currentDesign, setRoom } = useDesignStore();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<Room>(
    currentDesign?.room || {
      width: 5,
      length: 4,
      height: 2.5,
      shape: 'rectangular',
      colorScheme: '#ffffff'
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRoom(formData);
    toast({
      title: 'Room Updated',
      description: 'Room configuration has been saved.',
    });
  };

  const handleChange = (field: keyof Room, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Dimensions */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="width">Width (m)</Label>
          <Input
            id="width"
            type="number"
            min="1"
            max="20"
            step="0.1"
            value={formData.width}
            onChange={(e) => handleChange('width', parseFloat(e.target.value))}
            className="input-professional"
          />
        </div>
        <div>
          <Label htmlFor="length">Length (m)</Label>
          <Input
            id="length"
            type="number"
            min="1"
            max="20"
            step="0.1"
            value={formData.length}
            onChange={(e) => handleChange('length', parseFloat(e.target.value))}
            className="input-professional"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="height">Height (m)</Label>
        <Input
          id="height"
          type="number"
          min="2"
          max="4"
          step="0.1"
          value={formData.height}
          onChange={(e) => handleChange('height', parseFloat(e.target.value))}
          className="input-professional"
        />
      </div>

      {/* Shape */}
      <div>
        <Label htmlFor="shape">Room Shape</Label>
        <Select 
          value={formData.shape} 
          onValueChange={(value: 'rectangular' | 'square' | 'l-shaped') => handleChange('shape', value)}
        >
          <SelectTrigger className="input-professional">
            <SelectValue placeholder="Select shape" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rectangular">Rectangular</SelectItem>
            <SelectItem value="square">Square</SelectItem>
            <SelectItem value="l-shaped">L-Shaped</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Color Scheme */}
      <div>
        <Label htmlFor="color">Wall Color</Label>
        <div className="flex gap-2">
          <Input
            id="color"
            type="color"
            value={formData.colorScheme}
            onChange={(e) => handleChange('colorScheme', e.target.value)}
            className="w-16 h-10 p-1 border-2"
          />
          <Input
            type="text"
            value={formData.colorScheme}
            onChange={(e) => handleChange('colorScheme', e.target.value)}
            className="flex-1 input-professional"
            placeholder="#ffffff"
          />
        </div>
      </div>

      <Button type="submit" className="w-full btn-accent">
        Update Room
      </Button>
    </form>
  );
};