import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { cn } from '../lib/utils';

export const shellClass = 'mx-auto w-full max-w-[1720px] px-5 pb-28 md:px-8 xl:px-14';
export const glassCardClass = 'theme-block rounded-[24px] border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.04)]';
export const softCardClass = 'theme-soft-block rounded-[20px] border border-slate-200 bg-slate-50 p-4';
export const kickerClass = 'block text-[14px] font-bold uppercase tracking-[0.14em] text-slate-500';
export const bodyTextClass = 'text-[14px] leading-[1.85] text-slate-700 md:text-[16px]';
export const sectionSpacingClass = 'mt-20';
export const headingTitleClass = 'm-0 text-[1.75rem] font-extrabold leading-[1.16] tracking-[-0.03em] text-slate-950 md:text-[2rem] xl:text-[2.25rem]';
export const metaCardClass = 'theme-block rounded-[20px] border border-slate-200 bg-white p-4';
export const buttonBaseClass =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition duration-200';
export const projectImageItemClass = `${glassCardClass} p-5`;
export const projectImageGroupClass = `${glassCardClass} p-5`;
export const sectionKickerClass = 'block text-[14px] font-bold uppercase tracking-[0.14em] text-slate-500';
export const leadTextClass = 'text-[16px] leading-[1.9] text-slate-700';
export const detailGridThreeClass = 'grid gap-5 lg:grid-cols-2 xl:grid-cols-3';
export const detailGridTwoClass = 'grid gap-5 xl:grid-cols-2';
export const detailSectionClass = 'mt-10 border-t border-slate-900/10 pt-8';
export const detailTitleBarClass =
  'mb-6 inline-flex min-h-9 items-center rounded-full border border-sky-900/10 bg-sky-50 px-4 text-[14px] font-bold uppercase tracking-[0.14em] text-sky-900';
export const detailBaseCardClass = `${glassCardClass} rounded-[24px] p-5 md:p-6`;
export const detailLabelClass = 'mb-3 inline-flex items-center rounded-full bg-stone-100 px-3 py-1.5 text-[14px] font-bold uppercase tracking-[0.12em] text-slate-600';
export const diagramFigureClass = `${glassCardClass} overflow-hidden rounded-[24px] p-4 md:p-5`;
export const heroFigureClass = 'theme-block overflow-hidden rounded-[24px] border border-slate-900/12 bg-white p-3 md:p-4';

export const cx = cn;

export function flowSteps(steps) {
  return steps.flatMap((step, index) => {
    if (index === steps.length - 1) return [{ type: 'step', value: step }];
    return [
      { type: 'step', value: step },
      { type: 'arrow', value: '→' },
    ];
  });
}

export function SurfaceCard({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Card as={Component} variant="default" className={cx(className)} {...props}>
      {children}
    </Card>
  );
}

export function SoftCard({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Card as={Component} variant="soft" className={cx(className)} {...props}>
      {children}
    </Card>
  );
}

export function Kicker({ as: Component = 'span', className = '', children, ...props }) {
  return (
    <Component className={cx(kickerClass, className)} {...props}>
      {children}
    </Component>
  );
}

export function AppButton({
  as: Component = 'button',
  variant = 'button',
  active = false,
  className = '',
  children,
  ...props
}) {
  const componentProps =
    Component === 'button'
      ? { type: 'button', ...props }
      : props;

  const resolvedVariant =
    variant === 'button' ? 'default' : variant === 'plain' ? 'ghost' : variant;

  return (
    <Button
      asChild={Component !== 'button'}
      variant={resolvedVariant}
      active={active}
      className={cx(variant === 'button' && buttonBaseClass, className)}
      {...componentProps}
    >
      {Component !== 'button' ? <Component {...componentProps}>{children}</Component> : children}
    </Button>
  );
}

export function HeaderTab({ active = false, className = '', children, ...props }) {
  return (
    <AppButton variant="nav" active={active} className={className} {...props}>
      {children}
    </AppButton>
  );
}

export function SectionBadge({ className = '', children }) {
  return (
    <Badge variant="section" className={cx(detailTitleBarClass, className)}>
      {children}
    </Badge>
  );
}

export function SectionHeading({ kicker, title, description }) {
  return (
    <div className="mb-7 flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between xl:gap-8">
      <div>
        {kicker ? (
          <Kicker as="div" className={sectionKickerClass}>
            {kicker}
          </Kicker>
        ) : null}
        <h2 className={`${headingTitleClass} mt-2`}>{title}</h2>
      </div>
      {description ? <p className={bodyTextClass}>{description}</p> : null}
    </div>
  );
}

export function DetailSection({ title, children, className = '' }) {
  return (
    <section className={`${detailSectionClass} ${className}`.trim()}>
      <SectionBadge>{title}</SectionBadge>
      {children}
    </section>
  );
}

export function MetaItem({ label, value }) {
  return (
    <SurfaceCard className={metaCardClass}>
      <span className={sectionKickerClass}>{label}</span>
      <strong className="mt-2 block text-[16px] font-semibold leading-[1.75] text-slate-950">{value}</strong>
    </SurfaceCard>
  );
}

export function FlowCard({ label, steps }) {
  return (
    <article className={detailBaseCardClass}>
      <span className={detailLabelClass}>{label}</span>
      <div className="flex flex-wrap items-center gap-2.5">
        {flowSteps(steps).map((item, index) =>
          item.type === 'step' ? (
            <span
              className="inline-flex min-h-11 items-center rounded-full border border-slate-900/8 bg-stone-100 px-4 text-[14px] font-semibold text-slate-700"
              key={`${label}-${item.value}-${index}`}
            >
              {item.value}
            </span>
          ) : (
            <span className="text-[18px] font-bold text-emerald-800" key={`${label}-arrow-${index}`}>
              {item.value}
            </span>
          ),
        )}
      </div>
    </article>
  );
}
