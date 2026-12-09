// Series critters: Kaalu (dog) and Rani (cycle) as camera-facing 2D cut-outs in the 3D world (same recipe as Toon).
//   const kaalu = new Critter(drawKaalu, { w: 1.5, aspect: 0.75 });  kaalu.set({ ... }).face(cam).at(x, y, z)
import * as THREE from 'three';
import { INK, shadeOf } from './toon.js';

let blobT = null;
function blob() {
  if (blobT) return blobT;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(30,20,40,0.75)'); gr.addColorStop(0.6, 'rgba(30,20,40,0.25)'); gr.addColorStop(1, 'rgba(30,20,40,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); blobT = new THREE.CanvasTexture(c); return blobT;
}
export class Critter {
  /** w = world width in metres; canvas 1024 x (1024*aspect) */
  constructor(draw, { w = 1.5, aspect = 0.75, res = 1 } = {}) {
    this.draw = draw; this.res = res; this.cw = 1024 * res; this.ch = Math.round(1024 * aspect * res);
    this.canvas = document.createElement('canvas'); this.canvas.width = this.cw; this.canvas.height = this.ch; this.g = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
    const h = w * aspect, geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2 - h * 0.04, 0);
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, toneMapped: false });
    this.mesh = new THREE.Mesh(geo, this.mat); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, w * 0.22), new THREE.MeshBasicMaterial({ map: blob(), transparent: true, depthWrite: false, opacity: 0.55 }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = 0.01;
    this.group = new THREE.Group(); this.pivot = new THREE.Group(); this.pivot.add(this.mesh); this.group.add(this.pivot, this.blob); this.key = ''; this.set({});
  }
  set(st = {}) {
    const key = JSON.stringify(st, (k, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v));
    if (key === this.key) return this; this.key = key; this.st = st;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cw, this.ch); g.scale(this.res, this.res); this.draw(g, st); this.tex.needsUpdate = true; return this;
  }
  face(cam) { const p = new THREE.Vector3(); this.group.getWorldPosition(p); this.pivot.rotation.y = Math.atan2(cam.position.x - p.x, cam.position.z - p.z) - this.group.rotation.y; return this; }
  at(x, y, z) { this.group.position.set(x, y, z); return this; }
}

