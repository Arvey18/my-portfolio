import { Menu } from '@/types/menu';
import { ReactNode } from 'react';

/** Props for BannerBlock. `button` decides what happens on click (see Menu). */
export type BannerBlockProps = {
  title: string;
  description: string;
  button: Menu;
  icon?: ReactNode;
};
