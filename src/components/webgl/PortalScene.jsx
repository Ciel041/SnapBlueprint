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
 * Section 4 portal: oversized matte-carbon double doors framing a glowing Cobalt Blueprint threshold.
 */
export default function PortalScene() {
  const rigRef = useRef(null);
  const carbonBump = useMemo(() => getCarbonMatteBump(), []);
  const paperBump = useMemo(() => getPaperGrainBump(), []);
  const blueprintMap = useMemo(() => getBlueprintDraftTexture(), []);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const step = Math.min(1, delta * 4);
    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, state.pointer.x * 0.22, step);
    rigRef.current.position.x = THREE.MathUtils.lerp(rigRef.current.position.x, state.pointer.x * 0.26, step);
    rigRef.current.position.y = THREE.MathUtils.lerp(rigRef.current.position.y, -0.22 + state.pointer.y * 0.12, step);
  });

  return (
    <>
      <ambientLight intensity={1.0} />
      <directionalLight position={[4, 6, 5]} intensity={1.35} color="#FAF7F1" />
      <pointLight position={[0, 0.45, 0.55]} intensity={2.2} color="#0047FF" />

      <group ref={rigRef} position={[0, -0.22, 0]} scale={1.08}>
        <mesh position={[0, 0.35, -0.25]}>
          <planeGeometry args={[1.68, 2.58]} />
          <meshStandardMaterial
            map={blueprintMap}
            emissive="#0047FF"
            emissiveIntensity={0.82}
            roughness={0.45}
          />
        </mesh>

        <RoundedBox args={[0.28, 2.8, 0.36]} radius={0.04} position={[-0.96, 0.35, -0.2]}>
          <meshStandardMaterial color="#111216" roughness={0.82} metalness={0.12} bumpMap={carbonBump} bumpScale={0.04} />
        </RoundedBox>
        <RoundedBox args={[0.28, 2.8, 0.36]} radius={0.04} position={[0.96, 0.35, -0.2]}>
          <meshStandardMaterial color="#111216" roughness={0.82} metalness={0.12} bumpMap={carbonBump} bumpScale={0.04} />
        </RoundedBox>
        <RoundedBox args={[2.2, 0.28, 0.36]} radius={0.04} position={[0, 1.7, -0.2]}>
          <meshStandardMaterial color="#111216" roughness={0.82} metalness={0.12} bumpMap={carbonBump} bumpScale={0.04} />
        </RoundedBox>

        <RoundedBox args={[0.88, 2.54, 0.11]} radius={0.03} position={[-1.24, 0.35, 0.26]} rotation={[0, -0.78, 0]}>
          <meshStandardMaterial color="#111216" roughness={0.78} metalness={0.14} bumpMap={carbonBump} bumpScale={0.035} />
          <Edges threshold={18} color="#F2ECE1" />
        </RoundedBox>
        <RoundedBox args={[0.88, 2.54, 0.11]} radius={0.03} position={[1.24, 0.35, 0.26]} rotation={[0, 0.78, 0]}>
          <meshStandardMaterial color="#111216" roughness={0.78} metalness={0.14} bumpMap={carbonBump} bumpScale={0.035} />
          <Edges threshold={18} color="#F2ECE1" />
        </RoundedBox>

        <group position={[0, -0.58, 0.76]}>
          <RoundedBox args={[0.34, 0.46, 0.25]} radius={0.08}>
            <meshStandardMaterial color="#111216" roughness={0.78} bumpMap={carbonBump} bumpScale={0.03} />
          </RoundedBox>
          <mesh position={[0, 0.4, 0]}>
            <sphereGeometry args={[0.16, 18, 18]} />
            <meshStandardMaterial color="#0047FF" roughness={0.52} bumpMap={paperBump} bumpScale={0.018} />
          </mesh>
        </group>
      </group>

      <mesh position={[0, -1.32, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.75, 0.9, 1]}>
        <circleGeometry args={[1.1, 24]} />
        <meshBasicMaterial color="#111216" transparent opacity={0.14} />
      </mesh>
    </>
  );
}
