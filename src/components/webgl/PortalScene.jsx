import { ContactShadows, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

/**
 * Section 4 portal: matte-black double doors framing a glowing white threshold + figure.
 */
export default function PortalScene() {
  const rigRef = useRef(null);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const step = Math.min(1, delta * 3.8);
    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, state.pointer.x * 0.2, step);
    rigRef.current.position.x = THREE.MathUtils.lerp(rigRef.current.position.x, state.pointer.x * 0.28, step);
    rigRef.current.position.y = THREE.MathUtils.lerp(rigRef.current.position.y, -0.25 + state.pointer.y * 0.14, step);
  });

  return (
    <>
      <ambientLight intensity={1.0} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#FFFFFF" />
      <pointLight position={[0, 0.4, 0.4]} intensity={2.2} color="#FFFFFF" />

      <group ref={rigRef} position={[0, -0.25, 0]}>
        {/* Glowing White Portal Interior */}
        <mesh position={[0, 0.35, -0.25]}>
          <planeGeometry args={[1.65, 2.55]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={1.2} />
        </mesh>

        {/* Outer Black Portal Frame */}
        <RoundedBox args={[0.26, 2.75, 0.34]} radius={0.04} position={[-0.95, 0.35, -0.2]}>
          <meshStandardMaterial color="#0A0A0A" roughness={0.45} metalness={0.18} />
        </RoundedBox>
        <RoundedBox args={[0.26, 2.75, 0.34]} radius={0.04} position={[0.95, 0.35, -0.2]}>
          <meshStandardMaterial color="#0A0A0A" roughness={0.45} metalness={0.18} />
        </RoundedBox>
        <RoundedBox args={[2.16, 0.26, 0.34]} radius={0.04} position={[0, 1.68, -0.2]}>
          <meshStandardMaterial color="#0A0A0A" roughness={0.45} metalness={0.18} />
        </RoundedBox>

        {/* Open Double Doors */}
        <RoundedBox args={[0.85, 2.5, 0.1]} radius={0.03} position={[-1.22, 0.35, 0.25]} rotation={[0, -0.78, 0]}>
          <meshStandardMaterial color="#0A0A0A" roughness={0.4} metalness={0.2} />
        </RoundedBox>
        <RoundedBox args={[0.85, 2.5, 0.1]} radius={0.03} position={[1.22, 0.35, 0.25]} rotation={[0, 0.78, 0]}>
          <meshStandardMaterial color="#0A0A0A" roughness={0.4} metalness={0.2} />
        </RoundedBox>

        {/* Small Threshold Figure Looking Inside */}
        <group position={[0, -0.58, 0.72]}>
          <RoundedBox args={[0.32, 0.44, 0.24]} radius={0.08} position={[0, 0, 0]}>
            <meshStandardMaterial color="#0A0A0A" roughness={0.45} />
          </RoundedBox>
          <mesh position={[0, 0.38, 0]}>
            <sphereGeometry args={[0.15, 20, 20]} />
            <meshStandardMaterial color="#FF4D1A" roughness={0.35} />
          </mesh>
        </group>
      </group>

      <ContactShadows position={[0, -1.25, 0]} opacity={0.22} scale={8} blur={2.4} far={3} frames={1} color="#0A0A0A" />
    </>
  );
}
