/**
 * A menu item or button and what clicking it does (see runMenuAction):
 * - `navigate`: go to a route, e.g. "/contact"
 * - `scrollTo`: scroll to a section, e.g. "#skills"
 * - `link`: open an external URL; `target` defaults to a new tab
 * `label` is also the translation key for nav menu items.
 */
export type Menu = {
  label: string;
  link: string;
  type: 'link' | 'scrollTo' | 'navigate';
  target?: string;
};
