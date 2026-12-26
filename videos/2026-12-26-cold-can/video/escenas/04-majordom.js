// «The fridge? Ten hours. They'd have to sleep over.» La nevera, de mayordomo, ofrece: 10 horas; los invitados aparecen en pijama.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, reloj, nevera, sombra, texto, letrero, NORA, BRUNO, LOLA } from "../comun.js";
const f = voz.frase(4);
export const empieza = "the@4", DEU = f.en("ten"), DORMIR = f.en("sleep");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [DEU, 1], [DORMIR, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("they'd") - 0.05; fondo(c, n ? "#3a4a8c" : "#bfe6ff", n ? "#42539a" : "#b0dcfa", 1960, n ? "#28366e" : "#7fa8d8"); sombra(c, n ? 820 : 640, 2014, 230); nevera(c, n ? 820 : 640, 2010, 0.98, t, { pajarita: 1, boca: n ? "feliz" : "listo", cejas: 0.3, mira: n ? -0.8 : -0.4, cierra: 0 }); if (!n) { reloj(c, 230, 1560, 170, t * 2.2, t, { boca: "o", cejas: -0.4, col: "#ffb52e" }); letrero(c, 540, 850, "10 HOURS", 150, { fondo: "#ff4f5c", color: "#fff", k: entra(t, DEU - 0.08), ang: -0.03 }); return; } [[NORA, 0, "#ff9cc0"], [BRUNO, 1, "#8fdcff"], [LOLA, 2, "#ffd23f"]].forEach(([Q, i, col]) => { const X = 130 + i * 215, Y = 2060 + (i % 2) * 90, g = gente(c, { ...Q, ropa: col, franja: "#fff", pantalon: col }, { x: X, suelo: Y, alto: 760, pose: "quieto", cara: "dormido", giro: 0.1 * Math.sin(t * 2 + i), t: t + i }), [x, y] = g.cabeza, R = g.radio; e.objeto(c, (c) => { e.pieza(c, (k) => { k.beginPath(); k.moveTo(x - R * 0.85, y - R * 0.45); k.quadraticCurveTo(x - R * 0.5, y - R * 1.5, x + R * 1.1, y - R * 1.35); k.quadraticCurveTo(x + R * 0.7, y - R, x + R * 0.85, y - R * 0.45); k.closePath(); }, col); e.bola(c, x + R * 1.1, y - R * 1.3, R * 0.2, "#fff"); }); }); for (let i = 0; i < 5; i++) { const q = (t * 0.6 + i / 5) % 1; texto(c, 200 + i * 110 + 40 * q, 1380 - 280 * q, "z", 60 + 80 * q, { color: "#fff" }); } letrero(c, 540, 850, "sleepover?", 130, { fondo: "#ffd23f", k: entra(t, DORMIR - 0.2), ang: 0.03 });
  });
}
