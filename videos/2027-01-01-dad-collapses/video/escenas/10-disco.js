// «How fast? You know the song. Stayin' Alive. That's the beat.» La bola de discoteca marca el ritmo; las manos lo siguen.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, GERMA, VEINA, dues, cor, disco, baila, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "how@10", CANCO = f.en("song"), ALIVE = f.en("Alive"), RITME = f.en("beat");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("stayin'") - 0.15, k = Math.pow(Math.abs(Math.sin(t * 5.4)), 1.5); c.fillStyle = "#3a1f6e"; c.fillRect(-900, -900, 2900, 3800); for (let i = 0; i < 6; i++) { const a = 0.5 * Math.sin(t * 1.1 + i) + (i - 2.5) * 0.3; c.save(); c.translate(540, 1180); c.rotate(a); c.fillStyle = ["rgba(255,92,138,0.28)", "rgba(76,141,255,0.28)", "rgba(255,210,63,0.24)"][i % 3]; p.poligono(c, [[-14, 0], [14, 0], [190, 1300], [-190, 1300]]); c.fill(); c.restore(); } for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { c.fillStyle = ["#ff5c8a", "#4c8dff", "#ffd23f", "#2fae6b"][(i + j * 2 + (n ? Math.floor(t * 1.72) : 0)) % 4]; c.globalAlpha = 0.75; p.poligono(c, [[i * 190 - 30, 1930 + j * 110], [i * 190 + 150, 1930 + j * 110], [i * 190 + 150, 2030 + j * 110], [i * 190 - 30, 2030 + j * 110]]); c.fill(); } c.globalAlpha = 1; disco(c, 540, 1150, 120, t); for (const [Q, x, H] of [[GERMA, 200, 780], [VEINA, 890, 780]]) baila(c, t, { quien: Q, x, suelo: 2080, alto: H, cara: "feliz" }); cor(c, 540, 1960, 0.75 * (1 - 0.1 * k)); dues(c, 540, 1810, 0.66, t, { k }); for (let i = 0; i < 4; i++) { const q = (t * 0.5 + i / 4) % 1; c.globalAlpha = Math.sin(q * 3.14); c.save(); c.translate(120 + i * 280, 1340 - 220 * q); c.rotate(0.2 * Math.sin(t * 3 + i)); e.objeto(c, (c) => { e.bola(c, 0, 0, 30, "#ffd23f"); e.caja(c, 20, -110, 14, 114, 6, "#ffd23f"); e.caja(c, 20, -110, 54, 26, 8, "#ffd23f"); }); c.restore(); c.globalAlpha = 1; } letrero(c, 540, 850, n ? (t > RITME - 0.2 ? "THAT beat" : "STAYIN' ALIVE") : "how FAST?", n ? (t > RITME - 0.2 ? 160 : 124) : 156, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? (t > RITME - 0.2 ? RITME - 0.15 : f.en("stayin'") - 0.1) : f.desde + 0.05), ang: 0.03 });
  });
}
