// «It feels like too much. It isn't. Don't stop.» Iris suda, le tiemblan los brazos y sigue.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, FILLA, cuina, pareTerra, empeny, sombra, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "it@11", MASSA = f.en("much"), NO = f.en("isn't"), PARIS = f.en("stop");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [PARIS, 1.14], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const k = Math.pow(Math.abs(Math.sin(t * 5.6)), 1.4), n = t > NO - 0.1, m = t > f.en("don't") - 0.1; cuina(c, t, { a: m ? "#ffc49a" : "#ffe2b0" }); sombra(c, 470, 2050, 440); empeny(c, FILLA, 470, 1990, 960, t, k, { cara: m ? "enfado" : n ? "listo" : "dolor", sudor: true }); pareTerra(c, 510, 2050, 0.95, t, { aprieta: k }); e.objeto(c, (c) => e.caja(c, 412, 1852 + 52 * k, 124, 66, 30, "#eeb083")); for (let i = 0; i < 4; i++) { const q = (t * 1.1 + i / 4) % 1; c.fillStyle = "rgba(143,208,255," + (1 - q) + ")"; p.circulo(c, 590 + (i % 2 ? 1 : -1) * (150 + 90 * q), 1300 + 40 * i + 120 * q * q, 15); c.fill(); } letrero(c, 540, 850, m ? "DON'T STOP" : n ? "it's NOT" : "too HARD?", m ? 156 : 170, { fondo: m ? "#ff3b4e" : n ? "#8fe05c" : "#fff", color: m ? "#fff" : undefined, k: entra(t, m ? f.en("don't") - 0.05 : n ? NO - 0.05 : MASSA - 0.25), ang: -0.03 });
  });
}
