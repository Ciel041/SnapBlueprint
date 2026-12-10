import { Canvas } from '@react-three/fiber';
import { lazy, Suspense } from 'react';
import WebGLErrorBoundary, { useReducedMotionPref } from './WebGLErrorBoundary.jsx';

const BlueprintSceneObjects = lazy(() => import('./BlueprintSceneObjects.jsx'));

const MARKS = [
  { x: '3%', y: '7%' },
  { x: '97%', y: '7%' },
  { x: '3%', y: '93%' },
  { x: '97%', y: '93%' },
];

/**
 * Hybrid WebGL backdrop + 2D SVG blueprint drafting line-art overlay.
 * Optional `splineUrl` slot is reserved for replacing BlueprintSceneObjects
 * with `@splinetool/react-spline` (<Spline scene={splineUrl} />) later.
 */
export default function HybridWebGLStage({ variant = 'login', splineUrl = '' }) {
  const reducedMotion = useReducedMotionPref();
  const eventTarget = typeof document !== 'undefined' ? document.body : undefined;

  return (
    <>
      {!reducedMotion && (
        <div className="webgl-backdrop-layer" aria-hidden="true">
          <WebGLErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              {splineUrl ? (
                // Future Spline drop-in slot: <Spline scene={splineUrl} />
                null
              ) : (
                <Canvas
                  dpr={[1, 1.25]}
                  camera={{ position: [0, 0, 7], fov: 38 }}
                  gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', stencil: false }}
                  eventSource={eventTarget}
                  eventPrefix="client"
                >
                  <BlueprintSceneObjects variant={variant} />
                </Canvas>
              )}
            </Suspense>
          </WebGLErrorBoundary>
        </div>
      )}

      <div className="blueprint-2d-overlay" aria-hidden="true">
        <svg className="blueprint-2d-overlay__svg" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="2%"
            y="5%"
            width="96%"
            height="90%"
            fill="none"
            stroke="rgba(17, 18, 22, 0.14)"
            strokeWidth="1"
            strokeDasharray="4 6"
            strokeOpacity="0.6"
          />
          {MARKS.map(({ x, y }) => (
            <svg key={`${x}-${y}`} x={x} y={y} width="16" height="16" viewBox="-8 -8 16 16" overflow="visible">
              <line x1="-6" y1="0" x2="6" y2="0" stroke="rgba(17, 18, 22, 0.28)" strokeWidth="1.2" />
              <line x1="0" y1="-6" x2="0" y2="6" stroke="rgba(17, 18, 22, 0.28)" strokeWidth="1.2" />
            </svg>
          ))}
        </svg>
      </div>
    </>
  );
}
