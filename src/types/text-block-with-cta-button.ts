import { ReactNode } from 'react';
import { Menu } from '@/types/menu';

/** Props for the hero text block. `children` is the intro text; `button` is optional. */
export type TextBlockWithCTAButtonProps = {
  preTitle: string;
  mainTitle: string;
  children: ReactNode;
  button?: Menu;
};
