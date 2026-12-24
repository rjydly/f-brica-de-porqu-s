// «Nobody asks how long. And nobody wants to know.» Los tres se tapan la nariz y silban mirando al techo; del baño sale una nubecita verde.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, fiesta, gente, ojos, puerta, sombra, texto } from "../comun.js";
import { letreroWC } from "./05-banyo.js";
const f = voz.frase(6);
export const empieza = "nobody@6", LARGO = f.en("long"), SABER = f.en("know");
export function pinta(c, t) {
  const w = Math.sin(t * 5), n = p.rango(t, LARGO - 0.1, f.hasta + 0.3);
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1], [LARGO, 1.08], [f.hasta + 0.4, 1.2]])(t) }, () => {
    fiesta(c, t, { luces: 0 }); puerta(c, 200, 1660, 0.84, 0.05 + 0.03 * w, "#ff9ad0"); letreroWC(c, 200, 830, 0.95, t); [[330, IRIS, 0], [590, BRUNO, 1], [850, LOLA, 2]].forEach(([x, q, i]) => { sombra(c, x, 1926, 150); const s = i * 0.3, tapa = t > f.desde + 0.25 + i * 0.12; gente(c, q, { x, suelo: 1920, alto: 850 + 30 * (i % 2), pose: "quieto", cara: tapa ? "ahogo" : "duda", mira: i === 2 ? 1 : 0.8 * Math.sin(t * 2 + i), miraY: -1, giro: 0.05 * Math.sin(t * 5 + i), t, ...(tapa ? { manoD: [x + 14, i % 2 ? 1390 : 1410] } : {}) }); });
    if (n > 0) { const X = p.mezcla(260, 640, n), Y = p.mezcla(1300, 900, n) + 20 * w; c.save(); c.globalAlpha = p.rango(n, 0, 0.15); e.objeto(c, (c) => { for (let i = 0; i < 7; i++) e.bola(c, X + 90 * Math.cos(i * 0.9 + t), Y + 50 * Math.sin(i * 0.9 + t), 62 + 6 * Math.sin(t * 4 + i), "#a8d86b"); }); c.fillStyle = "#a8d86b"; p.ovalo(c, X, Y, 110, 70); c.fill(); ojos(c, X, Y - 6, 0.8, t, { boca: "risa", mira: 0.6 }); c.restore(); } for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; texto(c, 920 + 60 * Math.sin(q * 6), 1000 - 300 * q, i % 2 ? "♪" : "♫", 100, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); }
  });
}
