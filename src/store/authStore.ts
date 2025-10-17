import { create } from 'zustand';
import { supabase } from '@/integrations/supabase/client';

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  user: { email: string } | null;
  setAuth: (token: string, user: { email: string }) => void;
  clearAuth: () => void;
  initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  isAuthenticated: false,
  user: null,
  setAuth: (token, user) => {
    localStorage.setItem('auth_token', token);
    set({ token, user, isAuthenticated: true });
  },
  clearAuth: () => {
    localStorage.removeItem('auth_token');
    set({ token: null, user: null, isAuthenticated: false });
  },
  initAuth: async () => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      // Get authenticated user from Supabase
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) {
        set({ token, isAuthenticated: true, user: { email: user.email } });
      } else {
        // Invalid token, clear it
        localStorage.removeItem('auth_token');
        set({ token: null, isAuthenticated: false, user: null });
      }
    }
  },
}));
