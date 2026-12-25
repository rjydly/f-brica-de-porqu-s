// «Don’t rub it either. Not with a towel. Not with sand.» La toalla llega muy lanzada: cruz. El montón de arena, igual: cruz. Se van castigados a la esquina.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, ojos, playa, prohibido, sombra, tira } from "../comun.js";
const f = voz.frase(8);
export const empieza = "don't@8", FROTA = f.en("rub"), TOALLA = f.en("towel"), ARENA = f.en("sand");
export function pinta(c, t) {
  const w = Math.sin(t * 13), a = p.rango(t, TOALLA, TOALLA + 0.15), b = p.rango(t, ARENA, ARENA + 0.15), s = t > ARENA - 0.45 ? p.rebota(p.rango(t, ARENA - 0.45, ARENA - 0.2)) : 0;
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.12], [TOALLA, 1.02], [f.hasta + 0.4, 1.06]])(t) }, () => {
    playa(c, t, { y: 1500 }); const x = 290 + (a > 0 ? 0 : 34 * w), Y = 1700; sombra(c, x, Y + 10, 190); e.objeto(c, (c) => { c.save(); c.translate(x, Y); c.rotate(a > 0 ? -0.05 : 0.1 * w); for (const q of [-70, 70]) tira(c, [q, -60, q, -4], 26, "#ff5c9c"); tira(c, [-150, -330, -230, -330, -230 + (a > 0 ? 0 : 40 * w), -230], 30, "#ff5c9c"); tira(c, [150, -330, 230, -330, 230 + (a > 0 ? 0 : 40 * w), -230], 30, "#ff5c9c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-160, -600); g.quadraticCurveTo(0, -640 + 14 * w, 160, -600); g.lineTo(166, -50); g.quadraticCurveTo(0, -80, -166, -50); g.closePath(); }, "#ff5c9c"); c.fillStyle = "#fff"; c.fillRect(-150, -170, 300, 34); c.fillRect(-150, -540, 300, 34); ojos(c, 0, -390, 1.4, t, { boca: a > 0 ? "mal" : "risa", mira: a > 0 ? 0 : 0.8, cejas: a > 0 ? -0.8 : 0 }); c.restore(); }); prohibido(c, 290, 1390, 230, a > 0 ? p.rebota(a) : 0); if (s > 0) { sombra(c, 800, 1980, 230); e.objeto(c, (c) => { c.save(); c.translate(800, 1970); c.scale(s, s * (1 + (b > 0 ? 0 : 0.05 * w))); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-250, 0); g.quadraticCurveTo(-170, -390, 0, -400); g.quadraticCurveTo(170, -390, 250, 0); g.closePath(); }, "#f2b85c"); e.caja(c, 60, -560, 24, 210, 6, "#8a5a34"); e.pieza(c, (g) => p.poligonoRedondo(g, [[84, -560], [200, -515 + 10 * w], [84, -470]], 6), "#ff5c6c"); ojos(c, 0, -210, 1.4, t, { boca: b > 0 ? "mal" : "risa", mira: b > 0 ? 0 : -0.8, cejas: b > 0 ? -0.8 : 0 }); c.restore(); }); prohibido(c, 800, 1770, 230, b > 0 ? p.rebota(b) : 0); }
  });
}
