import { create } from 'zustand';
import { Settings } from '@/types/settings';

/** Width (px) below which the site uses its mobile layout. */
export const MOBILE_BREAKPOINT = 768;

// Global UI settings shared across the app.
const useSettingsStore = create<Settings>((set) => ({
  isMobile: window.innerWidth < MOBILE_BREAKPOINT,
  // Returning the current state when nothing changed skips notifying
  // subscribers, so resizing within the same layout causes no re-renders.
  updateIsMobile: (isMobile: boolean) =>
    set((state) => (state.isMobile === isMobile ? state : { isMobile })),
}));

export default useSettingsStore;
