import { useEffect, useLayoutEffect } from 'react';
import '@/configs/i18n';
import MainRoute from '@/configs/main-route';
import useSettingsStore, { MOBILE_BREAKPOINT } from '@/stores/settings';
import useThemeStore from '@/stores/theme';

/** Puts the theme class ('light' or 'dark') on <html> so Tailwind's `dark:` styles apply. */
const applyTheme = (style: string) => {
  document.documentElement.className = '';
  document.documentElement.classList.add(style || 'light');
};

function App() {
  const updateIsMobile = useSettingsStore((state) => state.updateIsMobile);

  // Apply the saved theme before the first paint, then follow later changes.
  // Subscribing to the store (instead of selecting from it) means toggling the
  // theme does not re-render the whole app.
  useLayoutEffect(() => {
    applyTheme(useThemeStore.getState().style);
    return useThemeStore.subscribe((state) => applyTheme(state.style));
  }, []);

  // Keep the global `isMobile` flag in sync with the window width.
  // `updateIsMobile` is a stable store action, so this runs once on mount.
  useEffect(() => {
    const onWindowResize = () =>
      updateIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    window.addEventListener('resize', onWindowResize);
    return () => window.removeEventListener('resize', onWindowResize);
  }, [updateIsMobile]);

  return (
    <div data-testid="app-container" className="relative">
      <MainRoute />
    </div>
  );
}

export default App;
