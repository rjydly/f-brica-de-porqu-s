// «Because your guests are coming up the stairs. And the drinks have been in the car since Tuesday.» Los invitados suben la escalera; corte al maletero: latas tostándose desde el martes.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, rayos, entra, llauna, vapor, escalera, texto, letrero, NORA, BRUNO, LOLA } from "../comun.js";
const f = voz.frase(3);
export const empieza = "because@3", ESCALA = f.en("stairs"), COTXE = f.en("car"), DIMARTS = f.en("tuesday");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1], [ESCALA, 1.05], [f.en('and') - 0.1, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.1; if (!n) { fondo(c, "#ffd6e6", "#ffcadf", 2700, "#c98a5a"); escalera(c, -40, 2060, 7, 170, 120); const q = p.rango(t, f.desde, FIN) * 3.2; [[NORA, 0], [BRUNO, 1], [LOLA, 2]].forEach(([Q, i]) => { const k = q + 3.4 - i * 1.5, j = Math.floor(k), z = p.suaviza(k - j), X = -40 + 85 + (j + z) * 170, Y = 2060 - (j + 1 + z) * 120 - 40 * Math.sin(z * 3.14); gente(c, Q, { x: X, suelo: Y, alto: 640, pose: "camina", cara: "contento", mira: 0.6, t: t + i * 0.2 }); }); letrero(c, 540, 850, "party time!", 130, { fondo: "#ffd23f", k: entra(t, f.desde + 0.1), ang: -0.03 }); return; }
    rayos(c, t, "#ff9c5a", "#ff8f48", 1500); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(90, 1420); g.quadraticCurveTo(540, 1240 + 6 * w, 990, 1420); g.lineTo(930, 1060); g.quadraticCurveTo(540, 940, 150, 1060); g.closePath(); }, "#4a86c8"); e.caja(c, 50, 1420, 980, 520, 60, "#5a96d8"); e.caja(c, 120, 1460, 840, 330, 30, "#23233f"); }); for (let i = 0; i < 4; i++) { const X = 230 + i * 205; llauna(c, X, 1800 + 6 * Math.sin(t * 8 + i), 0.72, t + i, { frio: 0, boca: i % 2 ? "o" : "mal", cejas: -0.8, mira: 0.5 * Math.sin(t * 2 + i), cierra: i === 2 ? 1 : 0 }); vapor(c, X, 1420, t + i * 0.3, 0.9, "255,220,180"); } e.objeto(c, (c) => { e.caja(c, 20, 1800, 1040, 170, 50, "#5a96d8"); e.caja(c, 400, 1840, 280, 90, 10, "#fff"); for (const q of [120, 890]) e.caja(c, q, 1840, 90, 60, 20, "#ff5c5c"); }); texto(c, 540, 1888, "HOT 247", 56); letrero(c, 540, 850, t > DIMARTS - 0.2 ? "since TUESDAY" : "the drinks:", 116, { fondo: t > DIMARTS - 0.2 ? "#ff4f5c" : "#fff", color: t > DIMARTS - 0.2 ? "#fff" : undefined, k: entra(t, t > DIMARTS - 0.2 ? DIMARTS - 0.2 : f.en("and") - 0.05), ang: 0.03 });
  });
}
