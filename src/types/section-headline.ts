import { ReactNode } from 'react';

/** Props for SectionHeadline. `variant` sets alignment on medium screens and up. */
export type SectionHeadlineProps = {
  variant?: 'left' | 'center' | 'right';
  preTitle: string;
  mainTitle: string;
  children?: ReactNode;
};
