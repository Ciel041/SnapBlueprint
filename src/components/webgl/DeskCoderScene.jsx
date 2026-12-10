import { Edges, Float, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

/**
 * Section 3 centerpiece: isometric 3D developer coding at a white desk.
 */
export default function DeskCoderScene() {
  const rootRef = useRef(null);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const step = Math.min(1, delta * 4);
    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, -0.32 + state.pointer.x * 0.24, step);
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0.24 - state.pointer.y * 0.12, step);
  });

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 5]} intensity={1.3} color="#FFFFFF" />
      <pointLight position={[0, 0.8, 1.5]} intensity={1.2} color="#60A5FA" />

      <group ref={rootRef} position={[1.1, -0.25, 0]} rotation={[0.24, -0.32, 0]} scale={0.95}>
        <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.45}>
          {/* White Desk */}
          <RoundedBox args={[2.3, 0.12, 1.3]} radius={0.04} smoothness={3} position={[0, -0.35, 0]}>
            <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
            <Edges threshold={15} color="#0A0A0A" />
          </RoundedBox>
          {[[-0.95, -0.82, 0.48], [0.95, -0.82, 0.48], [-0.95, -0.82, -0.48], [0.95, -0.82, -0.48]].map((p, i) => (
            <mesh key={i} position={p}>
              <boxGeometry args={[0.1, 0.9, 0.1]} />
              <meshStandardMaterial color="#0A0A0A" roughness={0.5} />
            </mesh>
          ))}

          {/* Monitor & Screen */}
          <RoundedBox args={[1.15, 0.72, 0.08]} radius={0.04} smoothness={3} position={[0, 0.24, -0.28]}>
            <meshStandardMaterial color="#0A0A0A" roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0.24, -0.23]}>
            <planeGeometry args={[1.0, 0.56]} />
            <meshStandardMaterial color="#0055FF" emissive="#0055FF" emissiveIntensity={0.45} />
          </mesh>

          {/* Keyboard & Orange Mug */}
          <RoundedBox args={[0.75, 0.05, 0.26]} radius={0.02} position={[0, -0.26, 0.15]}>
            <meshStandardMaterial color="#F7F3EA" roughness={0.4} />
          </RoundedBox>
          <mesh position={[0.76, -0.18, 0.18]}>
            <cylinderGeometry args={[0.1, 0.09, 0.22, 18]} />
            <meshStandardMaterial color="#FF4D1A" roughness={0.35} />
          </mesh>

          {/* Stylized Coder Figure */}
          <RoundedBox args={[0.62, 0.72, 0.44]} radius={0.14} position={[0, 0.08, 0.62]}>
            <meshStandardMaterial color="#0A0A0A" roughness={0.45} />
          </RoundedBox>
          <RoundedBox args={[0.5, 0.46, 0.44]} radius={0.16} position={[0, 0.72, 0.58]}>
            <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
            <Edges threshold={15} color="#0A0A0A" />
          </RoundedBox>
        </Float>
      </group>
    </>
  );
}
