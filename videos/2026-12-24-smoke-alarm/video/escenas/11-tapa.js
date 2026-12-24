// «No second way out? Then block the smoke. Clothes under the door.» Por la rendija se cuela un dedo de humo; Nora embute calcetines, un jersey y un oso de peluche: chof, chof, chof.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, cuarto, estallido, humo, puerta, sombra } from "../comun.js";
const f = voz.frase(11);
export const empieza = "no@11", TAPA = f.en("block"), ROPA = f.en("clothes"), COSAS = [TAPA, ROPA - 0.25, ROPA + 0.15];
export function pinta(c, t) {
  const n = COSAS.filter((T) => t > T).length, k = (i) => p.rebota(p.rango(t, COSAS[i], COSAS[i] + 0.2)), g = 1 - n / 3, w = Math.sin(t * 9), emp = Math.max(...COSAS.map((T) => p.latido(t, T + 0.05, 0.2)));
  p.pantalla(c, { x: 560, y: p.mezcla(1130, 1210, p.rango(t, f.desde, TAPA)), zoom: p.recorrido([[f.desde, 1], [TAPA, 1.12], [ROPA, 1.16], [f.hasta + 0.5, 1.26]])(t) }, () => {
    cuarto(c, t, { luz: 0.25, suelo: 1700 }); puerta(c, 720, 1740, 1.05, t, { calor: 0.55 }); c.fillStyle = "#120f1c"; c.fillRect(470, 1700, 500, 46); for (let i = 0; i < 9; i++) { const u = (t * 0.9 + i / 9) % 1; if (g <= 0) break; c.save(); c.globalAlpha = (1 - u) * g; c.fillStyle = "#4a4a63"; p.circulo(c, 500 + i * 56 + 30 * Math.sin(t * 3 + i), 1720 - 240 * u, 34 + 46 * u); c.fill(); c.restore(); } if (g > 0) humo(c, 860, 1690, 0.42 * (0.4 + 0.6 * g), t, { mira: -1, boca: n ? "grito" : "risa" });
    e.objeto(c, (c) => { if (t > COSAS[0]) { for (const [x, q] of [[510, "#ff9ad0"], [610, "#7dffb0"]]) { c.save(); c.translate(x, 1740); c.scale(k(0), k(0)); e.pieza(c, (h) => { h.beginPath(); h.moveTo(-60, -70); h.lineTo(0, -80); h.lineTo(14, -16); h.quadraticCurveTo(80, -14, 74, 30); h.lineTo(-40, 34); h.quadraticCurveTo(-66, 0, -60, -70); h.closePath(); }, q); c.restore(); } } if (t > COSAS[1]) { c.save(); c.translate(760, 1740); c.scale(k(1), k(1)); e.caja(c, -110, -80, 220, 116, 50, "#ff7a3d"); e.caja(c, -110, -40, 220, 30, 10, "#ffd23c", { grosor: 6 }); c.restore(); } if (t > COSAS[2]) { c.save(); c.translate(920, 1720); c.scale(k(2) * (1 + 0.1 * emp), k(2) * (1 - 0.14 * emp)); for (const q of [-1, 1]) e.bola(c, q * 60, -150, 32, "#b5754a"); e.bola(c, 0, -96, 84, "#b5754a"); e.pieza(c, (h) => p.ovalo(h, 0, 0, 92, 62), "#b5754a"); e.pieza(c, (h) => p.ovalo(h, 0, -74, 38, 28), "#ffe0b8", { grosor: 6 }); c.fillStyle = "#1f1b3d"; for (const q of [-1, 1]) { p.circulo(c, q * 30, -112, 9); c.fill(); } p.ovalo(c, 0, -86, 12, 8); c.fill(); c.restore(); } }); COSAS.forEach((T, i) => estallido(c, [560, 760, 920][i], 1690, 210, p.rango(t, T, T + 0.18), "#fff"));
    sombra(c, 270, 1906, 180); e.objeto(c, (c) => p.persona(c, e, { x: 260 + 26 * emp, suelo: 1900, alto: 840, quien: NORA, pose: "agachado", cara: n === 3 ? "contento" : "dolor", mira: 1, miraY: 0.6, giro: 0.1 * emp + 0.03 * w, t, manoD: [430 + 40 * emp, 1700], manoI: [380 + 40 * emp, 1730] }));
  });
}
