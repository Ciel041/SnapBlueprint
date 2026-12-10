import * as THREE from 'three';

const cache = new Map();

function getCached(key, factory) {
  if (typeof document === 'undefined') return null;
  if (cache.has(key)) return cache.get(key);
  const tex = factory();
  cache.set(key, tex);
  return tex;
}

/**
 * Ultra-lightweight 128x128 cached procedural textures (<1ms generation).
 */
export function getPaperGrainBump() {
  return getCached('paperGrainBump', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#E8E4DA';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = 'rgba(24, 24, 27, 0.08)';
    for (let y = 4; y < 128; y += 16) {
      for (let x = 4; x < 128; x += 16) {
        ctx.fillRect(x, y, 2, 2);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  });
}

export function getCarbonMatteBump() {
  return getCached('carbonMatteBump', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#787880';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    for (let i = 0; i < 160; i += 1) {
      ctx.fillRect((i * 37) % 128, (i * 53) % 128, 2, 2);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    return tex;
  });
}

export function getBlueprintDraftTexture() {
  return getCached('blueprintDraftTexture', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#2563EB';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 128; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 128);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(128, i);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  });
}
