// «And somewhere in there is the only zombie that really exists.» Un foco recorre la oscuridad; una ficha con una silueta tapada tiembla, y dos ojos rojos se encienden.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, texto, tiembla } from "../comun.js";
const f = voz.frase(3);
export const empieza = "and@3", UNICO = f.en("only"), EXISTE = f.en("exists");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde, UNICO)), fx = p.recorrido([[f.desde, 100], [f.desde + 0.7, 980], [UNICO, 540]])(t), ya = t > EXISTE - 0.1, w = Math.sin(t * 9), [a, b] = tiembla(t, EXISTE - 0.1, 0.4, 24), r = 1 + 0.04 * Math.sin(t * 26) * p.rango(t, UNICO + 0.3, EXISTE);
  p.pantalla(c, { x: 540 + a, y: 1120 + b, zoom: p.recorrido([[f.desde, 0.98], [UNICO, 1.08], [EXISTE, 1.1], [f.hasta + 0.5, 1.18]])(t) }, () => {
    c.fillStyle = "#15182f"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#1d2140"; for (let i = 0; i < 10; i++) c.fillRect(-900 + i * 300, -900, 150, 3700); e.objeto(c, (c) => { c.save(); c.translate(540, 1230); c.rotate(-0.04 + 0.02 * w); c.scale(r, r); e.caja(c, -340, -470, 680, 900, 30, "#e8bd6a"); e.caja(c, -280, -400, 560, 590, 16, "#fffdf2"); const h = 10 * Math.sin(t * 14); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-200, 190); g.quadraticCurveTo(-240 + h, -80, -110, -170); g.quadraticCurveTo(-90, -330 + h, 60, -310); g.quadraticCurveTo(190, -280, 150, -130); g.quadraticCurveTo(230 - h, 0, 210, 190); g.closePath(); }, "#2b2a45"); if (ya) { const q = p.rebota(p.rango(t, EXISTE - 0.1, EXISTE + 0.1)); for (const [m, n] of [[0, 34], [96, 28]]) { c.fillStyle = "rgba(255,59,78,0.35)"; p.circulo(c, m, -190, n * 1.9 * q); c.fill(); c.fillStyle = "#ff3b4e"; p.circulo(c, m, -190, n * q); c.fill(); c.fillStyle = "#fff3a8"; p.circulo(c, m + 6, -190, n * 0.35 * q); c.fill(); } } texto(c, 0, 20, "?", 260 + 16 * w, { color: "#ffd23c", contorno: "#1f1b3d" }); texto(c, 0, 310, ya ? "REAL" : "ZOMBIE?", 120, { color: ya ? "#d8283c" : "#1f1b3d", k: ya ? p.rebota(p.rango(t, EXISTE - 0.1, EXISTE + 0.1)) : 1 }); c.restore(); });
    c.save(); c.globalAlpha = 0.72 * (1 - 0.72 * u); c.fillStyle = "#0b0d1f"; c.beginPath(); c.rect(-900, -900, 2900, 3700); c.arc(fx, 1200, p.mezcla(300, 760, u), 0, 7, true); c.fill("evenodd"); c.restore(); c.save(); c.globalAlpha = 0.14; c.fillStyle = "#fff3a8"; p.poligono(c, [[540, -300], [fx - p.mezcla(290, 740, u), 1200], [fx + p.mezcla(290, 740, u), 1200]]); c.fill(); c.restore(); estallido(c, 590, 1010, 420, p.rango(t, EXISTE - 0.1, EXISTE + 0.1), "#ff8a94");
  });
}
