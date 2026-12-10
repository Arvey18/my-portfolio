import { Link } from '@/types/global-type';
import { Menu } from '@/types/menu';
import type { NavigateFunction } from 'react-router-dom';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { MOBILE_BREAKPOINT } from '@/stores/settings';

/** Merges class names, letting later Tailwind classes override earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Smoothly scrolls to the section with the given id (with or without a
 * leading `#`), leaving room for the fixed navigation bar.
 * Does nothing if the section or the navigation bar is not on the page.
 */
export function scrollToSection(id: string) {
  const isMobile = window.innerWidth < MOBILE_BREAKPOINT;
  const section = document.getElementById(id.replace('#', ''));
  const mainNav = document.getElementById(
    isMobile ? 'main-navigation-bar-mobile' : 'main-navigation-bar'
  );

  if (!section || !mainNav) {
    return;
  }

  const mainNavBoundingClient = mainNav.getBoundingClientRect();
  const headerHeight = isMobile
    ? mainNavBoundingClient.height / 2
    : mainNavBoundingClient.height + mainNavBoundingClient.top;

  const sectionTop = section.getBoundingClientRect().top + window.scrollY;
  const scrollPosition = sectionTop - headerHeight;
  const maxScrollPosition =
    document.documentElement.scrollHeight - window.innerHeight;

  window.scrollTo({
    top: Math.min(scrollPosition, maxScrollPosition),
    behavior: 'smooth',
  });
}

/** Smoothly scrolls back to the top of the page. */
export function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
}

/**
 * Opens a link, in a new tab by default. New tabs get `noopener,noreferrer`
 * so the opened page cannot control this one through `window.opener`.
 */
export function openLink({ link, target = '_blank' }: Link) {
  if (!link) {
    return;
  }
  const features = target === '_blank' ? 'noopener,noreferrer' : undefined;
  window.open(link, target, features);
}

/**
 * Runs the action for a menu item or button:
 * - `navigate`: go to another route with the router (no page reload)
 * - `scrollTo`: smooth-scroll to a section on the current page
 * - `link`: open an external URL (in a new tab unless `target` says otherwise)
 */
export function runMenuAction(menu: Menu, navigate: NavigateFunction) {
  if (menu.type === 'navigate') {
    if (menu.link) {
      navigate(menu.link);
    }
  } else if (menu.type === 'scrollTo') {
    scrollToSection(menu.link);
  } else {
    openLink({ link: menu.link, target: menu.target });
  }
}
