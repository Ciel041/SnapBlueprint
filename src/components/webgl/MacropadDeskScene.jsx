import { ContactShadows, Edges, Html, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import * as THREE from 'three';

const KEYS = [
  { id: 'snap', label: 'Snap AI', msg: 'CMD // OPEN AI SCREENSHOT GENERATOR', pos: [-0.92, 0.26, -0.25] },
  { id: 'portfolio', label: 'Portfolio', msg: 'BLUEPRINT // PERSONAL PORTFOLIO (5 STEPS)', pos: [0, 0.26, -0.25] },
  { id: 'saas', label: 'SaaS', msg: 'BLUEPRINT // PRODUCT SAAS LANDING PAGE', pos: [0.92, 0.26, -0.25] },
  { id: 'cafe', label: 'Café', msg: 'BLUEPRINT // LOCAL CAFÉ & MENU PAGE', pos: [-0.92, 0.26, 0.42] },
  { id: 'followups', label: 'Follow-Ups', msg: 'TRACKER // USER & ADMIN FOLLOW-UP LIST', pos: [0, 0.26, 0.42] },
  { id: 'admin', label: 'Admin', msg: 'CONSOLE // ADMIN DASHBOARD & ANALYTICS', pos: [0.92, 0.26, 0.42] },
];

function KeyCap({ item, isWide, onHoverKey, onTriggerKey }) {
  const groupRef = useRef(null);
  const [pressed, setPressed] = useState(false);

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
      <Html center position={[0, 0.15, 0]} style={{ pointerEvents: 'none', userSelect: 'none' }}>
        <span style={{ fontFamily: 'var(--font-hud)', fontSize: isWide ? 11 : 10, fontWeight: 700, color: isWide ? '#FFFFFF' : '#0A0A0A', whiteSpace: 'nowrap' }}>
          {item.label}
        </span>
      </Html>
    </group>
  );
}

/**
 * Section 5 tactile 3D mechanical macropad + retro studio desk props.
 */
export default function MacropadDeskScene({ onHoverKey, onTriggerKey }) {
  const startKey = { id: 'start', label: 'START BUILDING', msg: 'ACTION // LAUNCH INTERACTIVE WORKSPACE', pos: [0, 0.26, 1.08] };

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 7, 5]} intensity={1.25} color="#FFFFFF" />

      <group position={[0, -0.3, 0]} rotation={[0.42, -0.18, 0]}>
        {/* Macropad Housing */}
        <RoundedBox args={[3.15, 0.36, 2.25]} radius={0.12} smoothness={4} position={[0, 0, 0.4]}>
          <meshStandardMaterial color="#0A0A0A" roughness={0.45} />
        </RoundedBox>
        {KEYS.map((item) => <KeyCap key={item.id} item={item} onHoverKey={onHoverKey} onTriggerKey={onTriggerKey} />)}
        <KeyCap item={startKey} isWide onHoverKey={onHoverKey} onTriggerKey={onTriggerKey} />

        {/* Retro Floppy Disk */}
        <RoundedBox args={[0.92, 0.08, 0.96]} radius={0.03} position={[-2.55, -0.08, 0.75]} rotation={[0, 0.25, 0]}>
          <meshStandardMaterial color="#0055FF" roughness={0.35} />
          <Edges threshold={15} color="#0A0A0A" />
        </RoundedBox>
        {/* Two-tone Eraser & Yellow Pencil */}
        <RoundedBox args={[0.56, 0.16, 0.3]} radius={0.03} position={[-2.35, -0.04, -0.35]} rotation={[0, -0.4, 0]}>
          <meshStandardMaterial color="#FF4D1A" roughness={0.5} />
        </RoundedBox>
        <mesh position={[-1.95, -0.1, 1.38]} rotation={[0, 0.3, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 1.45, 8]} />
          <meshStandardMaterial color="#FACC15" roughness={0.4} />
        </mesh>

        {/* Beige Retro PC Tower with SnapBlueprint Sticker */}
        <group position={[2.65, 0.65, -0.25]} rotation={[0, -0.35, 0]}>
          <RoundedBox args={[1.1, 1.65, 1.15]} radius={0.08} smoothness={3}>
            <meshStandardMaterial color="#E7DFCE" roughness={0.55} />
            <Edges threshold={15} color="#0A0A0A" />
          </RoundedBox>
          <RoundedBox args={[0.72, 0.18, 0.04]} radius={0.02} position={[0, 0.35, 0.58]}>
            <meshStandardMaterial color="#0055FF" />
          </RoundedBox>
        </group>

        {/* Monstera Leaf */}
        <mesh position={[2.5, 0.15, 1.15]} rotation={[-0.6, -0.3, 0.2]}>
          <circleGeometry args={[0.62, 7]} />
          <meshStandardMaterial color="#15803D" roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <ContactShadows position={[0, -0.95, 0]} opacity={0.22} scale={12} blur={2.4} far={4} frames={1} color="#0A0A0A" />
    </>
  );
}
