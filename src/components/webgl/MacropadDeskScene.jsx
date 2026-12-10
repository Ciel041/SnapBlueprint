import { Edges, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const KEYS = [
  { id: 'snap', label: 'SNAP AI', msg: 'CMD // OPEN AI SCREENSHOT GENERATOR', pos: [-0.92, 0.26, -0.25] },
  { id: 'portfolio', label: 'PORTFOLIO', msg: 'BLUEPRINT // PERSONAL PORTFOLIO (5 STEPS)', pos: [0, 0.26, -0.25] },
  { id: 'saas', label: 'SAAS', msg: 'BLUEPRINT // PRODUCT SAAS LANDING PAGE', pos: [0.92, 0.26, -0.25] },
  { id: 'cafe', label: 'CAFÉ', msg: 'BLUEPRINT // LOCAL CAFÉ & MENU PAGE', pos: [-0.92, 0.26, 0.42] },
  { id: 'followups', label: 'FOLLOW-UPS', msg: 'TRACKER // USER & ADMIN FOLLOW-UP LIST', pos: [0, 0.26, 0.42] },
  { id: 'admin', label: 'ADMIN', msg: 'CONSOLE // ADMIN DASHBOARD & ANALYTICS', pos: [0.92, 0.26, 0.42] },
];

function createKeyTexture(label, isWide) {
  const canvas = document.createElement('canvas');
  canvas.width = isWide ? 512 : 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = isWide ? '#FF4D1A' : '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#0A0A0A';
  ctx.font = `700 ${isWide ? 36 : 30}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, canvas.width / 2, canvas.height / 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function KeyCap({ item, isWide, onHoverKey, onTriggerKey }) {
  const groupRef = useRef(null);
  const [pressed, setPressed] = useState(false);
  const labelTex = useMemo(() => createKeyTexture(item.label, isWide), [item.label, isWide]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetY = pressed ? item.pos[1] - 0.1 : item.pos[1];
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, Math.min(1, delta * 18));
  });

  return (
    <group
      ref={groupRef}
      position={item.pos}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; onHoverKey?.(item.msg); }}
      onPointerOut={() => { setPressed(false); document.body.style.cursor = 'auto'; onHoverKey?.('READY // HOVER ANY KEYCAP OR PRESS START'); }}
      onPointerDown={(e) => { e.stopPropagation(); setPressed(true); }}
      onPointerUp={() => { setPressed(false); onTriggerKey?.(item.id); }}
    >
      <RoundedBox args={[isWide ? 2.68 : 0.78, 0.24, isWide ? 0.56 : 0.54]} radius={0.07} smoothness={3}>
        <meshStandardMaterial color={isWide ? '#FF4D1A' : '#FFFFFF'} roughness={0.32} />
        <Edges threshold={15} color="#0A0A0A" />
      </RoundedBox>
      <mesh position={[0, 0.123, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[isWide ? 2.3 : 0.68, 0.38]} />
        <meshBasicMaterial map={labelTex} />
      </mesh>
    </group>
  );
}

/**
 * Section 5 tactile 3D mechanical macropad with crisp CanvasTexture legends (zero DOM lag).
 */
export default function MacropadDeskScene({ onHoverKey, onTriggerKey }) {
  const startKey = { id: 'start', label: 'START BUILDING', msg: 'ACTION // LAUNCH INTERACTIVE WORKSPACE', pos: [0, 0.26, 1.08] };

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 7, 5]} intensity={1.25} color="#FFFFFF" />

      <group position={[0, -0.25, 0]} rotation={[0.42, -0.18, 0]}>
        <RoundedBox args={[3.15, 0.36, 2.25]} radius={0.12} smoothness={3} position={[0, 0, 0.4]}>
          <meshStandardMaterial color="#0A0A0A" roughness={0.45} />
        </RoundedBox>
        {KEYS.map((item) => <KeyCap key={item.id} item={item} onHoverKey={onHoverKey} onTriggerKey={onTriggerKey} />)}
        <KeyCap item={startKey} isWide onHoverKey={onHoverKey} onTriggerKey={onTriggerKey} />

        <RoundedBox args={[0.92, 0.08, 0.96]} radius={0.03} position={[-2.55, -0.08, 0.75]} rotation={[0, 0.25, 0]}>
          <meshStandardMaterial color="#0055FF" roughness={0.35} />
          <Edges threshold={15} color="#0A0A0A" />
        </RoundedBox>
        <RoundedBox args={[0.56, 0.16, 0.3]} radius={0.03} position={[-2.35, -0.04, -0.35]} rotation={[0, -0.4, 0]}>
          <meshStandardMaterial color="#FF4D1A" roughness={0.5} />
        </RoundedBox>
        <mesh position={[-1.95, -0.1, 1.38]} rotation={[0, 0.3, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 1.45, 8]} />
          <meshStandardMaterial color="#FACC15" roughness={0.4} />
        </mesh>

        <group position={[2.65, 0.65, -0.25]} rotation={[0, -0.35, 0]}>
          <RoundedBox args={[1.1, 1.65, 1.15]} radius={0.08} smoothness={3}>
            <meshStandardMaterial color="#E7DFCE" roughness={0.55} />
            <Edges threshold={15} color="#0A0A0A" />
          </RoundedBox>
          <RoundedBox args={[0.78, 0.48, 0.04]} radius={0.03} position={[0, 0.38, 0.58]}>
            <meshStandardMaterial color="#0A0A0A" />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.36, 0.045]} radius={0.02} position={[0, 0.38, 0.59]}>
            <meshStandardMaterial color="#0055FF" emissive="#0055FF" emissiveIntensity={0.25} />
          </RoundedBox>
          <RoundedBox args={[0.54, 0.07, 0.04]} radius={0.01} position={[0, -0.22, 0.58]}>
            <meshStandardMaterial color="#FF4D1A" />
          </RoundedBox>
        </group>

        <group position={[2.55, 0.12, 1.18]} rotation={[-0.52, -0.28, 0.18]}>
          {[
            { pos: [0, 0, 0], rot: [0, 0, 0], scale: [1.05, 1.35, 1] },
            { pos: [-0.36, -0.1, 0.18], rot: [0.1, 0.2, 0.5], scale: [0.75, 0.95, 1] },
            { pos: [0.34, -0.12, 0.15], rot: [0.1, -0.2, -0.45], scale: [0.7, 0.9, 1] },
          ].map((leaf, i) => (
            <mesh key={i} position={leaf.pos} rotation={leaf.rot} scale={leaf.scale}>
              <circleGeometry args={[0.42, 18]} />
              <meshStandardMaterial color={i === 0 ? '#15803D' : '#16A34A'} roughness={0.45} side={THREE.DoubleSide} />
            </mesh>
          ))}
        </group>
      </group>
    </>
  );
}
