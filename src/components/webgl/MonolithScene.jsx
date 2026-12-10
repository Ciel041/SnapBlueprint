import { RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

const MONOLITHS = [
  { pos: [-2.8, 0.45, -1.2], args: [1.65, 2.2, 1.45], rot: [0.25, 0.4, 0.1] },
  { pos: [2.7, -0.35, -1.0], args: [1.85, 1.85, 1.65], rot: [-0.2, -0.5, 0.15] },
  { pos: [0.1, 1.15, -2.1], args: [1.25, 1.25, 1.25], rot: [0.4, 0.3, -0.2] },
];

/**
 * Section 2 backdrop: smooth matte-black monoliths over cobalt canvas.
 */
export default function MonolithScene() {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const step = Math.min(1, delta * 4);
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.pointer.x * 0.22, step);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -state.pointer.y * 0.14, step);
    groupRef.current.position.y = Math.sin(t * 0.9) * 0.08;
  });

  return (
    <>
      <ambientLight intensity={0.48} />
      <directionalLight position={[5, 6, 4]} intensity={1.75} color="#FFFFFF" />
      <directionalLight position={[-5, -3, 2]} intensity={1.1} color="#93C5FD" />
      <pointLight position={[0, 2, 3]} intensity={1.3} color="#FF4D1A" />

      <group ref={groupRef}>
        {MONOLITHS.map((m, idx) => (
          <RoundedBox key={idx} args={m.args} position={m.pos} rotation={m.rot} radius={0.14} smoothness={3}>
            <meshStandardMaterial color="#0A0A0A" roughness={0.38} metalness={0.28} />
          </RoundedBox>
        ))}
      </group>
    </>
  );
}
