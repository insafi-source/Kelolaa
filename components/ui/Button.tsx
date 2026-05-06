import { cn } from '@/lib/utils';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline';
  isLoading?: boolean;
};

export function Button({ className, variant = 'primary', isLoading, disabled, children, ...props }: ButtonProps) {
  const isDisabled = disabled || isLoading;
  return (
    <button
      className={cn(
        'inline-flex min-h-11 items-center justify-center rounded-xl border px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60',
        variant === 'primary' && 'border-brand-primary bg-brand-primary text-white hover:bg-green-700',
        variant === 'outline' && 'border-brand-primary bg-white text-brand-navy hover:bg-green-50',
        className,
      )}
      disabled={isDisabled}
      {...props}
    >
      {isLoading ? 'Memuat...' : children}
    </button>
  );
}
