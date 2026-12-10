import { Edges } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Layers, ListChecks, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { getPaperGrainBump } from '../../utils/webglTextures.js';
import WebGLErrorBoundary, { useReducedMotionPref } from './WebGLErrorBoundary.jsx';

function OrbPolyhedron({ hovered, open }) {
  const meshRef = useRef(null);
  const speedRef = useRef(0.7);
  const paperBump = useMemo(() => getPaperGrainBump(), []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const targetSpeed = hovered || open ? 2.2 : 0.7;
    speedRef.current = THREE.MathUtils.lerp(speedRef.current, targetSpeed, Math.min(1, delta * 5));
    meshRef.current.rotation.y += delta * speedRef.current;
    meshRef.current.rotation.x += delta * speedRef.current * 0.45;
    const targetScale = hovered || open ? 1.12 : 1;
    const nextScale = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, Math.min(1, delta * 6));
    meshRef.current.scale.setScalar(nextScale);
  });

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 4]} intensity={1.3} color="#FAF7F1" />
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.94, 0]} />
        <meshStandardMaterial color="#F2ECE1" roughness={0.74} metalness={0.04} bumpMap={paperBump} bumpScale={0.025} />
        <Edges threshold={1} color="#0047FF" />
      </mesh>
    </>
  );
}

/**
 * Tactile bottom-right 3D menu orb expanding into a 2D quick-action pill menu.
 */
export default function Interactive3DMenuOrb({ onSnapScreenshot, onOpenFollowUps, onResetFilters }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const dockRef = useRef(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (!open) return undefined;
    const onOutside = (e) => { if (dockRef.current && !dockRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const actions = [
    { label: 'Snap a Screenshot', icon: Camera, onClick: onSnapScreenshot },
    { label: 'My Follow-Up List', icon: ListChecks, onClick: onOpenFollowUps },
    { label: 'Reset Filters', icon: RotateCcw, onClick: onResetFilters },
  ];

  return (
    <div className="sb-orb-dock" ref={dockRef}>
      <AnimatePresence>
        {open && (
          <motion.div
            className="sb-orb-menu"
            role="menu"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
          >
            {actions.map(({ label, icon: Icon, onClick }) => (
              <button
                key={label}
                type="button"
                role="menuitem"
                className="sb-orb-pill"
                onClick={() => {
                  setOpen(false);
                  onClick?.();
                }}
              >
                <Icon size={15} style={{ color: 'var(--accent-primary)' }} />
                <span>{label}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="sb-orb-trigger"
        onClick={() => setOpen((prev) => !prev)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Quick actions 3D menu"
      >
        {reducedMotion ? (
          <Layers size={24} style={{ color: 'var(--accent-primary)' }} />
        ) : (
          <WebGLErrorBoundary fallback={<Layers size={24} style={{ color: 'var(--accent-primary)' }} />}>
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0, 3.2], fov: 40 }}
              gl={{ alpha: true, antialias: true }}
              style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
            >
              <OrbPolyhedron hovered={hovered} open={open} />
            </Canvas>
          </WebGLErrorBoundary>
        )}
      </button>
    </div>
  );
}