const FUR = '#3B2F57', FURHI = '#6B5A92', FURDK = '#241C3A';
/** Kaalu: scruffy black stray, one floppy ear, one up ear, purple rope collar. Canvas 1024 x 768, ground at y 730, faces RIGHT. */
export function drawKaalu(g, st = {}) {
  const S = { run: 0, mood: 'neutral', talk: 0, tail: 0, blink: 0, flip: 0, tongue: 1, sit: 0, bob: 0, ...st };
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  if (S.flip) { g.translate(1024, 0); g.scale(-1, 1); }
  const ph = S.run, by = (S.sit ? 40 : 0) - Math.abs(Math.sin(ph)) * (S.run ? 22 : 0) + (S.bob || 0);
  const run = !!S.run;
  // tail (wag)
  g.strokeStyle = INK; g.lineWidth = 46; g.beginPath(); g.moveTo(250, 420 + by); g.quadraticCurveTo(150, 330 + by + Math.sin(S.tail) * 36, 120, 250 + by + Math.sin(S.tail) * 56); g.stroke();
  g.strokeStyle = FUR; g.lineWidth = 32; g.stroke();
  // legs
  const leg = (x, back, off) => {
    const a = run ? Math.sin(ph + off) : 0, lift = run ? Math.max(0, Math.cos(ph + off)) * 40 : 0;
    const fx = x + a * 46, fy = 730 - lift;
    g.strokeStyle = INK; g.lineWidth = 50; g.beginPath(); g.moveTo(x, 520 + by); g.lineTo(fx, fy - 20); g.stroke();
    g.strokeStyle = FUR; g.lineWidth = 36; g.stroke();
    g.fillStyle = FURDK; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(fx + 14, fy - 6, 40, 20, 0, 0, 7); g.fill(); g.stroke();
  };
  leg(300, true, 0); leg(660, false, 0); leg(340, true, Math.PI); leg(700, false, Math.PI);
  // body (shaggy bean with fur zig-zag)
  const bp = new Path2D();
  bp.moveTo(230, 440 + by); bp.bezierCurveTo(230, 330 + by, 330, 310 + by, 470, 316 + by); bp.bezierCurveTo(620, 310 + by, 740, 340 + by, 740, 450 + by);
  bp.bezierCurveTo(740, 560 + by, 660, 580 + by, 520, 582 + by); bp.bezierCurveTo(360, 584 + by, 230, 560 + by, 230, 440 + by); bp.closePath();
  g.fillStyle = FUR; g.fill(bp); g.save(); g.clip(bp);
  g.fillStyle = FURHI; g.globalAlpha = 0.5; g.beginPath(); g.ellipse(430, 350 + by, 170, 34, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  g.fillStyle = FURDK; g.beginPath(); g.ellipse(520, 620 + by, 300, 90, 0, 0, 7); g.fill(); g.restore();
  g.strokeStyle = INK; g.lineWidth = 10; g.stroke(bp);
  g.strokeStyle = INK; g.lineWidth = 7; g.fillStyle = FUR;                                   // scruffy fur tufts
  [[290, 330], [360, 312], [440, 306], [520, 304], [600, 312], [680, 336], [240, 400]].forEach(([x, y], i) => { g.beginPath(); g.moveTo(x - 22, y + by + 8); g.lineTo(x + (i % 2 ? 8 : -8), y + by - 34); g.lineTo(x + 20, y + by + 6); g.closePath(); g.fill(); g.stroke(); });
  // head
  const hx = 770, hy = 360 + by + (S.sit ? -20 : 0) - (S.talk ? Math.sin(ph * 3) * 3 : 0);
  // floppy far ear (behind head)
  g.fillStyle = FURDK; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(hx - 76, hy - 70); g.quadraticCurveTo(hx - 150, hy - 20, hx - 122, hy + 80); g.quadraticCurveTo(hx - 90, hy + 50, hx - 52, hy + 10); g.closePath(); g.fill(); g.stroke();
  // neck + collar
  g.fillStyle = FUR; g.beginPath(); g.ellipse(hx - 40, hy + 100, 66, 74, 0.2, 0, 7); g.fill();
  const head = new Path2D(); head.ellipse(hx, hy, 118, 106, 0, 0, 7);
  g.fillStyle = FUR; g.fill(head); g.stroke(head);
  g.strokeStyle = INK; g.lineWidth = 7; g.fillStyle = FUR;                                    // head tufts
  [[-50, -98], [0, -108], [50, -96]].forEach(([dx, dy]) => { g.beginPath(); g.moveTo(hx + dx - 18, hy + dy + 14); g.lineTo(hx + dx + 2, hy + dy - 26); g.lineTo(hx + dx + 22, hy + dy + 14); g.closePath(); g.fill(); g.stroke(); });
  g.strokeStyle = '#8E3FD6'; g.lineWidth = 26; g.beginPath(); g.moveTo(hx - 92, hy + 78); g.quadraticCurveTo(hx - 10, hy + 126, hx + 70, hy + 90); g.stroke();   // purple rope collar
  g.strokeStyle = '#C79BFF'; g.lineWidth = 6; g.setLineDash([10, 8]); g.stroke(); g.setLineDash([]);
  // snout
  const sn = new Path2D(); sn.ellipse(hx + 96, hy + 38, 80, 54, 0.1, 0, 7); g.fillStyle = '#54456F'; g.fill(sn); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(sn);
  // mouth
  const m = S.talk > 0.05 ? 8 + S.talk * 34 : 0;
  if (m) { g.fillStyle = '#3A1A2A'; g.beginPath(); g.ellipse(hx + 106, hy + 70 + m * 0.3, 52, m, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); g.fillStyle = '#E2697A'; g.beginPath(); g.ellipse(hx + 100, hy + 70 + m * 0.7, 30, m * 0.5, 0, 0, 7); g.fill(); }
  else if (S.tongue) { g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx + 50, hy + 66); g.quadraticCurveTo(hx + 100, hy + 86, hx + 150, hy + 62); g.stroke(); g.fillStyle = '#FF6F91'; g.beginPath(); g.ellipse(hx + 108, hy + 92, 17, 26, 0, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(hx + 160, hy + 22, 26, 20, 0, 0, 7); g.fill();     // nose
  g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.6; g.beginPath(); g.ellipse(hx + 152, hy + 15, 8, 5, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  // eye (sarcastic: heavy lid)
  const ex = hx + 62, ey = hy - 14, bl = S.blink;
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(ex, ey, 34, 38 * (1 - bl * 0.9), 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(ex + 8, ey + 4, 14, 18 * (1 - bl * 0.9), 0, 0, 7); g.fill();
  if (S.mood === 'sarcastic' || S.mood === 'smug') { g.fillStyle = FUR; g.beginPath(); g.rect(ex - 38, ey - 42, 78, 40); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(ex - 34, ey - 2); g.lineTo(ex + 36, ey - 8); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.moveTo(ex - 30, ey - 54 + (S.mood === 'sarcastic' ? 14 : 0)); g.quadraticCurveTo(ex, ey - 70, ex + 34, ey - 52 - (S.mood === 'sarcastic' ? 8 : 0)); g.stroke();
  // up ear (front)
  g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(hx + 4, hy - 80); g.lineTo(hx + 30, hy - 190 + Math.sin(S.tail * 1.3) * 6); g.lineTo(hx + 88, hy - 72); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#B07AD8'; g.beginPath(); g.moveTo(hx + 30, hy - 84); g.lineTo(hx + 38, hy - 150); g.lineTo(hx + 66, hy - 82); g.closePath(); g.fill();
  if (S.item) { g.save(); g.translate(hx + 130, hy + 110); g.fillStyle = '#C9D2D8'; g.strokeStyle = INK; g.lineWidth = 7; [0, -30].forEach((dy) => { g.beginPath(); g.roundRect(-52, dy - 16, 104, 30, 8); g.fill(); g.stroke(); }); g.restore(); }
  g.restore();
}

/** Rani: Abba's rusty old black roadster cycle with a purple ribbon, squeaky bell and a headlamp with big eyes. Canvas 1024 x 700, ground y 680, faces RIGHT. */
export function drawRani(g, st = {}) {
  const S = { roll: 0, mood: 'neutral', talk: 0, blink: 0, flip: 0, bell: 0, bob: 0, lean: 0, ...st };
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  if (S.flip) { g.translate(1024, 0); g.scale(-1, 1); }
  g.translate(512, 680); g.rotate((S.lean || 0) * Math.PI / 180); g.translate(-512, -680);
  const by = (S.bob || 0), wr = 128, rx = 250, fx = 780, wy = 680 - wr;
  const wheel = (cx) => {
    g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.arc(cx, wy + by, wr, 0, 7); g.stroke();
    g.strokeStyle = '#8A8493'; g.lineWidth = 12; g.beginPath(); g.arc(cx, wy + by, wr - 3, 0, 7); g.stroke();      // rim
    g.strokeStyle = '#C9C2D5'; g.lineWidth = 3.5;
    for (let i = 0; i < 12; i++) { const a = S.roll + i * Math.PI / 6; g.beginPath(); g.moveTo(cx, wy + by); g.lineTo(cx + Math.cos(a) * (wr - 8), wy + by + Math.sin(a) * (wr - 8)); g.stroke(); }
    g.fillStyle = '#D6D0E2'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(cx, wy + by, 14, 0, 7); g.fill(); g.stroke();
  };
  // rear carrier + mudguards
  g.strokeStyle = INK; g.lineWidth = 9; g.fillStyle = '#2A2438';
  g.beginPath(); g.arc(rx, wy + by, wr + 22, Math.PI * 1.08, Math.PI * 1.9); g.lineWidth = 16; g.stroke(); g.strokeStyle = '#4A3F66'; g.lineWidth = 7; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(fx, wy + by, wr + 22, Math.PI * 1.15, Math.PI * 1.95); g.lineWidth = 16; g.stroke(); g.strokeStyle = '#4A3F66'; g.lineWidth = 7; g.stroke();
  wheel(rx); wheel(fx);
  // frame
  const bb = [520, wy + by + 0], seatT = [430, 345 + by], headT = [720, 330 + by], headB = [740, 420 + by];
  const tube = (a, b, w = 22) => { g.strokeStyle = INK; g.lineWidth = w + 12; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.strokeStyle = '#2E2742'; g.lineWidth = w; g.stroke(); g.strokeStyle = '#6C5C99'; g.lineWidth = 5; g.beginPath(); g.moveTo(a[0], a[1] - 5); g.lineTo(b[0], b[1] - 5); g.stroke(); };
  tube([rx, wy + by], bb); tube([rx, wy + by], seatT); tube(seatT, bb); tube(seatT, headT); tube(bb, headB, 24); tube(headT, headB, 26); tube(headB, [fx, wy + by]);
  // rust patches
  g.fillStyle = '#A35B2E'; [[470, 440], [620, 372], [330, 520]].forEach(([x, y], i) => { g.beginPath(); g.ellipse(x, y + by, 14 + i * 3, 8, 0.4, 0, 7); g.fill(); });
  // crank + pedal
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(bb[0], bb[1], 30, 0, 7); g.stroke();
  const pa = S.roll * 0.9; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(bb[0], bb[1]); g.lineTo(bb[0] + Math.cos(pa) * 56, bb[1] + Math.sin(pa) * 56); g.stroke();
  g.fillStyle = '#17121F'; g.beginPath(); g.roundRect(bb[0] + Math.cos(pa) * 56 - 26, bb[1] + Math.sin(pa) * 56 - 8, 52, 16, 6); g.fill();
  // seat
  g.fillStyle = '#17121F'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(382, 338 + by); g.quadraticCurveTo(440, 300 + by, 500, 332 + by); g.quadraticCurveTo(470, 360 + by, 382, 350 + by); g.closePath(); g.fill(); g.stroke();
  // handlebar + stem
  g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); g.moveTo(headT[0] + 6, headT[1] + 6); g.lineTo(headT[0] + 14, 250 + by); g.quadraticCurveTo(headT[0] + 18, 215 + by, headT[0] - 56, 222 + by); g.stroke();
  g.strokeStyle = '#8A8493'; g.lineWidth = 8; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.roundRect(headT[0] - 90, 210 + by, 50, 24, 10); g.fill();
  // purple ribbon streaming back
  const rw = Math.sin(S.roll * 1.5) * 14; g.fillStyle = '#8E3FD6'; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.moveTo(headT[0] - 60, 220 + by); g.quadraticCurveTo(headT[0] - 120, 200 + by + rw, headT[0] - 180, 240 + by - rw); g.lineTo(headT[0] - 170, 270 + by - rw); g.quadraticCurveTo(headT[0] - 110, 240 + by + rw, headT[0] - 56, 240 + by); g.closePath(); g.fill(); g.stroke();
  // bell (jingles)
  const bs = S.bell ? Math.sin(S.bell * 30) * 0.2 : 0;
  g.save(); g.translate(headT[0] - 6, 206 + by); g.rotate(bs); g.fillStyle = '#E8C84A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 24, Math.PI, 0); g.lineTo(26, 6); g.lineTo(-26, 6); g.closePath(); g.fill(); g.stroke(); g.restore();
  // headlamp = Rani's face
  const lx = 862, ly = 330 + by;
  g.fillStyle = '#4A3F66'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(lx - 10, ly, 52, 64, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#FFE9A8'; g.beginPath(); g.ellipse(lx + 26, ly, 34, 54, 0, 0, 7); g.fill(); g.stroke();
  const t = S.talk, bl = S.blink;
  // big eye on the lamp glass
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(lx + 24, ly - 8, 26, 33 * (1 - bl * 0.8), 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(lx + 32, ly - 4, 11, 15 * (1 - bl * 0.8), 0, 0, 7); g.fill();
  const lid = S.mood === 'sulk' ? 20 : S.mood === 'drama' ? 6 : 0;
  g.fillStyle = '#4A3F66'; if (lid) { g.beginPath(); g.rect(lx - 6, ly - 44, 62, lid + 6); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(lx - 4, ly - 38 + lid); g.lineTo(lx + 54, ly - 38 + lid + (S.mood === 'sulk' ? 0 : -8)); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(lx + 0, ly - 54 - (S.mood === 'drama' ? 12 : 0)); g.quadraticCurveTo(lx + 28, ly - 66 - (S.mood === 'drama' ? 16 : 0), lx + 54, ly - 50); g.stroke();   // eyebrow
  // mouth (a little opening under the lamp)
  g.fillStyle = '#3A1A2A'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(lx + 22, ly + 38, 14 + t * 6, 4 + t * 12, 0, 0, 7); g.fill(); g.stroke();
  if (S.sweat) { g.fillStyle = '#8FD3F4'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(lx - 40, ly - 64); g.quadraticCurveTo(lx - 22, ly - 40, lx - 40, ly - 28); g.quadraticCurveTo(lx - 58, ly - 40, lx - 40, ly - 64); g.fill(); g.stroke(); }
  // tiny "dabba/bag" on carrier when asked
  if (S.bag) { g.fillStyle = '#8E3FD6'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(190, 250 + by, 150, 110, 24); g.fill(); g.stroke(); g.fillStyle = '#E8C84A'; g.beginPath(); g.roundRect(190, 220 + by, 150, 36, 18); g.fill(); g.stroke(); }
  g.restore();
}
