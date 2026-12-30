// «And that's your life now. You're a yo-yo. In a swimsuit.» La bolita sube y baja por la Tierra como un yoyó; pasan los años.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, espai, tall, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", VIDA = f.en("life"), IOIO = f.en("yo-yo"), BANY2 = f.en("swimsuit");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    espai(c, t); const u = Math.sin((t - f.desde) * 2.6); tall(c, 540, 1560, 450, t, u, { cua: 26 * Math.cos((t - f.desde) * 2.6) }); const h = p.recorrido ? 1560 + u * 450 : 1560; c.strokeStyle = "#fff"; c.lineWidth = 8; if (t > IOIO - 0.3) { c.beginPath(); c.moveTo(540, 1000); c.lineTo(540, h - 40); c.stroke(); const k = entra(t, IOIO - 0.3); e.objeto(c, (c) => e.bola(c, 540, 1000, 46 * k, "#ffd2b0")); } const i = t > BANY2 - 0.35 ? 2 : t > IOIO - 0.2 ? 1 : 0; letrero(c, 540, 850, ["your LIFE now", "a YO-YO", "in a swimsuit"][i], [122, 170, 124][i], { fondo: ["#fff", "#ffd23f", "#ff9ec2"][i], k: entra(t, [VIDA - 0.15, IOIO - 0.15, BANY2 - 0.25][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
