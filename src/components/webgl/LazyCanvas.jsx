import { Canvas } from '@react-three/fiber';
import { memo, Suspense, useEffect, useRef, useState } from 'react';
import WebGLErrorBoundary, { useReducedMotionPref } from './WebGLErrorBoundary.jsx';

/**
 * High-performance R3F Canvas wrapper: lazy-mounts below-fold scenes, pauses offscreen
 * rendering via frameloop="demand", caps DPR, and honors prefers-reduced-motion.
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

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver !== 'function') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        if (visible) setMounted(true);
      },
      { rootMargin: '280px 0px' },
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
      {mounted ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              dpr={[1, 1.25]}
              frameloop={inView && ambientMotion ? 'always' : 'demand'}
              camera={camera}
              gl={{
                alpha: true,
                antialias: true,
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
