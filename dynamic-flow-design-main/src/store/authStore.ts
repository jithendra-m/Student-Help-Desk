import { create } from 'zustand';
import { api } from '@/lib/api';

export type Role = 'student' | 'staff' | 'admin' | null;

interface User {
  id: string;
  email: string;
  role: Role;
  fullName: string | null;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  signOut: () => Promise<void>;
  checkUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  signOut: async () => {
    localStorage.removeItem('jwt');
    set({ user: null });
  },
  checkUser: async () => {
    try {
      const token = localStorage.getItem('jwt');
      if (!token) {
        set({ user: null, isLoading: false });
        return;
      }

      const { data } = await api.get('/auth/me');
      set({ 
        user: { 
          id: data.id, 
          email: data.email, 
          role: data.role.toLowerCase() as Role,
          fullName: data.fullName
        }, 
        isLoading: false 
      });
    } catch (error) {
      console.error("Error checking user:", error);
      localStorage.removeItem('jwt');
      set({ user: null, isLoading: false });
    }
  }
}));
