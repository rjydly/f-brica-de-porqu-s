// «I know. Your legs already started.» De cintura para arriba, Nora disimula; la cámara baja y sus piernas ya corren solas, en rueda de dibujos animados, levantando polvo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bosque, mochila, osoPie, polvo, rayas, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "I@2", PIERNAS = f.en("legs"), YA = f.en("started");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, PIERNAS - 0.2, PIERNAS + 0.2)), w = Math.sin(t * 40), g = t * 26, x = 520 + 5 * w, S = 1800;
  p.pantalla(c, { x: 540, y: p.mezcla(960, 1110, v), zoom: p.recorrido([[f.desde - 0.4, 1.4], [PIERNAS - 0.2, 1.34], [PIERNAS + 0.2, 1.12], [f.hasta + 0.5, 1.26]])(t) }, () => {
    bosque(c, t); osoPie(c, 990, 1560, 0.62, t, { mira: -1, ladea: 0.12 * Math.sin(t * 6) }); if (v > 0.5) rayas(c, t, { dir: 1, n: 10, y0: 1100, y1: 1700 }); for (const d of [0, 0.33, 0.66]) polvo(c, x - 200, S, 230, (t * 2.4 + d) % 1, { dir: -1 });
    sombra(c, x, S + 6, 210); mochila(c, x - 40, S - 40, 1000); c.save(); c.beginPath(); c.rect(-600, -600, 2400, S - 300 + 600); c.clip(); e.objeto(c, (c) => p.persona(c, e, { x, suelo: S - 40, alto: 1000, quien: NORA, pose: "quieto", cara: v > 0.4 ? "preocupado" : "feliz", mira: v > 0.4 ? 0 : 1, miraY: v > 0.4 ? 1 : 0, giro: 0.02 * w, t, manoI: v > 0.4 ? [x - 130, S - 330] : undefined, manoD: v > 0.4 ? [x + 130, S - 330] : undefined })); c.restore();
    // la rueda de piernas
    e.objeto(c, (c) => { for (let i = 0; i < 6; i++) { const a = g + (i * Math.PI) / 3; c.save(); c.globalAlpha = 0.55 + 0.45 * (i % 2); c.strokeStyle = "#1f1b3d"; c.lineWidth = 74; c.lineCap = "round"; const X = x + Math.cos(a) * 120, Y = S - 170 + Math.sin(a) * 110; c.beginPath(); c.moveTo(x, S - 290); c.quadraticCurveTo(x + Math.cos(a - 0.7) * 110, S - 210 + Math.sin(a - 0.7) * 60, X, Y); c.stroke(); c.strokeStyle = NORA.pantalon; c.lineWidth = 56; c.stroke(); c.translate(X, Y); c.rotate(a + 1.57); e.pieza(c, (g) => p.ovalo(g, 26, 0, 66, 36), NORA.zapatos); c.restore(); } }); c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 12; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x, S - 170, 190 + i * 26, g * 0.7 + i * 2, g * 0.7 + i * 2 + 1.1); c.stroke(); }
  });
}
