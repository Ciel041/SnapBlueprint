import { Canvas } from '@react-three/fiber';
import { memo, Suspense, useEffect, useRef, useState } from 'react';
import WebGLErrorBoundary, { useReducedMotionPref } from './WebGLErrorBoundary.jsx';

/**
 * Zero-lag R3F Canvas wrapper:
 * - Pauses continuous rendering (`frameloop="demand"`) while scrolling
 * - Never mounts a new WebGL context mid-scroll (waits until scroll settles in view)
 * - Disconnects offscreen body pointer listeners and caps DPR to 1
 */
function LazyCanvas({
  camera = { position: [0, 0, 6.5], fov: 40 },
  ambientMotion = true,
  interactive = false,
  eager = false,
  fallback = null,
  children,
}) {
  const reducedMotion = useReducedMotionPref();
  const hostRef = useRef(null);
  const [inView, setInView] = useState(eager);
  const [mounted, setMounted] = useState(eager);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    let scrollTimer = null;
    const onScroll = () => {
      setIsScrolling(true);
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => setIsScrolling(false), 220);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollTimer) clearTimeout(scrollTimer);
    };
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver !== 'function') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry?.isIntersecting));
      },
      { rootMargin: '40px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inView && !isScrolling && !mounted) {
      setMounted(true);
    }
  }, [inView, isScrolling, mounted]);

  if (reducedMotion) {
    return fallback;
  }

  const eventTarget =
    !interactive && inView && !isScrolling && typeof document !== 'undefined'
      ? document.body
      : undefined;

  return (
    <div ref={hostRef} style={{ width: '100%', height: '100%' }}>
      {mounted ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              dpr={1}
              frameloop={inView && ambientMotion && !isScrolling ? 'always' : 'demand'}
              camera={camera}
              gl={{
                alpha: true,
                antialias: interactive,
                powerPreference: 'high-performance',
                stencil: false,
              }}
              eventSource={eventTarget}
              eventPrefix={interactive ? undefined : 'client'}
              style={{ width: '100%', height: '100%', pointerEvents: interactive ? 'auto' : 'none' }}
            >
              {children}
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

export default memo(LazyCanvas);
