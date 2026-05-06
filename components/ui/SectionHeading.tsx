import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('space-y-3 text-center', className)}>
      <h2 className="text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">{title}</h2>
      {description ? <p className="mx-auto max-w-2xl text-brand-secondaryText">{description}</p> : null}
    </div>
  );
}
