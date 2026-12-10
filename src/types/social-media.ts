import { ReactNode } from 'react';
import { Link } from '@/types/global-type';

/** One social media button: its icon and the profile link it opens. */
export type SocialMedia = {
  id: string | number;
  icon: ReactNode;
  link: Link;
};
