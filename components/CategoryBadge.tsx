import { Category } from '@/lib/types';
import { CATEGORY_TAILWIND, CATEGORY_ICONS } from '@/lib/utils';

interface Props {
  category: Category;
  size?: 'sm' | 'md';
}

export default function CategoryBadge({ category, size = 'md' }: Props) {
  const classes = CATEGORY_TAILWIND[category];
  const icon = CATEGORY_ICONS[category];
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-medium ${classes} ${sizeClasses}`}
    >
      <span>{icon}</span>
      {category}
    </span>
  );
}
