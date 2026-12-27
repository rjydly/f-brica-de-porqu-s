// «In the shower. Against the shampoo.» Primer plano del champú, con las manos arriba y sudando espuma; un dedo enorme lo señala.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, entra, bano, xampu, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "in@2", DUTXA = f.en("shower"), XAMPU = f.en("shampoo");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [XAMPU, 1.06], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    bano(c, t); e.objeto(c, (c) => e.caja(c, -300, 1990, 1700, 60, 20, "#fff")); const k = Math.max(0, Math.sin(t * 7)); xampu(c, 640, 1990, 1.65, t, { mira: -0.9, manos: [[-190, -420 + 24 * w], [190, -420 - 24 * w]], ang: 0.03 * Math.sin(t * 34), boca: "o" }); tira(c, [-300, 1640, 0, 1600, 150 + 40 * k, 1560], 150, "#ffd2b0"); tira(c, [150 + 40 * k, 1540, 260 + 40 * k, 1520], 60, "#ffd2b0"); for (let i = 0; i < 7; i++) { const q = (t * 0.6 + i / 7) % 1; c.fillStyle = "rgba(255,255,255," + 0.9 * (1 - q) + ")"; p.circulo(c, 380 + ((i * 210) % 640), 1900 - 760 * q, 24 + 20 * ((i * 0.37) % 1)); c.fill(); } letrero(c, 540, 850, "I just clean hair!", 104, { k: entra(t, XAMPU - 0.2), ang: 0.03 });
  });
}
