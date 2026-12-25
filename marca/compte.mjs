// Les imatges del compte, Panic for a Minute (@panicforaminute): la foto de perfil i el bàner de YouTube.
//   node marca/compte.mjs   → marca/perfil-panic.png i marca/banner-youtube.png
import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import * as p from "#pincel";
import { CASA } from "../nucleo/base.mjs";
import { cargaEstilo, estilo as e } from "../nucleo/estilo-vivo.js";

const TINTA = "#1f1b3d", GROC = "#ffc531", VERMELL = "#f2404f";
await cargaEstilo("viva");
const { osoCorre } = await import("../videos/2026-12-24-bear-trail/video/comun.js");
const { apofis } = await import("../videos/2026-12-25-friday-asteroid/video/comun.js");
const { tibu } = await import("../videos/2026-12-25-shark-attack/video/comun.js");
const { lunes } = await import("../videos/2026-12-25-saddest-monday/video/comun.js");

const tira = (c, pts, w, col) => { for (const [q, W] of [[TINTA, w + 22], [col, w]]) { c.strokeStyle = q; c.lineWidth = W; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(pts[0], pts[1]); c.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); c.stroke(); } };

// El rellotge en pànic, centrat a 0,0; l'esfera fa 300 de radi.
function rellotge(c) {
  c.lineCap = "round";
  e.objeto(c, (c) => {
    e.caja(c, -46, -400, 92, 110, 20, "#c9cfe0"); e.caja(c, -84, -446, 168, 78, 30, VERMELL);
    c.save(); c.rotate(0.72); e.caja(c, -36, -372, 72, 84, 20, VERMELL); c.restore();
    e.bola(c, 0, 0, 312, VERMELL, { grosor: 22 });
    e.bola(c, 0, 0, 246, "#ffffff", { grosor: 18 });
  });
  c.strokeStyle = "#c3c8dc"; c.lineWidth = 15;
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; if (i > 3 && i < 9) continue; c.beginPath(); c.moveTo(Math.sin(a) * 205, -Math.cos(a) * 205); c.lineTo(Math.sin(a) * 222, -Math.cos(a) * 222); c.stroke(); }
  for (const [x, r, dx, dy, pu] of [[-92, 88, 14, 16, 30], [94, 96, -20, -22, 26]]) { e.bola(c, x, -62, r, "#fff", { grosor: 17 }); c.fillStyle = TINTA; p.circulo(c, x + dx, -62 + dy, pu); c.fill(); c.fillStyle = "#fff"; p.circulo(c, x + dx + 9, -62 + dy - 9, 9); c.fill(); }
  c.fillStyle = "#7a1f3a"; c.strokeStyle = TINTA; c.lineWidth = 17; c.beginPath(); c.ellipse(0, 122, 66, 82, 0, 0, 6.283); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.ellipse(0, 122, 58, 74, 0, 0, 6.283); c.clip(); c.fillStyle = "#ff7a92"; p.ovalo(c, 0, 190, 52, 40); c.fill(); c.restore();
  for (const q of [-1, 1]) { tira(c, [q * 300, 40, q * 400, 190, q * 200, 124], 56, VERMELL); e.objeto(c, (c) => { for (let i = 0; i < 3; i++) { c.save(); c.translate(q * 176, 92); c.rotate(q * (-0.62 + i * 0.36)); e.caja(c, -22, -92, 44, 100, 22, "#fff"); c.restore(); } e.bola(c, q * 184, 118, 54, "#fff"); }); }
  e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(262, -268); g.quadraticCurveTo(336, -170, 270, -140); g.quadraticCurveTo(202, -160, 262, -268); g.closePath(); }, "#6fd0ff"));
}

