import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Theme } from '@/types/theme';

// Create the Zustand store with the theme state and actions
// Theme store. `persist` saves it to localStorage under the "theme" key, so the
// choice survives reloads. index.html reads the same key to avoid a theme flash.
const useThemeStore = create<Theme>()(
  persist(
    (set) => ({
      style: 'light',
      changeTheme: (style: string) => set({ style }),
    }),
    {
      name: 'theme',
    }
  )
);

export default useThemeStore;
