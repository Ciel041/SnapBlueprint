import { ContactShadows, Edges, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

/**
 * Studio-lit procedural 3D ceramic slabs, frosted Blueprint Prism, and floating nodes.
 */
export default function BlueprintSceneObjects({ variant = 'login' }) {
  const rootRef = useRef(null);
  const isHero = variant === 'hero';

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const step = Math.min(1, delta * 4.5);
    const targetRotY = state.pointer.x * 0.24;
    const targetRotX = -state.pointer.y * 0.16;
    const targetPosX = (isHero ? 1.35 : 0) + state.pointer.x * 0.22;
    const targetPosY = (isHero ? 0.05 : 0) + state.pointer.y * 0.14;

    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, step);
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, step);
    rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetPosX, step);
    rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetPosY, step);
  });

  const slabPos = isHero ? [-0.35, 0.1, -0.35] : [-2.35, 0.15, -0.35];
  const prismPos = isHero ? [1.35, -0.1, 0.3] : [2.3, -0.1, 0.2];

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 5]} intensity={1.15} color="#FFFFFF" />
      <directionalLight position={[-4, -2, 3]} intensity={0.45} color="#DBEAFE" />

      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 4]} scale={[8, 4, 1]} color="#FFFFFF" />
        <Lightformer form="rect" intensity={1.4} position={[-5, 1, 2]} scale={[4, 4, 1]} color="#EFF6FF" />
        <Lightformer form="rect" intensity={1.2} position={[5, -1, 2]} scale={[4, 4, 1]} color="#F8FAFC" />
      </Environment>

      <group ref={rootRef} scale={isHero ? 0.85 : 1}>
        <Float speed={1.2} rotationIntensity={0.22} floatIntensity={0.4}>
          <group position={slabPos} rotation={[0.12, 0.28, -0.06]}>
            <RoundedBox args={[2.5, 1.7, 0.14]} radius={0.1} smoothness={4}>
              <meshStandardMaterial color="#FFFFFF" roughness={0.55} metalness={0.05} />
              <Edges threshold={15} color="#CBD5E1" />
            </RoundedBox>
            <RoundedBox args={[2.1, 1.15, 0.08]} radius={0.08} smoothness={4} position={[0, -0.12, 0.09]}>
              <meshStandardMaterial color="#F8FAFC" roughness={0.45} metalness={0.04} />
              <Edges threshold={15} color="#E2E8F0" />
            </RoundedBox>
            <RoundedBox args={[2.3, 0.13, 0.06]} radius={0.04} smoothness={3} position={[0, 0.68, 0.1]}>
              <meshStandardMaterial color="#2563EB" roughness={0.35} metalness={0.08} />
            </RoundedBox>
          </group>
        </Float>

        <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.6}>
          <group position={prismPos} rotation={[0.35, -0.45, 0.15]}>
            <RoundedBox args={[1.05, 1.05, 1.05]} radius={0.12} smoothness={4}>
              <meshPhysicalMaterial
                color="#DBEAFE"
                transmission={0.65}
                roughness={0.15}
                thickness={0.7}
                ior={1.35}
                transparent
                opacity={0.92}
              />
              <Edges scale={1.01} threshold={15} color="#2563EB" />
            </RoundedBox>
          </group>
        </Float>

        <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.6}>
          <mesh position={[isHero ? -1.4 : -1.25, -1.05, 0.4]}>
            <sphereGeometry args={[0.18, 24, 24]} />
            <meshStandardMaterial color="#2563EB" roughness={0.3} metalness={0.1} />
          </mesh>
        </Float>

        <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.6}>
          <RoundedBox args={[0.34, 0.34, 0.34]} radius={0.07} smoothness={3} position={[isHero ? 2.1 : 1.3, 1.1, -0.2]} rotation={[0.4, 0.5, 0.2]}>
            <meshStandardMaterial color="#FFFFFF" roughness={0.45} metalness={0.05} />
            <Edges threshold={15} color="#93C5FD" />
          </RoundedBox>
        </Float>
      </group>

      <ContactShadows position={[0, -1.85, 0]} opacity={0.18} scale={11} blur={2.4} far={4} frames={1} color="#0F172A" />
    </>
  );
}
