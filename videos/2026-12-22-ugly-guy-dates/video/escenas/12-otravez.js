// «Research shows that repeatedly seeing a face cuts down fear and builds attraction.» Teo aparece en la parada, en el ascensor y en el café: Nora pasa del susto al flechazo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, corazones, rayas } from "../comun.js";
const f = voz.frase(11);
export const empieza = "research@11", CORTES = [f.desde, f.en("repeatedly"), f.en("cuts"), f.en("builds")], MIEDO = f.en("fear"), AMOR = f.en("attraction");
const caja = (c, x, y, w, h, r, col, op) => e.caja(c, x, y, w, h, r, col, op);
const SITIOS = [
  (c, t) => { e.cielo(c, { tiempo: "despejado", t }); c.fillStyle = "#9aa6c9"; for (const [x, w, h] of [[0, 220, 520], [250, 190, 680], [700, 200, 600], [900, 240, 460]]) { c.fillRect(x, 1400 - h, w, h); } c.fillStyle = "#c9d2e8"; c.fillRect(-300, 1400, 1700, 800); c.fillStyle = "#8c97b5"; c.fillRect(-300, 1720, 1700, 500);
    e.objeto(c, (c) => { caja(c, 40, 700, 26, 960, 8, "metal"); caja(c, 1010, 700, 26, 960, 8, "metal"); caja(c, 0, 660, 1080, 60, 20, "#ff5c5c"); c.fillStyle = "rgba(190,232,255,0.45)"; c.fillRect(66, 720, 944, 720); caja(c, 430, 560, 220, 96, 20, "#3aa0ff"); c.fillStyle = "#fff"; c.font = e.letra("fuerte", 64); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("BUS", 540, 610); }); },
  (c, t) => { c.fillStyle = "#8f7a5c"; c.fillRect(-300, -300, 1700, 2600); c.fillStyle = "#b09a78"; for (let i = 0; i < 6; i++) { p.rectRedondo(c, 20 + i * 180, 420, 150, 980, 16); c.fill(); } caja(c, -60, 1130, 1200, 34, 14, "#d4a64a"); c.fillStyle = "#5e4d3a"; c.fillRect(-300, 1560, 1700, 800); e.objeto(c, (c) => { caja(c, 420, 545, 240, 100, 20, "#23233f"); c.fillStyle = "#ff5c5c"; c.font = e.letra("fuerte", 72); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(3 + Math.floor(t * 4) % 6), 540, 598); }); },
  (c, t) => { c.fillStyle = "#ffd9a8"; c.fillRect(-300, -300, 1700, 2600); c.fillStyle = "#ffcb8c"; for (let i = 0; i < 7; i++) c.fillRect(i * 170 - 40, -300, 80, 1900); e.objeto(c, (c) => { caja(c, 90, 545, 900, 160, 24, "#3c5a4a"); c.fillStyle = "#fff"; c.font = e.letra("fuerte", 84); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("COFFEE", 540, 628); }); for (const x of [200, 880]) { c.strokeStyle = e.color.contorno; c.lineWidth = 8; c.beginPath(); c.moveTo(x, 300); c.lineTo(x, 850 + 8 * Math.sin(t * 3)); c.stroke(); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - 70, 930); g.quadraticCurveTo(x, 800, x + 70, 930); g.closePath(); }, "#ff7a3d")); } c.fillStyle = "#b5754a"; c.fillRect(-300, 1560, 1700, 800); },
];
export function pinta(c, t) {
  const k = Math.max(0, CORTES.filter((T) => t >= T).length - 1), T = CORTES[k], sitio = Math.min(k, 2), pasa = p.rango(t, T, T + 0.16);
  c.save(); if (k > 0 && pasa < 1) c.translate(700 * (1 - p.llega(pasa)), 0);
  const zoom = k === 3 ? p.entre(t, T, AMOR + 0.2, 1.02, 1.12, p.suaviza) : 1.03;
  p.pantalla(c, { x: 540, y: 1000, zoom }, () => {
    SITIOS[sitio](c, t);
    // Teo asoma cada vez por un sitio: por la derecha, desde abajo, por la derecha con dos cafés
    const s = T + (k === 0 ? 0.45 : 0.1), u = p.rebota(p.rango(t, s, s + 0.3)), quieta = t < s + 0.06, b = 14 * Math.abs(Math.sin(t * 8));
    const nx = k === 3 ? 340 : 320, tx = k === 1 ? 770 : p.mezcla(1350, 760, k === 3 ? 1 : u), ty = k === 1 ? p.mezcla(2700, 1690, u) : 1690;
    const miedo = k === 0 && !quieta, amor = k === 3;
    e.objeto(c, (c) => p.persona(c, e, { x: nx - (miedo ? 30 * p.llega(p.rango(t, s, s + 0.2)) : 0) + (amor ? 40 * p.suaviza(p.rango(t, T, AMOR)) : 0), suelo: 1690 - (miedo ? 90 * p.latido(t, s + 0.16, 0.26) : amor ? b : 0), alto: 960, quien: NORA, pose: miedo ? "cae" : k === 1 ? (quieta ? "quieto" : "piensa") : amor ? "cabeza" : quieta ? "quieto" : "saluda", cara: miedo ? "grito" : k === 1 ? (quieta ? "normal" : "duda") : amor ? "contento" : quieta ? "normal" : "feliz", mira: quieta && k < 3 ? -0.5 : 1, t }));
    e.objeto(c, (c) => p.persona(c, e, { x: tx - (amor ? 40 * p.suaviza(p.rango(t, T, AMOR)) : 0), suelo: ty - (amor ? b : 0), alto: 980, quien: TEO, pose: "saluda", ritmo: 1.7, cara: "contento", mira: -1, giro: 0.06 * Math.sin(t * 9), t }));
    if (k >= 2) corazones(c, 540, 880, t, { n: amor ? 12 : 5, ancho: 700, alto: 380, tam: amor ? 100 : 66, desde: s });
  });
  c.restore();
  if (k > 0 && t < T + 0.2) rayas(c, t, { dir: -1, n: 14, color: "rgba(255,255,255,0.75)" });
  // los dos medidores
  const mi = p.recorrido([[T0, 0.95], [CORTES[1], 0.95], [CORTES[1] + 0.4, 0.62], [MIEDO, 0.55], [MIEDO + 0.3, 0.06]])(t), am = p.recorrido([[T0, 0.05], [CORTES[2], 0.12], [CORTES[2] + 0.3, 0.4], [CORTES[3], 0.45], [AMOR + 0.35, 1]])(t);
  const M = (y, s, v, col) => e.objeto(c, (c) => { e.caja(c, 120, y, 840, 92, 40, "#23233f"); e.caja(c, 132, y + 12, Math.max(70, 816 * v), 68, 30, col, { plano: true, sinBorde: true }); c.font = e.letra("fuerte", 54); c.textAlign = "left"; c.textBaseline = "middle"; c.lineWidth = 12; c.lineJoin = "round"; c.strokeStyle = "#23233f"; c.strokeText(s, 164, y + 49); c.fillStyle = "#fff"; c.fillText(s, 164, y + 49); });
  M(1455, "FEAR", mi, "#ff3b4e"); M(1565, "ATTRACTION", am, "#ff4d9e");
}
const T0 = f.desde;
