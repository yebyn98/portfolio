import { contact, footerText } from '../lib/site.js';

const frameBase =
  'mx-auto box-border overflow-hidden bg-white text-slate-900';

const fixedFrame = 'w-[1600px] h-[900px] min-h-[900px] max-w-none';

export function SlideFrame({ children, rows = '18px_42px_minmax(0,1fr)_34px', className = '' }) {
  return (
    <section
      data-single-slide={typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('slide') ? 'true' : 'false'}
      className={`${frameBase} ${fixedFrame} grid ${className}`}
      style={{ padding: '26px 26px 22px', gridTemplateRows: rows.replaceAll('_', ' ') }}
    >
      {children}
    </section>
  );
}

export function Header({ right }) {
  return (
    <header className="flex h-[18px] flex-nowrap items-start justify-between gap-3 border-b border-slate-300 pb-1 text-[11px] leading-none tracking-[-0.01em] text-slate-500">
      <span>PORTFOLIO</span>
      <span className="shrink-0 text-right">{right}</span>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-300 pt-2 text-[11px] leading-[1.5] tracking-[-0.01em] text-slate-500">
      <div>{contact}</div>
      <div className="min-w-0 text-right break-all">{footerText}</div>
    </footer>
  );
}

export function CoverFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-300 pt-2 text-[11px] leading-[1.5] tracking-[-0.01em] text-slate-500">
      <div>{contact}</div>
      <div className="flex min-w-0 items-center gap-3">
        <span className="break-all">{footerText}</span>
      </div>
    </footer>
  );
}

export function TitleBar({ tone = 'dark', children }) {
  const toneClass =
    tone === 'accent'
      ? 'bg-blue-100 text-blue-950'
      : 'bg-slate-800 text-slate-50';

  return (
    <div className={`mt-2 flex min-h-[42px] items-center rounded-[18px] px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] ${toneClass}`}>
      {children}
    </div>
  );
}

export function Divider() {
  return <div className="h-px w-full bg-slate-300" />;
}

export function Pill({ children }) {
  return (
    <span className="inline-flex w-fit items-center justify-center rounded-full bg-blue-100 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.04em] text-blue-900">
      {children}
    </span>
  );
}

export function BulletBox({ variant = 'dark', items, compact = false, className = '', itemClassName = '' }) {
  const toneClass =
    variant === 'light'
      ? 'bg-blue-50 text-slate-800'
      : 'bg-slate-800 text-slate-50';
  const containerClass = compact ? 'px-3 py-2' : 'px-4 py-3';
  const itemClass = compact ? 'text-[14px] leading-[1.55]' : 'text-[15px] leading-[1.65]';

  return (
    <div className={`flex min-w-0 flex-col gap-1.5 rounded-2xl font-semibold ${toneClass} ${containerClass} ${className}`}>
      {items.map((item) => (
        <span key={item} className={`min-w-0 break-words whitespace-normal ${itemClass} ${itemClassName}`}>
          {item}
        </span>
      ))}
    </div>
  );
}

export function Card({ children, family = 'corporate', className = '' }) {
  const toneClass =
    family === 'consumer'
      ? 'rounded-[22px] border border-slate-200 bg-white'
      : 'rounded-2xl border border-slate-300/90 bg-white';

  return <div className={`${toneClass} ${className}`}>{children}</div>;
}

export function ImageCard({
  label,
  src,
  alt,
  description = '',
  family = 'corporate',
  ratio = '16 / 9',
  objectFit = 'contain',
  className = '',
  labelClassName = '',
  descriptionClassName = '',
}) {
  return (
    <figure className={`m-0 flex min-h-0 min-w-0 flex-1 basis-0 flex-col gap-1.5 overflow-hidden rounded-2xl border border-slate-300/80 bg-white p-3 ${className}`}>
      <span className={`text-[14px] font-extrabold tracking-[0.03em] ${family === 'consumer' ? 'text-blue-900' : 'text-slate-700'} ${labelClassName}`}>
        {label}
      </span>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-1.5" style={{ aspectRatio: ratio }}>
        <img src={src} alt={alt} className="h-full w-full rounded-xl" style={{ objectFit }} />
      </div>
      {description ? (
        <figcaption className={`text-[14px] leading-[1.5] text-slate-600 ${descriptionClassName}`}>
          {description}
        </figcaption>
      ) : null}
    </figure>
  );
}
