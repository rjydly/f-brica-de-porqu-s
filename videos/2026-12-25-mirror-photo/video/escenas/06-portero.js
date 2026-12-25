// «Then a photo shows up. Same face, other way around. And your brain says: who is this?» El cerebro, de portero de discoteca, con cordón; llega la foto de Iris, gira como un espejo; «WHO?».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, bocadillo, cerebro, foto, tira, fondo } from "../comun.js";
const f = voz.frase(6);
export const empieza = "then@6", CARA = f.en("same"), GIRA = f.en("other"), QUIEN = f.en("who");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.desde - 0.1, f.desde + 0.7)), g = p.suaviza(p.rango(t, GIRA - 0.1, GIRA + 0.4)), n = t > QUIEN - 0.1, w = Math.sin(t * 6), sx = Math.cos(Math.PI * g);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [CARA, 1.06], [GIRA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#2a1f58", "#261b50", 1850, "#1b1340"); c.fillStyle = "#ff4fa0"; for (let i = 0; i < 7; i++) { c.globalAlpha = 0.5 + 0.4 * Math.sin(t * 5 + i); p.circulo(c, 90 + i * 150, 700, 20); c.fill(); } c.globalAlpha = 1; cerebro(c, 790, 1330 + 8 * w, 1.15, t, { gorro: 1, boca: n ? "mal" : "raya", mira: -0.8, cejas: n ? 1 : 0.5, brazos: [[-120 + (n ? -110 : 0), n ? 20 : 170], [130, 180]] }); const x = p.mezcla(-300, 300, u); c.save(); c.translate(x, 1520 - 26 * Math.abs(Math.sin(t * 7)) * (1 - u)); c.scale((sx < 0 ? -1 : 1) * Math.max(0.06, Math.abs(sx)), 1); foto(c, 0, 0, 0.95, 0, (c) => p.persona(c, e, { x: -20, suelo: 560, alto: 820, quien: IRIS, pose: "saluda", cara: n ? "preocupado" : "contento", mira: 0.6, t })); c.restore(); e.objeto(c, (c) => { for (const X of [520, 1040]) { e.caja(c, X - 16, 1640, 32, 330, 8, "#ffd23c"); e.bola(c, X, 1630, 34, "#ffd23c"); e.caja(c, X - 60, 1950, 120, 34, 14, "#ffd23c"); } tira(c, [520, 1690, 780, 1840 + 12 * w, 1040, 1690], 34, "#d8263c"); }); if (n) bocadillo(c, 620, 860, "WHO?", 170, p.rebota(p.rango(t, QUIEN - 0.1, QUIEN + 0.08)), { lado: 1, ang: -0.04 });
  });
}
