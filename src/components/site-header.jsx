import React from 'react';
import { FiHome, FiMoon, FiSun } from 'react-icons/fi';
import { projects } from '../data/projects';
import { AppButton, HeaderTab } from './portfolio-ui';

export function SiteHeader({ route, onNavigateHome, onOpenProject, theme, onToggleTheme }) {
   return (
      <div className="site-nav sticky top-0 z-50">
         <header className="theme-header border-b border-slate-200 bg-white/92 backdrop-blur-xl">
            <div className="mx-auto flex w-full max-w-[1720px] items-center justify-between gap-5 px-5 py-3 md:px-8 xl:px-14">
               <AppButton
                  variant="plain"
                  className="flex cursor-pointer flex-col items-start gap-1 p-0 text-left"
                  onClick={() => onNavigateHome('home')}
               >
                  <span className="theme-header-strong text-[1rem] font-extrabold tracking-[-0.04em] text-slate-950">
                     YEBYN OK
                  </span>
                  <span className="theme-header-muted text-[14px] font-bold uppercase tracking-[0.16em] text-slate-400">
                     포트폴리오
                  </span>
               </AppButton>
               <div className="flex shrink-0 items-center justify-end gap-2">
                  <AppButton
                     variant="icon"
                     aria-label="홈으로 이동"
                     onClick={() => onNavigateHome('home')}
                  >
                     <FiHome className="h-4 w-4" aria-hidden="true" />
                  </AppButton>
                  <AppButton
                     variant="icon"
                     aria-label={theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'}
                     onClick={onToggleTheme}
                  >
                     {theme === 'light' ? (
                        <FiMoon className="h-4 w-4" aria-hidden="true" />
                     ) : (
                        <FiSun className="h-4 w-4" aria-hidden="true" />
                     )}
                  </AppButton>
               </div>
            </div>
         </header>
         <div className="theme-header border-b border-slate-200 bg-white/92 backdrop-blur-xl">
            <div className="mx-auto flex h-11 w-full max-w-[1720px] items-end gap-4 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:h-12 md:gap-5 md:px-8 xl:px-14">
               {projects.map(project => {
                  const isActive = route.type === 'project' && route.slug === project.slug;
                  return (
                     <HeaderTab
                        key={`nav-${project.slug}`}
                        active={isActive}
                        className="shrink-0"
                        onClick={() => onOpenProject(project.slug)}
                     >
                        {project.title}
                     </HeaderTab>
                  );
               })}
            </div>
         </div>
      </div>
   );
}
