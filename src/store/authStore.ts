import { create } from 'zustand';

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  user: { email: string; role: string } | null;
  setAuth: (token: string, user: { email: string; role: string }) => void;
  clearAuth: () => void;
  initAuth: () => void;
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
  initAuth: () => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      // In production, decode JWT to get user info
      set({ token, isAuthenticated: true, user: { email: 'user@example.com', role: 'patient' } });
    }
  },
}));
