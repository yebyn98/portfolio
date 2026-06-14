import React from 'react';
import { cn } from '../../lib/utils';

const cardVariants = {
  default: 'theme-block rounded-[24px] border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.04)]',
  soft: 'theme-soft-block rounded-[20px] border border-slate-200 bg-slate-50',
};

const Card = React.forwardRef(({ className, variant = 'default', as: Component = 'div', ...props }, ref) => (
  <Component
    ref={ref}
    className={cn(cardVariants[variant], className)}
    {...props}
  />
));

Card.displayName = 'Card';

const CardContent = React.forwardRef(({ className, as: Component = 'div', ...props }, ref) => (
  <Component ref={ref} className={cn(className)} {...props} />
));

CardContent.displayName = 'CardContent';

export { Card, CardContent };
