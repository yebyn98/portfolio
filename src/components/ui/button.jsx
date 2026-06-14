import React from 'react';
import { cn } from '../../lib/utils';

const baseClass =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border text-[14px] font-semibold transition duration-200 disabled:pointer-events-none disabled:opacity-50';

const variantClassMap = {
  default: 'theme-button min-h-11 px-4',
  nav: 'theme-project-tab inline-flex min-h-10 items-end justify-center border-0 rounded-none px-0 pb-3 text-[14px] font-semibold tracking-[0.01em] md:min-h-11',
  icon: 'theme-button-icon h-9 w-9',
  ghost: '',
};

const Button = React.forwardRef(
  ({ className, variant = 'default', active = false, asChild = false, children, ...props }, ref) => {
    const Component = asChild ? 'span' : 'button';

    return (
      <Component
        ref={ref}
        className={cn(variant !== 'ghost' && baseClass, variantClassMap[variant], active && 'is-active', className)}
        {...(Component === 'button' ? { type: 'button', ...props } : props)}
      >
        {children}
      </Component>
    );
  },
);

Button.displayName = 'Button';

export { Button };
