import { Float, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

const MONOLITHS = [
  { pos: [-2.8, 0.5, -1.2], args: [1.7, 2.3, 1.5], rot: [0.25, 0.4, 0.1] },
  { pos: [2.7, -0.35, -1.0], args: [1.9, 1.9, 1.7], rot: [-0.2, -0.5, 0.15] },
  { pos: [0.1, 1.2, -2.1], args: [1.3, 1.3, 1.3], rot: [0.4, 0.3, -0.2] },
];

/**
 * Section 2 backdrop: matte-black #0A0A0A geometric cubes over cobalt canvas.
 */
export default function MonolithScene() {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const step = Math.min(1, delta * 3.5);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.pointer.x * 0.22, step);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -state.pointer.y * 0.14, step);
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 4]} intensity={1.8} color="#FFFFFF" />
      <directionalLight position={[-5, -3, 2]} intensity={1.1} color="#93C5FD" />
      <pointLight position={[0, 2, 3]} intensity={1.4} color="#FF4D1A" />

      <group ref={groupRef}>
        {MONOLITHS.map((m, idx) => (
          <Float key={idx} speed={1.1 + idx * 0.2} rotationIntensity={0.4} floatIntensity={0.5}>
            <RoundedBox args={m.args} position={m.pos} rotation={m.rot} radius={0.14} smoothness={4}>
              <meshStandardMaterial color="#0A0A0A" roughness={0.38} metalness={0.28} />
            </RoundedBox>
          </Float>
        ))}
      </group>
    </>
  );
}
