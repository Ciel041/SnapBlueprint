import { Edges, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getCarbonMatteBump } from '../../utils/webglTextures.js';

const MONOLITHS = [
  { pos: [-2.85, 0.45, -1.1], args: [1.85, 2.5, 1.6], rot: [0.25, 0.4, 0.1] },
  { pos: [2.75, -0.35, -0.95], args: [2.05, 2.05, 1.8], rot: [-0.2, -0.5, 0.15] },
  { pos: [0.08, 1.2, -2.0], args: [1.45, 1.45, 1.45], rot: [0.4, 0.3, -0.2] },
];

/**
 * Section 2 backdrop: oversized matte-carbon monoliths with physical concrete grain on Cobalt.
 */
export default function MonolithScene() {
  const groupRef = useRef(null);
  const carbonBump = useMemo(() => getCarbonMatteBump(), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const step = Math.min(1, delta * 4);
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.pointer.x * 0.24, step);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -state.pointer.y * 0.14, step);
    groupRef.current.position.y = Math.sin(t * 0.85) * 0.09;
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 6, 4]} intensity={1.85} color="#F2ECE1" />
      <directionalLight position={[-5, -3, 2]} intensity={1.15} color="#0047FF" />
      <pointLight position={[0, 2, 3]} intensity={1.2} color="#F2ECE1" />

      <group ref={groupRef}>
        {MONOLITHS.map((m, idx) => (
          <RoundedBox key={idx} args={m.args} position={m.pos} rotation={m.rot} radius={0.14} smoothness={3}>
            <meshStandardMaterial
              color="#111216"
              roughness={0.82}
              metalness={0.12}
              bumpMap={carbonBump}
              bumpScale={0.045}
            />
            <Edges threshold={18} color="#F2ECE1" />
          </RoundedBox>
        ))}
      </group>
    </>
  );
}
