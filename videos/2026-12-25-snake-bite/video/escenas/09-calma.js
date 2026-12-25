// «Sit down. Stay still. Stay calm. Yes, calm. With two holes in your leg.» Teo, sentado, medita; flota un «ommm»; le tiembla un ojo cada vez más; al final mira los dos agujeros.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, campo, gente, sombra, texto } from "../comun.js";
const f = voz.frase(9);
export const empieza = "sit@9", QUIETO = f.en("still"), SI = f.en("yes"), AGUJEROS = f.en("holes");
export function pinta(c, t) {
  const n = t > AGUJEROS - 0.15, w = Math.sin(t * 2.6), s = p.rango(t, SI, AGUJEROS);
  p.pantalla(c, { x: 540, y: p.mezcla(1150, 1230, p.rango(t, SI, f.hasta)), zoom: p.recorrido([[f.desde, 1.08], [QUIETO, 1], [f.hasta + 0.4, 1.26]])(t) }, () => {
    campo(c, t); c.save(); c.globalAlpha = 0.35; c.fillStyle = "#fff"; for (const r of [560, 420]) { p.circulo(c, 540, 1420, r + 16 * w); c.fill(); } c.restore(); sombra(c, 540, 1966, 260); e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[230, 1960], [270, 1850], [810, 1850], [850, 1960]], 30), "#9a8f9c")); gente(c, TEO, { x: 540 + s * 4 * Math.sin(t * 46), suelo: 1950, alto: 1060, pose: "sentado", cara: n ? "grito" : s > 0.2 ? "ahogo" : "dormido", mira: 0, miraY: n ? 1 : 0, giro: 0.02 * w, t }); e.objeto(c, (c) => { for (const q of [-18, 18]) e.bola(c, 650 + q, 1790, 13, "#ff3b4e", { grosor: 6 }); }); if (!n) for (let i = 0; i < 3; i++) { const u = (t * 0.45 + i / 3) % 1; texto(c, i % 2 ? 860 : 220, 1300 - 420 * u, "ommm", 90, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * u), ang: (i % 2 ? 0.1 : -0.1) + s * 0.1 * Math.sin(t * 40) }); }
  });
}
