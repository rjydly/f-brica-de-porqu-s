// «The smoke alarm wakes you up. Never just open the door.» La alarma, con cara, chilla en el techo; Nora sale disparada de la cama con el pelo de punta y corre hacia la puerta: prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, alarma, cuarto, polvo, prohibido, puerta, sombra, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, NUNCA = f.en("never"), ABRIR = f.en("open");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, NUNCA - 0.35, NUNCA + 0.15)), salta = p.rango(t, 0.05, 0.55), w = Math.sin(t * 9), [a, b] = tiembla(t, 0.1, 0.6, 22), corre = p.rango(t, NUNCA - 0.45, ABRIR), nx = p.mezcla(300, 1240, corre), en = t < NUNCA - 0.45, ny = en ? 1500 - 330 * Math.abs(Math.sin(t * 6)) * (0.35 + 0.65 * (1 - salta)) : 1810, k = t > ABRIR - 0.05 ? p.rebota(p.rango(t, ABRIR - 0.05, ABRIR + 0.15)) : 0;
  p.pantalla(c, { x: p.mezcla(540, 1330, v) + a, y: 1090 + b, zoom: p.recorrido([[0, 1.06], [NUNCA, 1.02], [ABRIR, 1.1], [f.hasta + 0.4, 1.2]])(t) }, () => {
    cuarto(c, t, { luz: 0.35 + 0.35 * Math.sin(t * 12) }); alarma(c, 850, 800, 0.95, t); e.objeto(c, (c) => { e.caja(c, -260, 1200, 90, 660, 30, "#8a5a44"); e.caja(c, -220, 1500, 960, 330, 50, "#6b7fe0"); e.caja(c, -190, 1430, 260, 130, 50, "#fff"); }); puerta(c, 1580, 1760, 1, t); sombra(c, nx, 1816, 140); if (!en) polvo(c, nx - 90, 1810, 160, (t * 2.6) % 1, { dir: -1 }); e.objeto(c, (c) => { const r = p.persona(c, e, { x: nx, suelo: ny, alto: 780, quien: NORA, pose: en ? "cae" : corre < 1 ? "corre" : "quieto", ritmo: 1.4, cara: "susto", mira: 1, giro: 0.06 * w, t, ...(corre >= 1 ? { manoD: [1500, 1360] } : {}) }); if (en) { const [X, Y] = r.cabeza, R = r.radio; for (let i = 0; i < 7; i++) { const g = -2.6 + i * 0.35; e.pieza(c, (h) => p.poligono(h, [[X + R * 0.8 * Math.cos(g - 0.16), Y + R * 0.86 * Math.sin(g - 0.16)], [X + R * 1.75 * Math.cos(g), Y + R * 1.75 * Math.sin(g)], [X + R * 0.8 * Math.cos(g + 0.16), Y + R * 0.86 * Math.sin(g + 0.16)]]), p.GENTE.nora.colorPelo ?? "#7a3f22"); } } }); if (en) e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-40, 1560); g.quadraticCurveTo(200, 1420 + 30 * w, 760, 1540); g.lineTo(780, 1780); g.quadraticCurveTo(300, 1700, -60, 1790); g.closePath(); }, "#ff9ad0"); }); prohibido(c, 1580, 1270, 170, k);
  });
}
