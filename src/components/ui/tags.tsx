import { Text } from '@/types/global-type';

type WorkProps = Text;

/** Small label for a technology or skill (used in work details). */
const Tags = ({ text }: WorkProps) => {
  return (
    <div className="rounded-sm bg-secondary px-2 py-1 text-xs lg:text-sm">
      {text}
    </div>
  );
};

export default Tags;
