// «First, shake him. Shout. Dad? Nothing. And he's not breathing right.» Iris le sacude el hombro y grita; no contesta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, FILLA, cuina, pareTerra, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "first@5", SACS = f.en("shake"), CRIDA = f.en("Shout"), RES = f.en("Nothing"), RESP = f.en("breathing");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [RES, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > RES - 0.1; cuina(c, t, { fosc: n ? 0.15 : 0 }); const z = t > SACS - 0.1 && !n ? 12 * Math.sin(t * 24) : 0; sombra(c, 420, 2050, 420); gente(c, FILLA, { x: 600 + z * 0.5, suelo: 1970, alto: 860, pose: "agachado", cara: n ? "preocupado" : "grito", habla: !n, mira: -0.6, miraY: 0.5, t, manoI: [450 + z, 1850] }); pareTerra(c, 470, 2050, 0.95, t, { mou: z }); if (!n && t > CRIDA - 0.1) for (let i = 0; i < 2; i++) { const q = (t * 1.5 + i / 2) % 1; c.globalAlpha = 1 - q; texto(c, 290 - 50 * q, 1560 - 150 * q, "DAD!", 110, { color: "#ffd23f", contorno: "#1f1b3d", ang: -0.1 }); c.globalAlpha = 1; } const i = t > RESP - 0.3 ? 2 : n ? 1 : 0; letrero(c, 540, 850, ["SHAKE and SHOUT", "nothing.", "NOT breathing right"][i], [104, 170, 90][i], { fondo: ["#ffd23f", "#fff", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [SACS - 0.15, RES - 0.1, RESP - 0.3][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