{ // perfil: quadrat; cada xarxa el retalla en cercle
  const L = createCanvas(1080, 1080), c = L.getContext("2d");
  c.fillStyle = GROC; c.fillRect(0, 0, 1080, 1080); c.save(); c.translate(540, 540); c.fillStyle = "#ffd257";
  for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 900, i * 0.5236, i * 0.5236 + 0.26); c.closePath(); c.fill(); }
  c.translate(0, 34); c.scale(1.18, 1.18); rellotge(c); c.restore();
  writeFileSync(join(CASA, "marca", "perfil-panic.png"), L.toBuffer("image/png"));
}

{ // bàner 2560 × 1440. Al mòbil només es veu el centre (1546 × 423); a l'ordinador, la franja sencera de 423 d'alt; a la tele, tot
  const L = createCanvas(2560, 1440), c = L.getContext("2d"), t = 0.35, G = p.GENTE;
  c.fillStyle = "#5546b8"; c.fillRect(0, 0, 2560, 1440); c.save(); c.translate(1280, 720); c.fillStyle = "#6152c8";
  for (let i = 0; i < 18; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1700, i * 0.349, i * 0.349 + 0.175); c.closePath(); c.fill(); } c.restore();
  c.fillStyle = "#3b2f8c"; p.ovalo(c, 1280, 1500, 1900, 520); c.fill();
  const ombra = (x, y, w) => { c.fillStyle = "rgba(20,14,60,0.35)"; p.ovalo(c, x, y, w, w * 0.16); c.fill(); };
  const gent = (quien, op) => { ombra(op.x, op.suelo + 4, 120); e.objeto(c, (c) => p.persona(c, e, { quien, t, ...op })); };
  apofis(c, 2090, 260, 150, t, {});
  ombra(70, 1050, 230); osoCorre(c, 40, 1040, 0.62, t, {});
  gent({ ...G.bruno, ropa: "#4f8cff", franja: "#ffd23f" }, { x: 505, suelo: 1060, alto: 480, pose: "corre", cara: "grito", mira: 0.6 });
  gent({ ...G.nora, ropa: "#ff8a3c", franja: "#fff" }, { x: 742, suelo: 1070, alto: 480, pose: "cabeza", cara: "grito", mira: 0.2 });
  gent({ ...G.lola, ropa: "#ffb52e", franja: "#fff" }, { x: 1818, suelo: 1070, alto: 480, pose: "arriba", cara: "grito", mira: -0.2 });
  gent({ ...G.samir, ropa: "#5cc86a", franja: "#fff" }, { x: 2050, suelo: 1060, alto: 500, pose: "cubierto", cara: "susto", mira: -0.6 });
  ombra(2350, 1052, 150); lunes(c, 2350, 1048, 0.74, t, { boca: "risa", cejas: 0.8, mira: -0.7 });
  const ona = (y, col, f) => { c.fillStyle = col; c.strokeStyle = TINTA; c.lineWidth = 12; c.beginPath(); c.moveTo(-40, 1500); for (let x = -40; x <= 2600; x += 20) c.lineTo(x, y + 16 * Math.sin(x / 62 + f)); c.lineTo(2600, 1500); c.closePath(); c.fill(); c.stroke(); };
  ona(1210, "#3fa9f5", 0); tibu(c, 1240, 1270, 0.62, t, { mira: 1, abre: 0.7, cara: "risa" }); ona(1330, "#2b8be0", 2);
  const lletra = (s, y, tam, col, vora) => { c.font = e.letra("fuerte", tam); c.textAlign = "center"; c.textBaseline = "alphabetic"; c.lineJoin = "round"; c.strokeStyle = TINTA; c.lineWidth = vora; if (tam > 60) c.strokeText(s, 1280, y + 8); c.strokeText(s, 1280, y); c.fillStyle = col; c.fillText(s, 1280, y); };
  lletra("PANIC", 700, 214, GROC, 40); lletra("FOR A MINUTE", 822, 118, "#ffffff", 32); lletra("then you'll know what to do", 886, 50, "#ffd9e6", 18);
  c.save(); c.translate(1280, 300); c.scale(0.5, 0.5); rellotge(c); c.restore();
  writeFileSync(join(CASA, "marca", "banner-youtube.png"), L.toBuffer("image/png"));
}
