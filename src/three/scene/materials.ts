import * as THREE from 'three';

// Procedural textures (no downloads): a faint paper-fibre normal map for the card,
// and scored brick coursing for the façade, like a scribed architectural model.
function heightToNormal(h: Float32Array, size: number, strength: number): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4);
  const at = (x: number, y: number) => h[((y + size) % size) * size + ((x + size) % size)]!;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      data[i] = ((-dx / len) * 0.5 + 0.5) * 255;
      data[i + 1] = ((-dy / len) * 0.5 + 0.5) * 255;
      data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

function paperNormal(): THREE.DataTexture {
  const size = 256;
  const r = rng(7);
  const h = new Float32Array(size * size);
  // Fibres: many short random strokes, then a light blur.
  for (let f = 0; f < 1400; f++) {
    let x = r() * size, y = r() * size;
    const a = r() * Math.PI, len = 6 + r() * 18, w = 0.25 + r() * 0.5;
    for (let s = 0; s < len; s++) {
      x += Math.cos(a); y += Math.sin(a);
      const i = (Math.floor(y + size) % size) * size + (Math.floor(x + size) % size);
      h[i] = h[i]! + w;
    }
  }
  for (let i = 0; i < h.length; i++) h[i] = h[i]! + r() * 0.35;
  return heightToNormal(h, size, 0.6);
}

function brickNormal(): THREE.DataTexture {
  // One texture tile = 1 m x 1 m: 4 courses, bricks 0.5 m long, running bond.
  const size = 256;
  const h = new Float32Array(size * size).fill(1);
  const course = size / 4, brick = size / 2, mortar = 3;
  for (let y = 0; y < size; y++) {
    const row = Math.floor(y / course);
    const off = row % 2 ? brick / 2 : 0;
    for (let x = 0; x < size; x++) {
      const inBed = y % course < mortar;
      const inHead = (x + off) % brick < mortar;
      if (inBed || inHead) h[y * size + x] = 0;
    }
  }
  return heightToNormal(h, size, 1.4);
}

export const COLORS = {
  sky: '#EEF3F7', // same as --neige: the model sits on the page
  card: '#EEF1F4',
  snow: '#E6ECF2',
  brick: '#A4513A',
  metal: '#17191C',
  glassDark: '#1A2747',
  warm: '#FFB061',
  led: '#3D8BFF',
  plastic: '#F7F8FA',
  device: '#D9DEE4',
};

export interface Clip {
  x: THREE.Plane; // keeps x <= constant
  y: THREE.Plane; // keeps y <= constant
  wipeHouse: THREE.Plane; // keeps y >= s (house ground floor)
  wipeShop: THREE.Plane; // keeps y <= s (shop ground floor)
}

export function makeClip(): Clip {
  return {
    x: new THREE.Plane(new THREE.Vector3(-1, 0, 0), 100),
    y: new THREE.Plane(new THREE.Vector3(0, -1, 0), 100),
    wipeHouse: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
    wipeShop: new THREE.Plane(new THREE.Vector3(0, -1, 0), 0),
  };
}

export function makeMaterials(clip: Clip) {
  const paper = paperNormal();
  const brickN = brickNormal();
  const shell = [clip.x, clip.y];
  const std = (p: THREE.MeshStandardMaterialParameters, planes: THREE.Plane[] = shell) =>
    new THREE.MeshStandardMaterial({ clippingPlanes: planes, clipShadows: true, side: THREE.DoubleSide, ...p });

  const card = std({ color: COLORS.card, roughness: 0.92, metalness: 0, normalMap: paper, normalScale: new THREE.Vector2(0.18, 0.18) });
  const brickProps = { color: COLORS.brick, roughness: 0.95, metalness: 0, normalMap: brickN, normalScale: new THREE.Vector2(0.55, 0.55) };
  const brick = std(brickProps);
  const brickHouseGround = std(brickProps, [...shell, clip.wipeHouse]);
  const brickShopGround = std(brickProps, [...shell, clip.wipeShop]);
  const cardShop = std({ color: COLORS.card, roughness: 0.92, normalMap: paper, normalScale: new THREE.Vector2(0.18, 0.18) }, [...shell, clip.wipeShop]);
  const metal = std({ color: COLORS.metal, roughness: 0.55, metalness: 0.55 });
  const glass = (planes: THREE.Plane[]) =>
    new THREE.MeshStandardMaterial({
      color: COLORS.glassDark, roughness: 0.25, metalness: 0.2,
      emissive: new THREE.Color(COLORS.warm), emissiveIntensity: 1.6,
      toneMapped: false, clippingPlanes: planes, side: THREE.DoubleSide,
    });
  const glassFloors = [glass([...shell, clip.wipeHouse]), glass(shell), glass(shell)];
  const glassShop = glass([...shell, clip.wipeShop]);
  glassShop.emissiveIntensity = 1.2;
  const glassBack = glass(shell);
  glassBack.emissiveIntensity = 0.25;
  const snow = new THREE.MeshStandardMaterial({ color: COLORS.snow, roughness: 1, metalness: 0, normalMap: paper, normalScale: new THREE.Vector2(0.1, 0.1) });
  const plinth = new THREE.MeshStandardMaterial({ color: '#DCE3EA', roughness: 1 });
  const plastic = new THREE.MeshStandardMaterial({ color: COLORS.plastic, roughness: 0.55 });
  const device = new THREE.MeshStandardMaterial({ color: COLORS.device, roughness: 0.6, metalness: 0.1 });
  const deviceDark = new THREE.MeshStandardMaterial({ color: '#2A2F36', roughness: 0.4, metalness: 0.2 });
  const led = new THREE.MeshBasicMaterial({ color: new THREE.Color(COLORS.led).multiplyScalar(3), toneMapped: false });
  const amber = new THREE.MeshBasicMaterial({ color: new THREE.Color('#FFB020').multiplyScalar(2), toneMapped: false });
  const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(COLORS.warm).multiplyScalar(2.2), toneMapped: false });
  const coverage = new THREE.MeshBasicMaterial({ color: '#055BB0', transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide });
  const thread = new THREE.MeshStandardMaterial({ color: '#055BB0', roughness: 0.7 });
  const bead = new THREE.MeshBasicMaterial({ color: '#055BB0', toneMapped: false });
  return {
    card, brick, brickHouseGround, brickShopGround, cardShop, metal, glassFloors, glassShop, glassBack,
    snow, plinth, plastic, device, deviceDark, led, amber, lamp, coverage, thread, bead,
  };
}

export type Materials = ReturnType<typeof makeMaterials>;
