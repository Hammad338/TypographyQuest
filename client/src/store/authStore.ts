import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  username: string;
  email: string;
  totalScore: number;
  level: number;
}

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  updateScore: (newScore: number) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
      updateScore: (newScore) => 
        set((state) => ({
          user: state.user ? { ...state.user, totalScore: newScore } : null
        }))
    }),
    {
      name: 'auth-storage'
    }
  )
);
