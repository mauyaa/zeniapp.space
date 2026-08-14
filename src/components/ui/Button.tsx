import React, { forwardRef, ButtonHTMLAttributes } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import clsx from 'clsx';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'zeni-primary'
  | 'zeni-secondary'
  | 'admin-primary';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl' | 'zeni-sm' | 'zeni-md';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Optional semantic tone for upstream APIs; currently maps to variant styles. */
  tone?: string;
  loading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  /** Defaults to "button" to prevent accidental form submissions */
  type?: 'button' | 'submit' | 'reset';
  children: React.ReactNode;
}

/**
 * Buttons are slate ink, never the accent — the accent is reserved for
 * eyebrows, links, pills and focus rings. That restraint is what keeps a page
 * calm, so `primary` here is deliberately not green.
 */
const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-white border border-ink hover:bg-ink-hover hover:border-ink-hover hover:-translate-y-px hover:shadow-sm focus-visible:ring-ink',
  secondary:
    'bg-white text-ink border border-line hover:bg-subtle active:bg-line focus-visible:ring-ink/30',
  outline: 'bg-transparent text-ink border border-line hover:bg-subtle focus-visible:ring-ink/30',
  ghost: 'bg-transparent text-ink/70 hover:bg-subtle hover:text-ink focus-visible:ring-ink/30',
  danger:
    'bg-[var(--color-destructive)] text-white border border-[var(--color-destructive)] hover:opacity-90 focus-visible:ring-[var(--color-destructive)]',
  'zeni-primary':
    'bg-ink text-white border border-ink hover:bg-ink-hover hover:border-ink-hover focus-visible:ring-ink',
  'zeni-secondary':
    'bg-white text-ink border border-line hover:bg-subtle focus-visible:ring-ink/30',
  'admin-primary':
    'bg-ink text-white border border-ink hover:bg-ink-hover hover:border-ink-hover focus-visible:ring-ink',
};

/* 8px radius on buttons per the design system; cards and panels get 12px. */
const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm gap-1.5 rounded-md',
  md: 'h-11 px-[18px] text-sm gap-2 rounded-md',
  lg: 'h-12 px-6 text-sm gap-2.5 rounded-md',
  xl: 'h-[52px] px-7 text-base gap-3 rounded-md',
  'zeni-sm': 'h-9 px-3.5 text-sm gap-1.5 rounded-md',
  'zeni-md': 'h-11 px-[18px] text-sm gap-2 rounded-md',
};

const iconSizes: Record<ButtonSize, string> = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
  xl: 'w-6 h-6',
  'zeni-sm': 'w-3.5 h-3.5',
  'zeni-md': 'w-4 h-4',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      loadingText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      className,
      children,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        type={type}
        whileTap={{ scale: isDisabled ? 1 : 0.98 }}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        aria-live={loading ? 'polite' : undefined}
        className={clsx(
          // Base: weight stops at 500 for UI labels — the system never goes above 600.
          'inline-flex items-center justify-center font-medium',
          'transition-all duration-200 ease-out',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950',
          'active:enabled:[transform:scale(0.98)]',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          // Reduced motion
          'motion-reduce:transition-none motion-reduce:active:transform-none',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className
        )}
        {...(props as HTMLMotionProps<'button'>)}
      >
        {loading ? (
          <>
            <Loader2 className={clsx('animate-spin', iconSizes[size])} aria-hidden="true" />
            <span className="sr-only">Loading</span>
            {loadingText || children}
          </>
        ) : (
          <>
            {leftIcon && <span className={iconSizes[size]}>{leftIcon}</span>}
            {children}
            {rightIcon && <span className={iconSizes[size]}>{rightIcon}</span>}
          </>
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

// Icon-only button variant
export interface IconButtonProps extends Omit<ButtonProps, 'leftIcon' | 'rightIcon' | 'children'> {
  icon: React.ReactNode;
  'aria-label': string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, size = 'md', className, ...props }, ref) => {
    const iconOnlySizes: Record<ButtonSize, string> = {
      sm: 'w-8 h-8 p-0',
      md: 'w-10 h-10 p-0',
      lg: 'w-12 h-12 p-0',
      xl: 'w-14 h-14 p-0',
      'zeni-sm': 'w-8 h-8 p-0',
      'zeni-md': 'w-10 h-10 p-0',
    };

    return (
      <Button
        ref={ref}
        size={size}
        className={clsx(iconOnlySizes[size], 'rounded-full', className)}
        {...props}
      >
        <span className={iconSizes[size]}>{icon}</span>
      </Button>
    );
  }
);

IconButton.displayName = 'IconButton';
