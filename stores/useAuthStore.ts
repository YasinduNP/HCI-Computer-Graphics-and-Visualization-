import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface Designer {
  id: string;
  name: string;
  email: string;
  role: 'designer' | 'admin';
}

interface AuthState {
  designer: Designer | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      designer: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string) => {
        // Mock authentication
        if (email === 'designer@furniture.com' && password === 'design123') {
          const designer: Designer = {
            id: '1',
            name: 'Sarah Johnson',
            email: 'designer@furniture.com',
            role: 'designer'
          };
          
          set({ designer, isAuthenticated: true });
          return true;
        }
        return false;
      },
      
      logout: () => {
        set({ designer: null, isAuthenticated: false });
      }
    }),
    {
      name: 'furniture-auth-storage',
      storage: createJSONStorage(() => localStorage)
    }
  )
);