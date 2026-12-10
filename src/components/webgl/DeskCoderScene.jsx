import { Edges, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  getBlueprintDraftTexture,
  getCarbonMatteBump,
  getPaperGrainBump,
} from '../../utils/webglTextures.js';

/**
 * Section 3 centerpiece: oversized isometric 3D developer desk strictly in Paper, Ink & Cobalt.
 */
export default function DeskCoderScene() {
  const rootRef = useRef(null);
  const paperBump = useMemo(() => getPaperGrainBump(), []);
  const carbonBump = useMemo(() => getCarbonMatteBump(), []);
  const blueprintMap = useMemo(() => getBlueprintDraftTexture(), []);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const step = Math.min(1, delta * 4.5);
    const t = state.clock.elapsedTime;
    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, -0.32 + state.pointer.x * 0.24, step);
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0.24 - state.pointer.y * 0.12, step);
    rootRef.current.position.y = -0.18 + Math.sin(t * 1.2) * 0.06;
  });

  return (
    <>
      <ambientLight intensity={1.0} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#FAF7F1" />
      <pointLight position={[0, 0.8, 1.8]} intensity={1.4} color="#0047FF" />

      <group ref={rootRef} position={[1.18, -0.18, 0]} rotation={[0.24, -0.32, 0]} scale={1.08}>
        <RoundedBox args={[2.35, 0.13, 1.32]} radius={0.04} smoothness={3} position={[0, -0.35, 0]}>
          <meshStandardMaterial color="#F2ECE1" roughness={0.76} bumpMap={paperBump} bumpScale={0.025} />
          <Edges threshold={15} color="#111216" />
        </RoundedBox>
        {[[-0.95, -0.82, 0.48], [0.95, -0.82, 0.48], [-0.95, -0.82, -0.48], [0.95, -0.82, -0.48]].map((p, i) => (
          <mesh key={i} position={p}>
            <boxGeometry args={[0.1, 0.9, 0.1]} />
            <meshStandardMaterial color="#111216" roughness={0.8} bumpMap={carbonBump} bumpScale={0.03} />
          </mesh>
        ))}

        <RoundedBox args={[1.2, 0.76, 0.09]} radius={0.04} smoothness={3} position={[0, 0.24, -0.28]}>
          <meshStandardMaterial color="#111216" roughness={0.75} bumpMap={carbonBump} bumpScale={0.03} />
          <Edges threshold={15} color="#F2ECE1" />
        </RoundedBox>
        <mesh position={[0, 0.24, -0.23]}>
          <planeGeometry args={[1.04, 0.6]} />
          <meshStandardMaterial map={blueprintMap} emissive="#0047FF" emissiveIntensity={0.35} roughness={0.4} />
        </mesh>

        <RoundedBox args={[0.78, 0.055, 0.27]} radius={0.02} position={[0, -0.25, 0.16]}>
          <meshStandardMaterial color="#111216" roughness={0.72} bumpMap={carbonBump} bumpScale={0.02} />
        </RoundedBox>
        <mesh position={[0.78, -0.18, 0.18]}>
          <cylinderGeometry args={[0.105, 0.095, 0.22, 16]} />
          <meshStandardMaterial color="#0047FF" roughness={0.55} bumpMap={paperBump} bumpScale={0.015} />
        </mesh>

        <RoundedBox args={[0.64, 0.74, 0.46]} radius={0.14} position={[0, 0.08, 0.62]}>
          <meshStandardMaterial color="#0047FF" roughness={0.6} bumpMap={paperBump} bumpScale={0.02} />
          <Edges threshold={15} color="#111216" />
        </RoundedBox>
        <RoundedBox args={[0.52, 0.48, 0.45]} radius={0.16} position={[0, 0.74, 0.58]}>
          <meshStandardMaterial color="#F2ECE1" roughness={0.74} bumpMap={paperBump} bumpScale={0.024} />
          <Edges threshold={15} color="#111216" />
        </RoundedBox>
      </group>
    </>
  );
}
