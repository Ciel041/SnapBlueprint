import { ContactShadows, Edges, Float, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function BuilderFigure({ position, visorColor, accentColor, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <RoundedBox args={[0.72, 0.84, 0.56]} radius={0.14} smoothness={4} position={[0, -0.42, 0]}>
        <meshStandardMaterial color="#FFFFFF" roughness={0.45} metalness={0.05} />
        <Edges threshold={15} color="#0A0A0A" />
      </RoundedBox>
      <RoundedBox args={[0.66, 0.58, 0.54]} radius={0.16} smoothness={4} position={[0, 0.36, 0]}>
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} metalness={0.05} />
        <Edges threshold={15} color="#0A0A0A" />
      </RoundedBox>
      <RoundedBox args={[0.46, 0.2, 0.08]} radius={0.05} smoothness={3} position={[0, 0.38, 0.27]}>
        <meshStandardMaterial color={visorColor} roughness={0.25} metalness={0.15} />
      </RoundedBox>
      <RoundedBox args={[0.26, 0.14, 0.1]} radius={0.04} smoothness={3} position={[0, -0.34, 0.28]}>
        <meshStandardMaterial color={accentColor} roughness={0.35} />
      </RoundedBox>
    </group>
  );
}

/**
 * Section 1 centerpiece: studio-lit 3D builder duo & floating UI slab tracking cursor.
 */
export default function HeroCenterpieceScene() {
  const rootRef = useRef(null);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const step = Math.min(1, delta * 4.5);
    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, state.pointer.x * 0.28, step);
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, -state.pointer.y * 0.16, step);
  });

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 6, 5]} intensity={1.25} color="#FFFFFF" />
      <directionalLight position={[-4, 2, 3]} intensity={0.6} color="#DBEAFE" />

      <group ref={rootRef} position={[0, -0.1, 0]}>
        <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.45}>
          <BuilderFigure position={[-0.78, 0.08, 0.15]} visorColor="#0055FF" accentColor="#0A0A0A" />
          <BuilderFigure position={[0.78, -0.04, 0.25]} visorColor="#FF4D1A" accentColor="#0055FF" scale={0.94} />
        </Float>

        <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.55}>
          <group position={[0, 0.95, 0.55]} rotation={[0.1, -0.15, 0.03]}>
            <RoundedBox args={[1.35, 0.72, 0.08]} radius={0.08} smoothness={3}>
              <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
              <Edges threshold={15} color="#0A0A0A" />
            </RoundedBox>
            <RoundedBox args={[1.15, 0.12, 0.04]} radius={0.03} smoothness={2} position={[0, 0.2, 0.04]}>
              <meshStandardMaterial color="#0055FF" roughness={0.3} />
            </RoundedBox>
          </group>
        </Float>
      </group>

      <ContactShadows position={[0, -1.35, 0]} opacity={0.2} scale={8} blur={2.4} far={3} frames={1} color="#0A0A0A" />
    </>
  );
}
