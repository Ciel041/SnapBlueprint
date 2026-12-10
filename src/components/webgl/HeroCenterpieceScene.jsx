import { Edges, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  getBlueprintDraftTexture,
  getCarbonMatteBump,
  getPaperGrainBump,
} from '../../utils/webglTextures.js';

function createSoftShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(17, 18, 22, 0.28)');
  grad.addColorStop(0.55, 'rgba(17, 18, 22, 0.1)');
  grad.addColorStop(1, 'rgba(17, 18, 22, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Section 1 Huge Subject centerpiece: Oversized 3-Color Exploded Blueprint Monolith
 * rendered with physical carbon, cyanotype blueprint, and cotton paper textures.
 */
export default function HeroCenterpieceScene() {
  const rootRef = useRef(null);
  const blueprintRef = useRef(null);
  const uiLayerRef = useRef(null);
  const cursorRef = useRef(null);

  const shadowTex = useMemo(() => createSoftShadowTexture(), []);
  const paperBump = useMemo(() => getPaperGrainBump(), []);
  const carbonBump = useMemo(() => getCarbonMatteBump(), []);
  const blueprintMap = useMemo(() => getBlueprintDraftTexture(), []);

  useFrame((state, delta) => {
    const dt = Math.min(1, delta * 5.2);
    const px = state.pointer.x;
    const py = state.pointer.y;
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, -0.52 + px * 0.26, dt);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0.24 - py * 0.15, dt);
      rootRef.current.position.y = 0.08 + Math.sin(t * 1.25) * 0.06;
    }
    if (blueprintRef.current) {
      blueprintRef.current.position.x = THREE.MathUtils.lerp(blueprintRef.current.position.x, -0.02 + px * 0.1, dt);
    }
    if (uiLayerRef.current) {
      uiLayerRef.current.position.x = THREE.MathUtils.lerp(uiLayerRef.current.position.x, 0.26 + px * 0.18, dt);
      uiLayerRef.current.position.y = THREE.MathUtils.lerp(uiLayerRef.current.position.y, -0.14 + py * 0.11, dt);
    }
    if (cursorRef.current) {
      cursorRef.current.position.y = 0.62 + Math.cos(t * 1.6) * 0.07;
      cursorRef.current.rotation.z = -0.52 + Math.sin(t * 1.1) * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={1.05} />
      <directionalLight position={[4, 7, 7]} intensity={1.85} color="#FAF7F1" />
      <directionalLight position={[-5, 3, 4]} intensity={0.9} color="#0047FF" />
      <directionalLight position={[0, -4, 3]} intensity={0.45} color="#F2ECE1" />

      <group ref={rootRef} position={[0.16, 0.08, 0]} rotation={[0.24, -0.52, 0.06]} scale={1.12}>
        {/* Layer 1: Matte Carbon Architectural Base Chassis */}
        <RoundedBox args={[2.45, 1.62, 0.14]} radius={0.08} smoothness={4} position={[-0.38, 0.22, -0.74]}>
          <meshStandardMaterial
            color="#111216"
            roughness={0.78}
            metalness={0.14}
            bumpMap={carbonBump}
            bumpScale={0.035}
          />
        </RoundedBox>

        {/* Layer 2: Tactile Cyanotype Blueprint Drafting Plate */}
        <group ref={blueprintRef} position={[-0.04, 0.04, -0.1]}>
          <RoundedBox args={[2.38, 1.56, 0.08]} radius={0.07} smoothness={4}>
            <meshStandardMaterial
              map={blueprintMap}
              roughness={0.62}
              metalness={0.05}
              bumpMap={paperBump}
              bumpScale={0.02}
            />
            <Edges threshold={15} color="#F2ECE1" />
          </RoundedBox>
          <RoundedBox args={[2.0, 0.17, 0.045]} radius={0.02} position={[0, 0.5, 0.055]}>
            <meshStandardMaterial color="#F2ECE1" roughness={0.72} bumpMap={paperBump} bumpScale={0.018} />
          </RoundedBox>
          {[-0.66, 0, 0.66].map((x) => (
            <RoundedBox key={x} args={[0.58, 0.56, 0.045]} radius={0.03} position={[x, -0.24, 0.055]}>
              <meshStandardMaterial color="#F2ECE1" roughness={0.74} bumpMap={paperBump} bumpScale={0.02} />
              <Edges threshold={15} color="#111216" />
            </RoundedBox>
          ))}
        </group>

        {/* Layer 3: Heavy Cotton Paper Live UI Frame */}
        <group ref={uiLayerRef} position={[0.26, -0.14, 0.56]}>
          <RoundedBox args={[2.22, 1.42, 0.09]} radius={0.07} smoothness={4}>
            <meshStandardMaterial
              color="#F2ECE1"
              roughness={0.76}
              metalness={0.02}
              bumpMap={paperBump}
              bumpScale={0.026}
            />
            <Edges threshold={15} color="#111216" />
          </RoundedBox>
          <RoundedBox args={[2.22, 0.22, 0.098]} radius={0.03} position={[0, 0.6, 0.005]}>
            <meshStandardMaterial
              color="#111216"
              roughness={0.72}
              bumpMap={carbonBump}
              bumpScale={0.025}
            />
          </RoundedBox>
          {['#0047FF', '#F2ECE1', '#F2ECE1'].map((dotColor, idx) => (
            <mesh key={idx} position={[-0.9 + idx * 0.12, 0.6, 0.065]}>
              <sphereGeometry args={[0.036, 14, 14]} />
              <meshStandardMaterial color={dotColor} roughness={0.4} />
            </mesh>
          ))}
          <RoundedBox args={[1.04, 0.42, 0.045]} radius={0.04} position={[-0.42, 0.14, 0.055]}>
            <meshStandardMaterial color="#FAF7F1" roughness={0.75} bumpMap={paperBump} bumpScale={0.02} />
            <Edges threshold={15} color="#111216" />
          </RoundedBox>
          <RoundedBox args={[0.7, 0.21, 0.055]} radius={0.04} position={[0.54, 0.22, 0.065]}>
            <meshStandardMaterial color="#0047FF" roughness={0.55} bumpMap={paperBump} bumpScale={0.015} />
            <Edges threshold={15} color="#111216" />
          </RoundedBox>
          {[-0.62, 0, 0.62].map((x) => (
            <RoundedBox key={x} args={[0.54, 0.38, 0.04]} radius={0.03} position={[x, -0.34, 0.055]}>
              <meshStandardMaterial color="#E5DEC9" roughness={0.8} bumpMap={paperBump} bumpScale={0.024} />
              <Edges threshold={15} color="#111216" />
            </RoundedBox>
          ))}
        </group>

        {/* Sculpted Blueprint Cobalt Snap Cursor + Ink Calibration Ring */}
        <group ref={cursorRef} position={[1.44, 0.62, 0.88]} rotation={[0.2, 0.1, -0.54]}>
          <mesh>
            <coneGeometry args={[0.18, 0.46, 4]} />
            <meshStandardMaterial color="#0047FF" roughness={0.48} metalness={0.08} bumpMap={paperBump} bumpScale={0.02} />
            <Edges threshold={1} color="#111216" />
          </mesh>
        </group>

        <mesh position={[-1.4, -0.56, 0.48]} rotation={[0.42, 0.32, 0]}>
          <torusGeometry args={[0.25, 0.065, 16, 36]} />
          <meshStandardMaterial color="#111216" roughness={0.72} metalness={0.14} bumpMap={carbonBump} bumpScale={0.03} />
        </mesh>
      </group>

      {/* Smooth radial studio ground shadow */}
      <mesh position={[0.15, -1.48, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[3.0, 1.45, 1]}>
        <planeGeometry args={[1.4, 1.4]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>
    </>
  );
}
