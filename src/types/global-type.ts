import { ReactNode } from 'react';

// Small shared types, combined into component props across the app.

export type Text = {
  text: string;
};

/** A URL and where to open it (`_blank` = new tab, the default for openLink). */
export type Link = {
  link?: string;
  target?: string;
};

export type Image = {
  url: string;
  alt: string;
};

export type Icon = {
  icon?: ReactNode;
};

/** A map of names to URLs (see constants/links.ts). */
export type DynamicLink = {
  [key: string]: string;
};

/** An optional function to run after an action, such as closing a menu. */
export type Callback = {
  callback?: () => void;
};
