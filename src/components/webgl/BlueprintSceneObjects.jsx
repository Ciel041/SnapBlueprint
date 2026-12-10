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
 * Lightweight studio-lit 3D tactile paper slabs, Blueprint Prism, and ink nodes (3-color).
 */
export default function BlueprintSceneObjects({ variant = 'login' }) {
  const rootRef = useRef(null);
  const prismRef = useRef(null);
  const isHero = variant === 'hero';
  const paperBump = useMemo(() => getPaperGrainBump(), []);
  const carbonBump = useMemo(() => getCarbonMatteBump(), []);
  const blueprintMap = useMemo(() => getBlueprintDraftTexture(), []);

  useFrame((state, delta) => {
    const dt = Math.min(1, delta * 5);
    const t = state.clock.elapsedTime;
    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, state.pointer.x * 0.24, dt);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, -state.pointer.y * 0.15, dt);
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, (isHero ? 1.35 : 0) + state.pointer.x * 0.2, dt);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, (isHero ? 0.05 : 0) + Math.sin(t * 1.2) * 0.07 + state.pointer.y * 0.12, dt);
    }
    if (prismRef.current) {
      prismRef.current.rotation.y = t * 0.45;
      prismRef.current.rotation.x = 0.35 + Math.sin(t * 0.8) * 0.15;
    }
  });

  const slabPos = isHero ? [-0.35, 0.1, -0.35] : [-2.35, 0.15, -0.35];
  const prismPos = isHero ? [1.35, -0.1, 0.3] : [2.3, -0.1, 0.2];

  return (
    <>
      <ambientLight intensity={1.0} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#FAF7F1" />
      <directionalLight position={[-4, -2, 3]} intensity={0.75} color="#0047FF" />

      <group ref={rootRef} scale={isHero ? 0.88 : 1.04}>
        <group position={slabPos} rotation={[0.12, 0.28, -0.06]}>
          <RoundedBox args={[2.5, 1.7, 0.14]} radius={0.1} smoothness={3}>
            <meshStandardMaterial color="#F2ECE1" roughness={0.76} bumpMap={paperBump} bumpScale={0.025} />
            <Edges threshold={15} color="#111216" />
          </RoundedBox>
          <RoundedBox args={[2.1, 1.15, 0.08]} radius={0.08} smoothness={3} position={[0, -0.12, 0.09]}>
            <meshStandardMaterial color="#FAF7F1" roughness={0.74} bumpMap={paperBump} bumpScale={0.02} />
            <Edges threshold={15} color="#111216" />
          </RoundedBox>
          <RoundedBox args={[2.3, 0.14, 0.06]} radius={0.04} smoothness={2} position={[0, 0.68, 0.1]}>
            <meshStandardMaterial color="#0047FF" roughness={0.55} />
          </RoundedBox>
        </group>

        <group ref={prismRef} position={prismPos} rotation={[0.35, -0.45, 0.15]}>
          <RoundedBox args={[1.08, 1.08, 1.08]} radius={0.12} smoothness={3}>
            <meshStandardMaterial map={blueprintMap} roughness={0.48} metalness={0.08} />
            <Edges scale={1.01} threshold={15} color="#111216" />
          </RoundedBox>
        </group>

        <mesh position={[isHero ? -1.4 : -1.25, -1.05, 0.4]}>
          <sphereGeometry args={[0.19, 20, 20]} />
          <meshStandardMaterial color="#0047FF" roughness={0.5} bumpMap={paperBump} bumpScale={0.02} />
        </mesh>

        <RoundedBox args={[0.36, 0.36, 0.36]} radius={0.07} smoothness={3} position={[isHero ? 2.1 : 1.3, 1.1, -0.2]} rotation={[0.4, 0.5, 0.2]}>
          <meshStandardMaterial color="#111216" roughness={0.8} bumpMap={carbonBump} bumpScale={0.03} />
          <Edges threshold={15} color="#F2ECE1" />
        </RoundedBox>
      </group>
    </>
  );
}
