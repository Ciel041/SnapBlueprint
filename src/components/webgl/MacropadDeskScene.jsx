import { Edges, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  getBlueprintDraftTexture,
  getCarbonMatteBump,
  getPaperGrainBump,
} from '../../utils/webglTextures.js';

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
  ctx.fillStyle = isWide ? '#0047FF' : '#F2ECE1';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = isWide ? '#F2ECE1' : '#111216';
  ctx.font = `700 ${isWide ? 36 : 30}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, canvas.width / 2, canvas.height / 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function KeyCap({ item, isWide, paperBump, onHoverKey, onTriggerKey }) {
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
        <meshStandardMaterial
          color={isWide ? '#0047FF' : '#F2ECE1'}
          roughness={0.68}
          bumpMap={paperBump}
          bumpScale={0.018}
        />
        <Edges threshold={15} color="#111216" />
      </RoundedBox>
      <mesh position={[0, 0.123, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[isWide ? 2.3 : 0.68, 0.38]} />
        <meshBasicMaterial map={labelTex} />
      </mesh>
    </group>
  );
}

/**
 * Section 5 tactile 3D mechanical macropad strictly in Paper (#F2ECE1), Ink (#111216) & Cobalt (#0047FF).
 */
export default function MacropadDeskScene({ onHoverKey, onTriggerKey }) {
  const paperBump = useMemo(() => getPaperGrainBump(), []);
  const carbonBump = useMemo(() => getCarbonMatteBump(), []);
  const blueprintMap = useMemo(() => getBlueprintDraftTexture(), []);
  const startKey = { id: 'start', label: 'START BUILDING', msg: 'ACTION // LAUNCH INTERACTIVE WORKSPACE', pos: [0, 0.26, 1.08] };

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 7, 5]} intensity={1.4} color="#FAF7F1" />
      <directionalLight position={[-4, 3, 2]} intensity={0.55} color="#0047FF" />

      <group position={[0, -0.22, 0]} rotation={[0.42, -0.18, 0]} scale={1.06}>
        {/* Matte Carbon Anodized Macropad Housing */}
        <RoundedBox args={[3.15, 0.36, 2.25]} radius={0.12} smoothness={3} position={[0, 0, 0.4]}>
          <meshStandardMaterial color="#111216" roughness={0.78} metalness={0.14} bumpMap={carbonBump} bumpScale={0.035} />
        </RoundedBox>
        {KEYS.map((item) => (
          <KeyCap key={item.id} item={item} paperBump={paperBump} onHoverKey={onHoverKey} onTriggerKey={onTriggerKey} />
        ))}
        <KeyCap item={startKey} isWide paperBump={paperBump} onHoverKey={onHoverKey} onTriggerKey={onTriggerKey} />

        {/* Cobalt Floppy Disk Prop */}
        <RoundedBox args={[0.92, 0.08, 0.96]} radius={0.03} position={[-2.55, -0.08, 0.75]} rotation={[0, 0.25, 0]}>
          <meshStandardMaterial color="#0047FF" roughness={0.62} bumpMap={paperBump} bumpScale={0.02} />
          <Edges threshold={15} color="#111216" />
        </RoundedBox>

        {/* Matte Carbon Eraser Block */}
        <RoundedBox args={[0.56, 0.16, 0.3]} radius={0.03} position={[-2.35, -0.04, -0.35]} rotation={[0, -0.4, 0]}>
          <meshStandardMaterial color="#111216" roughness={0.8} bumpMap={carbonBump} bumpScale={0.03} />
          <Edges threshold={15} color="#F2ECE1" />
        </RoundedBox>

        {/* Drafting Pencil in Warm Paper + Cobalt Sleeve */}
        <mesh position={[-1.95, -0.1, 1.38]} rotation={[0, 0.3, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 1.45, 8]} />
          <meshStandardMaterial color="#F2ECE1" roughness={0.72} bumpMap={paperBump} bumpScale={0.02} />
        </mesh>

        {/* Retro Workstation Tower in Warm Paper + Blueprint CRT */}
        <group position={[2.65, 0.65, -0.25]} rotation={[0, -0.35, 0]}>
          <RoundedBox args={[1.1, 1.65, 1.15]} radius={0.08} smoothness={3}>
            <meshStandardMaterial color="#F2ECE1" roughness={0.78} bumpMap={paperBump} bumpScale={0.03} />
            <Edges threshold={15} color="#111216" />
          </RoundedBox>
          <RoundedBox args={[0.78, 0.48, 0.04]} radius={0.03} position={[0, 0.38, 0.58]}>
            <meshStandardMaterial color="#111216" roughness={0.72} />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.36, 0.045]} radius={0.02} position={[0, 0.38, 0.59]}>
            <meshStandardMaterial map={blueprintMap} emissive="#0047FF" emissiveIntensity={0.38} roughness={0.35} />
          </RoundedBox>
          <RoundedBox args={[0.54, 0.07, 0.04]} radius={0.01} position={[0, -0.22, 0.58]}>
            <meshStandardMaterial color="#0047FF" roughness={0.5} />
          </RoundedBox>
        </group>

        {/* Architectural Drafting Triangle Prop (replaces off-palette green leaf) */}
        <group position={[2.55, 0.04, 1.18]} rotation={[-Math.PI / 2, 0, -0.42]}>
          <mesh>
            <ringGeometry args={[0.24, 0.52, 3]} />
            <meshStandardMaterial color="#0047FF" roughness={0.6} side={THREE.DoubleSide} bumpMap={paperBump} bumpScale={0.02} />
            <Edges threshold={15} color="#111216" />
          </mesh>
        </group>
      </group>
    </>
  );
}
