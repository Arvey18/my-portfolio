import { Menu } from '@/types/menu';
import { ReactNode } from 'react';

/**
 * One job in the Experience section. `id` is also the accordion item value;
 * `content` is the description (JSX, so it can contain line breaks).
 */
export type WorkExperience = {
  id: string;
  work_title: string;
  company: string;
  company_url: Menu;
  work_duration: string;
  location: string;
  work_type: string;
  content: ReactNode;
  tags: string[];
};
