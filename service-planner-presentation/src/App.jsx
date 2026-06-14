import { useEffect } from 'react';
import { renderSlides } from './data/slides.jsx';

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const selected = params.get('slide');
  const slides = renderSlides();
  const visibleSlides = selected ? slides.filter((_, index) => String(index + 1) === selected) : slides;

  useEffect(() => {
    if (selected) {
      document.body.dataset.singleSlide = 'true';
      document.documentElement.dataset.singleSlide = 'true';
    } else {
      delete document.body.dataset.singleSlide;
      delete document.documentElement.dataset.singleSlide;
    }

    return () => {
      delete document.body.dataset.singleSlide;
      delete document.documentElement.dataset.singleSlide;
    };
  }, [selected]);

  return (
    <main className={selected ? 'deck' : 'deck flex flex-col items-center gap-6 py-6'}>
      {visibleSlides}
    </main>
  );
}
