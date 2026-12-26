// «When the water reaches the floor, every extra foot pushes up with almost five thousand pounds.» El río se mete debajo y levanta el coche a pulso; un metro de colores marca cada pie.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, coche, lluvia, cielo, corriente, rio, letrero, flecha } from "../comun.js";
const f = voz.frase(4);
export const empieza = "when@4", SUELO = f.en("floor"), EMPUJA = f.en("pushes"), CINCO = f.en("five");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [SUELO, 1.06], [EMPUJA, 1], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, EMPUJA - 0.3, CINCO + 0.2)), y = 1770 - 250 * u + 8 * Math.sin(t * 13) * u, h = p.suaviza(p.rango(t, f.desde, SUELO + 0.1));
    cielo(c, t); lluvia(c, t, 20); c.fillStyle = "#565d78"; c.fillRect(-900, 1880, 2900, 900); rio(c, 540, 2080 - 60 * h, 1.05, t, { boca: u > 0.2 ? "raya" : "risa", cejas: 0.9, miraY: -0.8, brazos: [[-300, -430 - 150 * u + 60 * (1 - u)], [300, -430 - 150 * u + 60 * (1 - u)]] }); coche(c, 540, y - 60, 1.05, t, { ang: 0.05 * Math.sin(t * 5) * u, boca: u > 0.1 ? "o" : "raya", cejas: -0.8, miraY: 0.9, mira: 0, gira: t * 3 * u }); corriente(c, 2000 - 90 * h, t, { op: 0.9, trastos: 0 });
    if (t > EMPUJA - 0.1) { flecha(c, 130, 1640, 330 * Math.min(1, u * 1.6), -1.571, "#ffd23f", { ancho: 76 }); flecha(c, 950, 1640, 330 * Math.min(1, u * 1.6), -1.571, "#ffd23f", { ancho: 76 }); }
    if (t > CINCO - 0.2) letrero(c, 540, 860, "4,800 lb", 160, { fondo: "#ffd23f", k: entra(t, CINCO - 0.2), ang: -0.03 }); else if (t > SUELO - 0.1) letrero(c, 540, 860, "1 foot of water", 104, { k: entra(t, SUELO - 0.1), ang: 0.02 });
  });
}
