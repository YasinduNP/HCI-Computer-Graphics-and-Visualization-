import { useRef, useEffect, useState } from 'react';
import { useDesignStore } from '@/stores/useDesignStore';
import type { FurnitureItem } from '@/stores/useDesignStore';

const PIXELS_PER_METER = 50;
const GRID_SIZE = 20;

export const Canvas2D = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  const { 
    currentDesign, 
    selectedFurniture, 
    selectFurniture, 
    updateFurniture 
  } = useDesignStore();

  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;

    // Draw grid
    for (let x = 0; x <= width; x += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    for (let y = 0; y <= height; y += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  };

  const drawRoom = (ctx: CanvasRenderingContext2D) => {
    if (!currentDesign) return;

    const { room } = currentDesign;
    const roomWidth = room.width * PIXELS_PER_METER;
    const roomHeight = room.length * PIXELS_PER_METER;
    
    // Center the room on canvas
    const canvas = ctx.canvas;
    const startX = (canvas.width - roomWidth) / 2;
    const startY = (canvas.height - roomHeight) / 2;

    // Draw room walls
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 4;
    ctx.fillStyle = room.colorScheme;
    
    ctx.fillRect(startX, startY, roomWidth, roomHeight);
    ctx.strokeRect(startX, startY, roomWidth, roomHeight);

    // Add room label
    ctx.fillStyle = '#64748b';
    ctx.font = '14px Inter, sans-serif';
    ctx.fillText(
      `${room.width}m × ${room.length}m`,
      startX + 10,
      startY + 25
    );
  };

  const drawFurniture = (ctx: CanvasRenderingContext2D) => {
    if (!currentDesign) return;

    const { room, furniture } = currentDesign;
    const roomWidth = room.width * PIXELS_PER_METER;
    const roomHeight = room.length * PIXELS_PER_METER;
    
    const canvas = ctx.canvas;
    const roomStartX = (canvas.width - roomWidth) / 2;
    const roomStartY = (canvas.height - roomHeight) / 2;

    furniture.forEach((item: FurnitureItem) => {
      const x: number = roomStartX + (item.position.x * PIXELS_PER_METER) - (item.width * PIXELS_PER_METER / 2);
      const y: number = roomStartY + (item.position.y * PIXELS_PER_METER) - (item.length * PIXELS_PER_METER / 2);
      const width: number = item.width * PIXELS_PER_METER;
      const height: number = item.length * PIXELS_PER_METER;

      // Draw furniture
      ctx.fillStyle = item.color;
      ctx.strokeStyle = selectedFurniture.includes(item.id) ? '#f59e0b' : '#374151';
      ctx.lineWidth = selectedFurniture.includes(item.id) ? 3 : 1;
      
      ctx.fillRect(x, y, width, height);
      ctx.strokeRect(x, y, width, height);

      // Add furniture label
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
      item.name,
      x + width / 2,
      y + height / 2 + 4
      );
      ctx.textAlign = 'start';
    });
  };

  const render = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    drawGrid(ctx, canvas.width, canvas.height);

    // Draw room and furniture
    drawRoom(ctx);
    drawFurniture(ctx);
  };

  const getFurnitureAt = (x: number, y: number): FurnitureItem | null => {
    if (!currentDesign) return null;

    const { room, furniture } = currentDesign;
    const roomWidth = room.width * PIXELS_PER_METER;
    const roomHeight = room.length * PIXELS_PER_METER;
    
    const canvas = canvasRef.current;
    if (!canvas) return null;
    
    const roomStartX = (canvas.width - roomWidth) / 2;
    const roomStartY = (canvas.height - roomHeight) / 2;

    // Check furniture from top to bottom
    for (let i = furniture.length - 1; i >= 0; i--) {
      const item = furniture[i];
      const itemX = roomStartX + (item.position.x * PIXELS_PER_METER) - (item.width * PIXELS_PER_METER / 2);
      const itemY = roomStartY + (item.position.y * PIXELS_PER_METER) - (item.length * PIXELS_PER_METER / 2);
      const itemWidth = item.width * PIXELS_PER_METER;
      const itemHeight = item.length * PIXELS_PER_METER;

      if (x >= itemX && x <= itemX + itemWidth && y >= itemY && y <= itemY + itemHeight) {
        return item;
      }
    }

    return null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const furniture = getFurnitureAt(x, y);
    
    if (furniture) {
      setDraggedItem(furniture.id);
      selectFurniture([furniture.id]);
      
      // Calculate offset for smooth dragging
      const { room } = currentDesign!;
      const roomWidth = room.width * PIXELS_PER_METER;
      const roomHeight = room.length * PIXELS_PER_METER;
      const roomStartX = (canvas.width - roomWidth) / 2;
      const roomStartY = (canvas.height - roomHeight) / 2;
      
      const furnitureX = roomStartX + (furniture.position.x * PIXELS_PER_METER);
      const furnitureY = roomStartY + (furniture.position.y * PIXELS_PER_METER);
      
      setDragOffset({
        x: x - furnitureX,
        y: y - furnitureY
      });
    } else {
      selectFurniture([]);
      setDraggedItem(null);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggedItem || !currentDesign) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const { room } = currentDesign;
    const roomWidth = room.width * PIXELS_PER_METER;
    const roomHeight = room.length * PIXELS_PER_METER;
    const roomStartX = (canvas.width - roomWidth) / 2;
    const roomStartY = (canvas.height - roomHeight) / 2;

    // Convert to room coordinates
    const roomX = (x - dragOffset.x - roomStartX) / PIXELS_PER_METER;
    const roomY = (y - dragOffset.y - roomStartY) / PIXELS_PER_METER;

    // Clamp to room bounds
    const clampedX = Math.max(0, Math.min(room.width, roomX));
    const clampedY = Math.max(0, Math.min(room.length, roomY));

    updateFurniture(draggedItem, {
      position: { x: clampedX, y: clampedY, z: 0 }
    });
  };

  const handleMouseUp = () => {
    setDraggedItem(null);
    setDragOffset({ x: 0, y: 0 });
  };

  useEffect(() => {
    render();
  }, [currentDesign, selectedFurniture]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
        render();
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full cursor-crosshair"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    />
  );
};