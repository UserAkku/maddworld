import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
};

const styles = {
  primary:
    'bg-accent text-bg-primary hover:scale-[1.02] hover:opacity-85 focus-visible:outline-accent',
  secondary:
    'border border-border text-text-primary hover:scale-[1.02] hover:border-text-primary hover:bg-bg-secondary focus-visible:outline-accent',
};

export function Button({
  href,
  children,
  className,
  variant = 'primary',
  onClick,
  type = 'button',
  disabled,
}: ButtonProps) {
  const classes = cn(
    'inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60',
    styles[variant],
    className,
  );

  if (href)
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
