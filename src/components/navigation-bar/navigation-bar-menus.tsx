import { useCallback, useEffect, useState, memo } from 'react';
import { useTranslation } from 'react-i18next';
import { MainNavbarMenu, Menus } from '@/constants/menus';
import { runMenuAction } from '@/lib/utils';
import { Menu } from '@/types/menu';
import useSettingsStore from '@/stores/settings';
import { Callback } from '@/types/global-type';
import { useNavigate } from 'react-router-dom';

/**
 * The list of main menu items. Highlights the section currently in view while
 * scrolling. `callback` runs after a menu item is clicked (the mobile menu
 * uses it to close itself).
 */
const NavigationBarMenus = memo(({ callback }: Callback) => {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState('home');
  const isMobile = useSettingsStore((state) => state.isMobile);
  const navigate = useNavigate();

  const clickMenu = (menu: Menu) => runMenuAction(menu, navigate);

  // Works out which section is in view and marks its menu item as active.
  // `isMobile` only changes when the layout switches, and that remounts this
  // component anyway, so the listener below is effectively added once.
  const onScroll = useCallback(() => {
    let currentSection = '';

    const mainNav = document.getElementById(
      isMobile ? 'main-navigation-bar-mobile' : 'main-navigation-bar'
    );
    if (!mainNav) {
      return;
    }
    const mainNavBoundingClient = mainNav.getBoundingClientRect();
    const headerHeight = isMobile
      ? mainNavBoundingClient.height * 2
      : mainNavBoundingClient.height + mainNavBoundingClient.top * 2;

    Menus.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop - headerHeight;
        const offsetBottom = offsetTop + element.offsetHeight;

        if (window.scrollY >= offsetTop && window.scrollY < offsetBottom) {
          currentSection = section;
        }
      }
    });

    // At the very bottom of the page, the last section counts as active.
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight
    ) {
      currentSection = Menus[Menus.length - 1];
    }

    setActiveSection(currentSection);
  }, [isMobile]);

  useEffect(() => {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [onScroll]);

  return (
    <div className="flex flex-1 flex-col gap-6 md:flex-row md:items-center md:justify-center md:px-4">
      {MainNavbarMenu.map((value) => {
        const activeMenu = value.label === activeSection;
        return (
          <div
            className={`cursor-pointer text-left text-base font-medium hover:text-primary md:text-center ${activeMenu ? 'text-primary' : 'text-muted-foreground'}`}
            key={`main-nav-${value.label}`}
            onClick={() => {
              clickMenu(value);
              if (callback) {
                callback();
              }
            }}
          >
            {t(value.label)}
          </div>
        );
      })}
    </div>
  );
});

NavigationBarMenus.displayName = 'NavigationBarMenus';

export default NavigationBarMenus;
