import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import FocusLens from './bits/FocusLens';

// Keep the native image for lazy loading and sizing. Limit WebGL contexts to nearby shots.
export default function ScreenshotLenses() {
  const [nearby, setNearby] = useState([]);
  useEffect(() => {
    const shots = new Map();
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) shots.get(target).visible = isIntersecting;
      setNearby([...shots.values()].filter(shot => shot.visible));
    }, { rootMargin: '200px' });
    const events = new AbortController();
    function observe(image) {
      if (image.naturalWidth < 300) return;
      const wrapper = document.createElement('span');
      const host = document.createElement('span');
      wrapper.className = 'screenshot';
      image.replaceWith(wrapper);
      wrapper.append(image, host);
      shots.set(image, { image, host, id:shots.size });
      observer.observe(image);
    }
    for (const image of document.querySelectorAll('main .prose img[src^="/images/"], main .post-cover img[src^="/images/"], main img[src="/images/shardlure-dashboard.webp"]')) {
      if (image.closest('a, .focus-lens')) continue;
      if (image.complete) observe(image);
      else image.addEventListener('load', () => observe(image), { once:true, signal:events.signal });
    }
    return () => {
      events.abort();
      observer.disconnect();
      for (const image of shots.keys()) image.parentElement.replaceWith(image);
    };
  }, []);
  return nearby.map(({ image, host, id }) => createPortal(
    <FocusLens src={image.currentSrc} alt={image.alt || 'Screenshot'} width="100%"
      aspectRatio={`${image.naturalWidth} / ${image.naturalHeight}`} radius={8}
      dispersion={0.08} refraction={0.25} diameter={170} />, host, id
  ));
}
