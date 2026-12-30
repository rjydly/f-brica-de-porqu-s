// «Send this to the friend who always carries the lamp.» Bruno pasa silbando con una lámpara mientras los demás cargan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, carrer, camio, caixa, lampada, sombra, letrero, BRUNO } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", AMIC = f.en("friend"), SEMPRE = f.en("always"), LLUM = f.en("lamp");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t); camio(c, 840, 2010, 0.66, (c) => { caixa(c, -120, -140, 1.1, {}); caixa(c, 120, -140, 1.1, {}); }); const q = p.rango(t, f.desde - 0.2, FIN + 0.6), X = p.mezcla(120, 620, q), b = 12 * Math.abs(Math.sin(t * 8)); sombra(c, X, 2126, 170); const r2 = gente(c, BRUNO, { x: X, suelo: 2120 - b, alto: 960, pose: "camina", cara: "feliz", mira: 0.6, giro: 0.04 * Math.sin(t * 8), t, manoD: [X + 225, 1740 - b] }); lampada(c, X + 238, 1770 - b, 0.95, t, { ang: 0.06 * Math.sin(t * 8) }); for (let i = 0; i < 3; i++) { const z = (t * 0.7 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(z * 3.14); c.translate(X - 120 - 110 * z, 1400 - 180 * z + 20 * Math.sin(z * 9)); c.scale(1.4, 1.4); e.caja(c, 12, -76, 11, 76, 4, "#1f1b3d", { grosor: 2 }); e.bola(c, 0, 0, 20, "#1f1b3d"); c.restore(); } const n = t > LLUM - 0.3; letrero(c, 540, 850, n ? "ONE lamp. again." : "THIS friend", n ? 108 : 134, { fondo: "#ffd23f", k: entra(t, n ? LLUM - 0.2 : AMIC - 0.1), ang: -0.03 });
  });
}
