// «It feels smart. No engine, no speed. Except the car is already rolling, and nobody told the car.» El coche, con cascos, cantando cuesta abajo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, bocadillo, campo, coche, conduce, tira, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it@2", LISTO = f.en("smart"), RUEDA = f.en("rolling"), DICHO = f.en("told");
export function pinta(c, t) {
  const v = t * 1300, n = t > RUEDA - 0.3, b = 14 * Math.abs(Math.sin(t * 7));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [LISTO, 1.03], [RUEDA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    campo(c, t, { vx: v, pend: 0.16 }); c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 14; c.lineCap = "round"; for (let i = 0; i < 6; i++) { const x = 1300 - ((t * 1900 + i * 370) % 1800), y = 1130 + i * 110; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 190, y + 30); c.stroke(); } coche(c, 520, 1880 - b * 0.3, 1.15, t, { ang: 0.16, gira: t * 18, bota: 10, boca: n ? "risa" : "feliz", cierra: n && Math.sin(t * 4) > 0.2 ? 1 : 0, mira: 0.5, dentro: conduce(TEO, t, { cara: n ? "grito" : "listo" }) }); if (n) { for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1; c.globalAlpha = 1 - q; c.save(); c.translate(760 - 380 * q, 1360 - 200 * q + 20 * Math.sin(q * 9)); c.scale(0.9, 0.9); e.objeto(c, (c) => { tira(c, [20, 0, 20, -90, 60, -70], 14, "#ffd23f"); e.bola(c, 0, 6, 26, "#ffd23f"); }); c.restore(); } c.globalAlpha = 1; } if (t > DICHO - 0.2) bocadillo(c, 560, 870, "la la la", 120, p.rebota(p.rango(t, DICHO - 0.2, DICHO)), { ang: 0.03, lado: 1 }); else if (t > LISTO - 0.15 && !n) letrero(c, 540, 870, "genius idea", 116, { fondo: "#ffd23f", k: p.rebota(p.rango(t, LISTO - 0.15, LISTO + 0.05)), ang: -0.03 });
  });
}
