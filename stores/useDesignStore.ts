import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface Room {
  width: number;
  length: number;
  height: number;
  shape: 'rectangular' | 'square' | 'l-shaped';
  colorScheme: string;
}

export interface FurnitureItem {
  id: string;
  type: 'chair' | 'table' | 'sofa' | 'cabinet';
  name: string;
  width: number;
  length: number;
  height: number;
  color: string;
  material: 'wood' | 'metal' | 'fabric';
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
}

export interface Design {
  id: string;
  name: string;
  room: Room;
  furniture: FurnitureItem[];
  createdAt: string;
  updatedAt: string;
}

interface DesignState {
  currentDesign: Design | null;
  savedDesigns: Design[];
  viewMode: '2d' | '3d';
  isShading: boolean;
  selectedFurniture: string[];
  
  // Room actions
  setRoom: (room: Room) => void;
  
  // Design actions
  createNewDesign: (name: string) => void;
  loadDesign: (designId: string) => void;
  saveCurrentDesign: () => void;
  deleteDesign: (designId: string) => void;
  
  // Furniture actions
  addFurniture: (furniture: Omit<FurnitureItem, 'id'>) => void;
  updateFurniture: (id: string, updates: Partial<FurnitureItem>) => void;
  removeFurniture: (id: string) => void;
  selectFurniture: (ids: string[]) => void;
  
  // View actions
  setViewMode: (mode: '2d' | '3d') => void;
  toggleShading: () => void;
}

export const useDesignStore = create<DesignState>()(
  persist(
    (set, get) => ({
      currentDesign: null,
      savedDesigns: [],
      viewMode: '2d',
      isShading: false,
      selectedFurniture: [],
      
      setRoom: (room) => {
        const current = get().currentDesign;
        if (current) {
          set({
            currentDesign: {
              ...current,
              room,
              updatedAt: new Date().toISOString()
            }
          });
        }
      },
      
      createNewDesign: (name) => {
        const newDesign: Design = {
          id: `design-${Date.now()}`,
          name,
          room: {
            width: 5,
            length: 4,
            height: 2.5,
            shape: 'rectangular',
            colorScheme: '#ffffff'
          },
          furniture: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        set({ currentDesign: newDesign });
      },
      
      loadDesign: (designId) => {
        const design = get().savedDesigns.find(d => d.id === designId);
        if (design) {
          set({ currentDesign: design });
        }
      },
      
      saveCurrentDesign: () => {
        const current = get().currentDesign;
        if (!current) return;
        
        const savedDesigns = get().savedDesigns;
        const existingIndex = savedDesigns.findIndex(d => d.id === current.id);
        
        if (existingIndex >= 0) {
          savedDesigns[existingIndex] = current;
        } else {
          savedDesigns.push(current);
        }
        
        set({ savedDesigns: [...savedDesigns] });
      },
      
      deleteDesign: (designId) => {
        const savedDesigns = get().savedDesigns.filter(d => d.id !== designId);
        set({ savedDesigns });
      },
      
      addFurniture: (furniture) => {
        const current = get().currentDesign;
        if (!current) return;
        
        const newFurniture: FurnitureItem = {
          ...furniture,
          id: `furniture-${Date.now()}`
        };
        
        set({
          currentDesign: {
            ...current,
            furniture: [...current.furniture, newFurniture],
            updatedAt: new Date().toISOString()
          }
        });
      },
      
      updateFurniture: (id, updates) => {
        const current = get().currentDesign;
        if (!current) return;
        
        const furniture = current.furniture.map(f =>
          f.id === id ? { ...f, ...updates } : f
        );
        
        set({
          currentDesign: {
            ...current,
            furniture,
            updatedAt: new Date().toISOString()
          }
        });
      },
      
      removeFurniture: (id) => {
        const current = get().currentDesign;
        if (!current) return;
        
        const furniture = current.furniture.filter(f => f.id !== id);
        
        set({
          currentDesign: {
            ...current,
            furniture,
            updatedAt: new Date().toISOString()
          },
          selectedFurniture: get().selectedFurniture.filter(fId => fId !== id)
        });
      },
      
      selectFurniture: (ids) => {
        set({ selectedFurniture: ids });
      },
      
      setViewMode: (mode) => {
        set({ viewMode: mode });
      },
      
      toggleShading: () => {
        set({ isShading: !get().isShading });
      }
    }),
    {
      name: 'furniture-design-storage',
      storage: createJSONStorage(() => localStorage)
    }
  )
);