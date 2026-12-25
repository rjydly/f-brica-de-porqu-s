// «Now wait. And see who yawns back.» La cámara recorre a los pasajeros uno a uno: el abuelo, Lola, el perro, el del periódico; gotas de sudor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, LOLA, PELOS, bus, gente, perro, periodico, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "now@5", ESPERA = f.en("wait"), QUIEN = f.en("who");
export function pinta(c, t) {
  const g = p.suaviza(p.rango(t, f.desde + 0.1, f.hasta + 0.1)), x = p.mezcla(300, 1500, g), w = Math.sin(t * 5);
  p.pantalla(c, { x, y: 1170, zoom: 1.18 }, () => {
    c.save(); c.translate(x - 540, 0); bus(c, t, { dx: t * 340 + (x - 540) }); c.restore(); gente(c, ABUELO, { x: 170, suelo: 2100, alto: 980, pose: "quieto", cara: "normal", mira: 0.8 * w, giro: 0.03 * w, t }); gente(c, LOLA, { x: 640, suelo: 2100, alto: 980, pose: "piensa", cara: "duda", mira: -0.9, giro: 0.03 * w, t }); perro(c, 1090, 1700, 1.05, t, 0, { mira: -1 }); gente(c, PELOS, { x: 1540, suelo: 2100, alto: 980, pose: "quieto", cara: "normal", t, manoI: [1390, 1590], manoD: [1690, 1590] }); periodico(c, 1540, 1420, 0.95, t, { mira: 0.9 * w }); for (const X of [330, 810, 1290, 1790]) { const u = (t * 1.1 + X * 0.01) % 1; c.save(); c.globalAlpha = 1 - u; c.fillStyle = "#7fd6ff"; p.circulo(c, X, 1150 + 190 * u, 18); c.fill(); c.restore(); }
  });
}
