// «It might even charge, and turn away at the last second. It’s a bluff.» El oso embiste levantando tierra, cada vez más grande... frena a un palmo, sopla, y la gorra... ¡«BLUFF»! Se da la vuelta silbando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bosque, cabezaOso, estallido, osoCorre, polvo, rayas, texto, tiembla, mochila, sombra } from "../comun.js";
const f = voz.frase(11);
export const empieza = "it@11", CARGA = f.en("charge"), GIRA = f.en("turn"), ULTIMO = f.en("last"), FAROL = f.en("bluff");
export function pinta(c, t) {
  const fin = ULTIMO + 0.1, gi = t > fin + 0.35, u = p.rango(t, CARGA - 0.4, fin), X = 250, ox = gi ? p.mezcla(760, 1300, p.rango(t, fin + 0.35, f.hasta + 0.9)) : p.mezcla(1700, 760, u * u * 0.5 + u * 0.5), [a, b] = t < fin ? [7 * Math.sin(t * 47) * u, 9 * Math.cos(t * 41) * u] : tiembla(t, fin, 0.35, 34), vi = p.rango(t, fin, fin + 0.08) * (1 - p.rango(t, fin + 0.4, fin + 0.7)), w = Math.sin(t * 9), S = 1840;
  p.pantalla(c, { x: p.recorrido([[f.desde, 640], [CARGA, 620], [fin, 470], [f.hasta + 0.6, 540]])(t) + a, y: 1070 + b, zoom: p.recorrido([[f.desde, 0.96], [GIRA, 1.08], [fin, 1.26], [FAROL, 1], [f.hasta + 0.6, 1.06]])(t) }, () => {
    bosque(c, t); if (t < fin) rayas(c, t, { dir: -1, n: 14, y0: 900, y1: 1800 }); sombra(c, ox, 1786, 330); if (t < fin + 0.3) for (const d of [0, 0.33, 0.66]) polvo(c, ox + 330, 1780, 300, (t * 2.6 + d) % 1, { dir: 1 }); osoCorre(c, ox, 1780, 1.05, t, { dir: gi ? 1 : -1, ritmo: gi ? 0.45 : 1.2, quieto: t > fin && !gi ? 1 : 0, fiero: gi ? 0 : 1, boca: gi ? "o" : "ruge", mira: gi ? 1 : -1 }); if (gi) for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; texto(c, ox + 420, 1190 - 260 * q, "♪", 96, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); }
    sombra(c, X, S + 6, 170); mochila(c, X - 40, S, 880); e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: S, alto: 880, quien: NORA, pose: "quieto", cara: gi ? "duda" : "susto", mira: 1, giro: -0.16 * vi + (t < fin ? 0.012 * Math.sin(t * 50) : 0), t, manoI: [X - 130, S - 330], manoD: [X + 130, S - 330] })); if (vi > 0) { c.save(); c.globalAlpha = vi; c.strokeStyle = "#ffffff"; c.lineWidth = 16; c.lineCap = "round"; for (let i = 0; i < 6; i++) { const q = (t * 5 + i / 6) % 1, Y = 1130 + i * 46; c.beginPath(); c.moveTo(430 - 420 * q, Y); c.lineTo(330 - 420 * q, Y + 8 * Math.sin(i)); c.stroke(); } c.restore(); }
    if (t > FAROL - 0.08) { estallido(c, 540, 760, 470, p.rango(t, FAROL - 0.08, FAROL + 0.14), "#ffffff"); texto(c, 540, 760, "BLUFF!", 210, { color: "#ffd23c", contorno: "#1f1b3d", k: p.rebota(p.rango(t, FAROL - 0.08, FAROL + 0.12)), ang: -0.08 + 0.03 * w }); }
  });
}
