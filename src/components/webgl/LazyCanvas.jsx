import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState } from 'react';
import WebGLErrorBoundary, { useReducedMotionPref } from './WebGLErrorBoundary.jsx';

/**
 * Shared R3F Canvas wrapper with ErrorBoundary, Suspense, dpr cap, and viewport pause.
 */
export default function LazyCanvas({
  camera = { position: [0, 0, 6.5], fov: 40 },
  ambientMotion = true,
  interactive = false,
  fallback = null,
  children,
}) {
  const reducedMotion = useReducedMotionPref();
  const hostRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver !== 'function') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { rootMargin: '200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (reducedMotion) {
    return fallback;
  }

  const eventTarget = !interactive && typeof document !== 'undefined' ? document.body : undefined;

  return (
    <div ref={hostRef} style={{ width: '100%', height: '100%' }}>
      <WebGLErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={inView && ambientMotion ? 'always' : 'demand'}
            camera={camera}
            gl={{ alpha: true, antialias: true }}
            eventSource={eventTarget}
            eventPrefix={interactive ? undefined : 'client'}
            style={{ width: '100%', height: '100%', pointerEvents: interactive ? 'auto' : 'none' }}
          >
            {children}
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
