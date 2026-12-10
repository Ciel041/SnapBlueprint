import * as THREE from 'three';

let cachedPaperBump = null;
let cachedBlueprintMap = null;
let cachedCarbonBump = null;

function createNoiseCanvas(size, contrast, base) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const data = img.data;

  // Deterministic pseudo-random tactile grain (zero runtime jitter)
  let seed = 1337;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const n = (seed / 2147483647 - 0.5) * contrast;
    const v = Math.max(0, Math.min(255, Math.round(base + n)));
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

/**
 * Pressed cotton paper / matte plaster bump texture for light 3D surfaces.
 */
export function getPaperGrainBump() {
  if (cachedPaperBump) return cachedPaperBump;
  const canvas = createNoiseCanvas(256, 70, 140);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  cachedPaperBump = tex;
  return tex;
}

/**
 * Coarse matte carbon / concrete grain bump texture for dark 3D monoliths & frames.
 */
export function getCarbonMatteBump() {
  if (cachedCarbonBump) return cachedCarbonBump;
  const canvas = createNoiseCanvas(256, 110, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  cachedCarbonBump = tex;
  return tex;
}

/**
 * Electric Cobalt cyanotype blueprint drafting texture with tactile grain + hairline grid.
 */
export function getBlueprintDraftTexture() {
  if (cachedBlueprintMap) return cachedBlueprintMap;
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0047FF';
  ctx.fillRect(0, 0, size, size);

  // Fine drafting grid lines in warm paper cream
  ctx.strokeStyle = 'rgba(242, 236, 225, 0.22)';
  ctx.lineWidth = 1;
  const step = 32;
  for (let p = 0; p <= size; p += step) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Registration crosses
  ctx.strokeStyle = 'rgba(242, 236, 225, 0.55)';
  ctx.lineWidth = 1.5;
  for (let x = 64; x < size; x += 128) {
    for (let y = 64; y < size; y += 128) {
      ctx.beginPath();
      ctx.moveTo(x - 6, y);
      ctx.lineTo(x + 6, y);
      ctx.moveTo(x, y - 6);
      ctx.lineTo(x, y + 6);
      ctx.stroke();
    }
  }

  // Subtle paper fiber grain over blueprint
  const noise = createNoiseCanvas(256, 48, 128);
  ctx.globalAlpha = 0.14;
  ctx.drawImage(noise, 0, 0, size, size);
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  cachedBlueprintMap = tex;
  return tex;
}
