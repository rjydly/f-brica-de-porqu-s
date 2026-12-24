// «Send this to someone who won’t make it to February.» Bruno ronca encima de la esterilla, abrazado a una pesa; el elefante, de puntillas, lo tapa con una manta y se queda dormido encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, elefante, sombra, texto } from "../comun.js";
const f = voz.frase(16);
export const empieza = "send@16", ALGUIEN = f.en("someone"), FEB = f.en("february");
export function pinta(c, t) {
  const g = p.suaviza(p.rango(t, f.desde + 0.1, ALGUIEN + 0.5)), m = p.rebota(p.rango(t, FEB - 0.35, FEB + 0.05)), w = Math.sin(t * 3), ex = p.mezcla(-420, 90, g);
  p.pantalla(c, { x: 540, y: 1090, zoom: p.recorrido([[f.desde, 1.2], [ALGUIEN, 1.02], [FEB, 1.04], [f.hasta + 0.7, 1.16]])(t) }, () => {
    c.fillStyle = "#4b4a9c"; c.fillRect(-900, -900, 2900, 2500); c.fillStyle = "#5554aa"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 2500); c.fillStyle = "#8a5a44"; c.fillRect(-900, 1560, 2900, 1600); e.objeto(c, (c) => { e.caja(c, 660, 640, 300, 340, 16, "#ffffff"); e.caja(c, 660, 640, 300, 100, 16, "#c9303f"); }); texto(c, 810, 696, "JAN", 80, { color: "#fff", contorno: "#7a1f2e" }); texto(c, 810, 860, String(3 + Math.floor(p.rango(t, f.desde, f.hasta) * 2)), 170, { color: "#1f1b3d", contorno: "#ffffff" });
    elefante(c, ex, 1700 - 30 * Math.abs(Math.sin(t * 8)) * (g < 1 ? 1 : 0), 0.85, t, { quieto: g < 1 ? 0.4 : 1, ritmo: 0.6, boca: "feliz", miraY: 0.8, cierra: t > FEB + 0.3 ? 1 : 0, manta: "#ff5c9c", trompa: 0 }); e.objeto(c, (c) => e.caja(c, 180, 1800, 860, 40, 20, "#2fc77e")); sombra(c, 610, 1850, 380); const r = {}; e.objeto(c, (c) => { Object.assign(r, p.persona(c, e, { x: 960, suelo: 1770, alto: 760, quien: BRUNO, pose: "tumbado", mira: 1, cara: "dormido", t })); });
    e.objeto(c, (c) => { if (t > FEB - 0.35) { const y = p.mezcla(1240, 1640 + 10 * w, m); e.pieza(c, (h) => { h.beginPath(); h.moveTo(430, y + 60); h.quadraticCurveTo(700, y - 40 + 16 * w, 1000, y + 40); h.lineTo(1040, y + 200); h.quadraticCurveTo(700, y + 160, 400, y + 200); h.closePath(); }, "#ffc93c"); c.fillStyle = "#ff7a3d"; for (let i = 0; i < 5; i++) { p.circulo(c, 510 + i * 110, y + 90 + 10 * Math.sin(i), 24); c.fill(); } } });
    for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1; texto(c, 800 + 110 * q, 1450 - 360 * q, "Z", 80 + 70 * q, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q), ang: 0.15 * w }); }
  });
}
