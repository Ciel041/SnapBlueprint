import { Edges, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function createSoftShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(10, 10, 10, 0.22)');
  grad.addColorStop(0.55, 'rgba(10, 10, 10, 0.08)');
  grad.addColorStop(1, 'rgba(10, 10, 10, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Section 1 centerpiece: Isometric 3-layer Exploded Website Engine sculpture
 * (Ink chassis -> Cobalt blueprint grid -> White porcelain UI -> Signal Orange snap cursor).
 */
export default function HeroCenterpieceScene() {
  const rootRef = useRef(null);
  const blueprintRef = useRef(null);
  const uiLayerRef = useRef(null);
  const cursorRef = useRef(null);
  const shadowTex = useMemo(() => createSoftShadowTexture(), []);

  useFrame((state, delta) => {
    const dt = Math.min(1, delta * 5.5);
    const px = state.pointer.x;
    const py = state.pointer.y;
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, -0.6 + px * 0.24, dt);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0.28 + -py * 0.14, dt);
      rootRef.current.position.y = 0.1 + Math.sin(t * 1.35) * 0.05;
    }
    if (blueprintRef.current) {
      blueprintRef.current.position.x = THREE.MathUtils.lerp(blueprintRef.current.position.x, -0.02 + px * 0.08, dt);
    }
    if (uiLayerRef.current) {
      uiLayerRef.current.position.x = THREE.MathUtils.lerp(uiLayerRef.current.position.x, 0.24 + px * 0.16, dt);
      uiLayerRef.current.position.y = THREE.MathUtils.lerp(uiLayerRef.current.position.y, -0.14 + py * 0.1, dt);
    }
    if (cursorRef.current) {
      cursorRef.current.position.y = 0.56 + Math.cos(t * 1.7) * 0.06;
      cursorRef.current.rotation.z = -0.55 + Math.sin(t * 1.1) * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 7, 7]} intensity={1.75} color="#FFFFFF" />
      <directionalLight position={[-5, 3, 4]} intensity={0.85} color="#DBEAFE" />
      <directionalLight position={[0, -4, 3]} intensity={0.45} color="#FFF7ED" />

      <group ref={rootRef} position={[0.24, 0.1, 0]} rotation={[0.28, -0.6, 0.08]} scale={0.86}>
        {/* Layer 1: Ink Black Architectural Base Chassis */}
        <RoundedBox args={[2.35, 1.56, 0.11]} radius={0.08} smoothness={4} position={[-0.36, 0.22, -0.7]}>
          <meshStandardMaterial color="#0A0A0A" roughness={0.38} metalness={0.22} />
        </RoundedBox>

        {/* Layer 2: Electric Cobalt Blueprint Wireframe Plate */}
        <group ref={blueprintRef} position={[-0.04, 0.04, -0.1]}>
          <RoundedBox args={[2.3, 1.5, 0.07]} radius={0.07} smoothness={4}>
            <meshStandardMaterial color="#0055FF" roughness={0.25} metalness={0.08} />
            <Edges threshold={15} color="#FFFFFF" />
          </RoundedBox>
          <RoundedBox args={[1.95, 0.17, 0.04]} radius={0.02} position={[0, 0.48, 0.05]}>
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </RoundedBox>
          {[-0.64, 0, 0.64].map((x) => (
            <RoundedBox key={x} args={[0.56, 0.54, 0.04]} radius={0.03} position={[x, -0.24, 0.05]}>
              <meshStandardMaterial color="#DBEAFE" roughness={0.3} />
            </RoundedBox>
          ))}
        </group>

        {/* Layer 3: Crisp Porcelain White Live UI Window */}
        <group ref={uiLayerRef} position={[0.24, -0.14, 0.54]}>
          <RoundedBox args={[2.16, 1.38, 0.08]} radius={0.07} smoothness={4}>
            <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.14} roughness={0.3} />
            <Edges threshold={15} color="#0A0A0A" />
          </RoundedBox>
          <RoundedBox args={[2.16, 0.21, 0.09]} radius={0.03} position={[0, 0.58, 0.005]}>
            <meshStandardMaterial color="#0A0A0A" roughness={0.35} />
          </RoundedBox>
          {['#FF4D1A', '#F59E0B', '#10B981'].map((dotColor, idx) => (
            <mesh key={dotColor} position={[-0.88 + idx * 0.11, 0.58, 0.06]}>
              <sphereGeometry args={[0.034, 14, 14]} />
              <meshStandardMaterial color={dotColor} roughness={0.25} />
            </mesh>
          ))}
          <RoundedBox args={[1.0, 0.4, 0.04]} radius={0.04} position={[-0.42, 0.14, 0.05]}>
            <meshStandardMaterial color="#F7F3EA" roughness={0.4} />
            <Edges threshold={15} color="#0A0A0A" />
          </RoundedBox>
          <RoundedBox args={[0.68, 0.19, 0.05]} radius={0.04} position={[0.52, 0.22, 0.06]}>
            <meshStandardMaterial color="#0055FF" roughness={0.25} />
          </RoundedBox>
          {[-0.6, 0, 0.6].map((x) => (
            <RoundedBox key={x} args={[0.52, 0.36, 0.035]} radius={0.03} position={[x, -0.34, 0.05]}>
              <meshStandardMaterial color="#EFE9DC" roughness={0.45} />
              <Edges threshold={15} color="#0A0A0A" />
            </RoundedBox>
          ))}
        </group>

        {/* Sculpted 3D Signal Orange Snap Cursor + Capture Ring */}
        <group ref={cursorRef} position={[1.38, 0.56, 0.84]} rotation={[0.2, 0.1, -0.58]}>
          <mesh>
            <coneGeometry args={[0.16, 0.42, 4]} />
            <meshStandardMaterial color="#FF4D1A" roughness={0.24} metalness={0.1} />
            <Edges threshold={1} color="#0A0A0A" />
          </mesh>
        </group>

        <mesh position={[-1.34, -0.52, 0.46]} rotation={[0.4, 0.3, 0]}>
          <torusGeometry args={[0.22, 0.055, 16, 36]} />
          <meshStandardMaterial color="#0055FF" roughness={0.25} metalness={0.12} />
        </mesh>
      </group>

      {/* Smooth radial studio ground shadow (zero FBO cost) */}
      <mesh position={[0.2, -1.28, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[2.6, 1.3, 1]}>
        <planeGeometry args={[1.4, 1.4]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>
    </>
  );
}
