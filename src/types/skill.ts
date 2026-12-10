import { Image } from '@/types/global-type';

/** Props for the Skill component. */
export type SkillProps = {
  text: string;
  image: Image;
};

/** One entry in constants/skills.ts. */
export type SkillData = {
  id: string | number;
  text: string;
  image: Image;
};
