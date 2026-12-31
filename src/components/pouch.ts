import * as T from "three";
import { outline } from "../zambia";
import type { PRODUCTS } from "../data";
type Estate = (typeof PRODUCTS)[number];
const cream = "#fff0ce",
  ink = "#211810";
function label(e: Estate, face: number) {
  const side = face % 2 === 1;
  const canvas = document.createElement("canvas");
  const w = (canvas.width = side ? 384 : 768),
    h = (canvas.height = 1152);
  const c = canvas.getContext("2d")!;
  c.fillStyle = e.bagColor;
  c.fillRect(0, 0, w, h);
  const text = (s: string, y: number, size: number, col = cream, font = "monospace") => {
    c.textAlign = "center";
    c.fillStyle = col;
    c.font = "bold " + size + "px " + font;
    c.fillText(s, w / 2, y, w * 0.84);
  };
  for (let i = 0; i < 31; i++) {
    c.strokeStyle = i % 4 === 0 ? "#ffe9ac99" : "#fff2c735";
    c.lineWidth = 3;
    c.beginPath();
    for (let x = 0; x <= w; x += 3) {
      const y =
        735 + i * 15 + 52 * Math.sin(x / 100 + i * 0.14) + 22 * Math.cos(x / 84 + i * 0.025);
      if (x === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();
  }
  for (let y = 6; y < 74; y += 5) {
    c.fillStyle = "#00000038";
    c.fillRect(0, y, w, 2);
    c.fillStyle = "#ffffff28";
    c.fillRect(0, y + 2, w, 1);
  }
  c.fillStyle = "#00000036";
  c.fillRect(0, 105, w, 6);
  c.fillStyle = "#ffffff40";
  c.fillRect(0, 111, w, 4);
  if (side) {
    c.save();
    c.translate(w / 2, 610);
    c.rotate(-Math.PI / 2);
    c.fillStyle = cream;
    c.font = "bold 60px Georgia, serif";
    c.textAlign = "center";
    c.fillText(face === 1 ? "ZCOFFE" : e.name.toUpperCase(), 0, 20, 590);
    c.restore();
  } else if (face === 0) {
    text("Z C O F F E", 240, 47);
    c.fillStyle = cream;
    c.fillRect(73, 304, 622, 535);
    c.strokeStyle = ink;
    c.lineWidth = 3;
    c.strokeRect(87, 318, 594, 507);
    text("ZAMBIA   /   FIELD SERIES", 380, 25, ink);
    c.save();
    c.translate(282, 403);
    c.scale(0.3, 0.3);
    c.fillStyle = e.bagColor;
    c.fill(new Path2D(outline));
    c.restore();
    text(e.name, 678, 103, ink, "Georgia, serif");
    text(e.origin.toUpperCase(), 755, 30, ink);
    text("ESTATE    /    " + e.badge, 1008, 25);
  } else {
    text("FIELD NOTES", 230, 39);
    text(e.name, 375, 75, cream, "Georgia, serif");
    text(e.origin.toUpperCase() + "  ·  ZAMBIA", 450, 29);
    c.fillStyle = cream;
    c.fillRect(150, 501, 468, 3);
    text(e.elevation || e.origin.toUpperCase(), 596, 42);
    text(
      e.elevation
        ? "ELEVATION  /  2020 GUIDE"
        : e.place === 4
          ? "SOUTHERN PROVINCE"
          : "NORTHERN PROVINCE",
      660,
      23,
    );
    text("Z C O F F E", 1000, 38);
  }
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
// Four joined panels. Above the shoulders the side gussets collapse into the welded seam.
export function panel(face: number) {
  const geo = new T.PlaneGeometry(1, 1, 56, 72);
  const pos = geo.getAttribute("position"),
    uv = geo.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    const t = uv.getX(i) * 2 - 1,
      v = uv.getY(i);
    const pinch = T.MathUtils.smoothstep(v, 0.7, 0.94);
    const x = 0.92 + 0.09 * pinch + 0.045 * Math.sin(v * Math.PI);
    const z = 0.012 + (0.347 + 0.058 * Math.sin(v * Math.PI)) * (1 - pinch);
    const side = face % 2 === 1;
    const fold = (1 - t * t) * (1 - pinch);
    const wrinkle = 0.019 * Math.sin(19 * v + face + 9 * t) * Math.cos(t * 13 - 6 * v);
    let px = side ? x + fold * (0.06 - 0.19 * v ** 3 + wrinkle) : t * x;
    let pz = side ? z * t : z + fold * (0.103 + wrinkle - 0.09 * (1 - v) ** 13);
    if (face === 1 || face === 2) pz = -pz;
    if (face === 2 || face === 3) px = -px;
    pos.setXYZ(i, px, 3 * v - 1.5, pz);
  }
  geo.computeVertexNormals();
  return geo;
}
export function mountPouch(
  canvas: HTMLCanvasElement,
  estate: Estate,
  context: WebGL2RenderingContext,
) {
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(33, 1, 0.1, 45);
  camera.position.set(0, 0.6, 6.65);
  camera.lookAt(0, -0.05, 0);
  const bag = new T.Group();
  scene.add(bag);
  const textures = [0, 1, 2, 3].map((i) => label(estate, i));
  textures.forEach((map, i) => {
    const mesh = new T.Mesh(
      panel(i),
      new T.MeshStandardMaterial({ map, roughness: 0.68, metalness: 0.04, side: T.DoubleSide }),
    );
    mesh.castShadow = true;
    bag.add(mesh);
  });
  for (const top of [true, false]) {
    const seal = new T.Mesh(
      new T.BoxGeometry(top ? 2.02 : 1.84, 0.012, top ? 0.024 : 0.694),
      new T.MeshStandardMaterial({ color: estate.bagColor }),
    );
    seal.position.y = top ? 1.5 : -1.5;
    bag.add(seal);
  }
  const floor = new T.Mesh(new T.PlaneGeometry(30, 30), new T.ShadowMaterial({ opacity: 0.23 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.511;
  floor.receiveShadow = true;
  scene.add(floor);
  const key = new T.DirectionalLight(0xffefd9, 2.05);
  key.position.set(-3, 6, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.1, far: 18 });
  key.shadow.normalBias = 0.015;
  const rim = new T.DirectionalLight(0xffe1ad, 2.1);
  rim.position.set(3, 2, -4);
  scene.add(key, rim, new T.HemisphereLight(0xfffaf0, 0xbca991, 1.58));
  let angle = -0.28;
  const draw = (v: number) => {
    angle = v;
    bag.rotation.y = v;
    renderer.render(scene, camera);
  };
  const size = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.position.z = 6.65 * Math.max(1, 0.73 / camera.aspect);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    draw(angle);
  };
  const observer = new ResizeObserver(size);
  observer.observe(canvas);
  size();
  return {
    draw,
    dispose: () => {
      observer.disconnect();
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      textures.forEach((t) => t.dispose());
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}
