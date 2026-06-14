import React, { useEffect, useMemo, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { projects } from './data/projects';
import { AppButton } from './components/portfolio-ui';
import { HomePage } from './components/home-page';
import { ProjectDetail } from './components/project-detail';
import { SiteHeader } from './components/site-header';

const THEME_STORAGE_KEY = 'portfolio-theme-preference-v2';

function getSystemTheme() {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function parseHash() {
  const hash = window.location.hash.replace(/^#/, '');

  if (!hash || hash === '/' || hash === 'home') {
    return { type: 'home', section: 'home' };
  }

  if (hash.startsWith('/project/')) {
    return { type: 'project', slug: hash.replace('/project/', '') };
  }

  if (hash.startsWith('/section/')) {
    return { type: 'home', section: hash.replace('/section/', '') };
  }

  return { type: 'home', section: 'home' };
}

export default function App() {
  const [route, setRoute] = useState(parseHash());
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const [themePreference, setThemePreference] = useState(() => {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  });

  const resolvedTheme = themePreference || systemTheme;

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.type !== 'home') return;

    const id = route.section || 'home';
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        const nav = document.querySelector('.site-nav');
        const offset = nav ? nav.offsetHeight + 24 : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 30);

    return () => window.clearTimeout(timer);
  }, [route]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event) => setSystemTheme(event.matches ? 'dark' : 'light');

    setSystemTheme(mediaQuery.matches ? 'dark' : 'light');

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', onChange);
      return () => mediaQuery.removeEventListener('change', onChange);
    }

    mediaQuery.addListener(onChange);
    return () => mediaQuery.removeListener(onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;

    if (themePreference) {
      window.localStorage.setItem(THEME_STORAGE_KEY, themePreference);
    } else {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    }
  }, [resolvedTheme, themePreference]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const projectMap = useMemo(
    () => Object.fromEntries(projects.map((project) => [project.slug, project])),
    [],
  );

  const currentProject = route.type === 'project' ? projectMap[route.slug] : null;

  const goHome = (section = 'home') => {
    window.location.hash = `/section/${section}`;
  };

  const goProject = (slug) => {
    window.location.hash = `/project/${slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`app-theme ${themePreference ? `theme-${themePreference}` : 'theme-system'} min-h-screen`}>
      <SiteHeader
        route={route}
        onNavigateHome={goHome}
        onOpenProject={goProject}
        theme={resolvedTheme}
        onToggleTheme={() => setThemePreference((prev) => (prev || systemTheme) === 'light' ? 'dark' : 'light')}
      />
      {currentProject ? (
        <ProjectDetail
          project={currentProject}
          onBackToWork={() => goHome('projects')}
          onOpenProject={goProject}
        />
      ) : (
        <HomePage onOpenProject={goProject} />
      )}
      {showScrollTop ? (
        <div className="pointer-events-none fixed bottom-5 right-5 z-50 md:bottom-8 md:right-8">
          <AppButton
            variant="icon"
            className="pointer-events-auto h-12 w-12 shadow-[0_10px_24px_rgba(15,23,42,0.16)]"
            aria-label="페이지 상단으로 이동"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <FiArrowUp className="h-4 w-4" aria-hidden="true" />
          </AppButton>
        </div>
      ) : null}
    </div>
  );
}
