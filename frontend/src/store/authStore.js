import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      setAuth: (user, token) => {
        set({ user, token, isAuthenticated: !!token });
        if (token) {
          localStorage.setItem('token', token);
        }
      },
      
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
        localStorage.removeItem('token');
        localStorage.removeItem('auth-storage');
      },
      
      setUser: (user) => set({ user })
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        token: state.token, 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      })
    }
  )
);

// Initialize token from localStorage on load
if (typeof window !== 'undefined') {
  const token = localStorage.getItem('token');
  if (token && !useAuthStore.getState().token) {
    useAuthStore.getState().setAuth(null, token);
  }
}

export default useAuthStore;

