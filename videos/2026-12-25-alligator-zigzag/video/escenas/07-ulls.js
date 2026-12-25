// «So that log with eyes? Not a log.» Primer plano del tronco: parpadea; Bruno, en la orilla con la toalla, se queda de piedra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, gente, letrero, pantano, tiembla, tira, tronco } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", OJOS = f.en("eyes"), NO = f.en("not");
export function pinta(c, t) {
  const g = t > NO - 0.1, [dx, dy] = tiembla(t, NO - 0.1, 0.35, 20);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1], [OJOS, 1.1], [NO - 0.12, 1.16], [NO, 1.02], [f.hasta + 0.4, 1.12]])(t) }, () => {
    pantano(c, t, { agua: 1, y: 1500 }); e.objeto(c, (c) => { for (const x of [60, 370]) tira(c, [x, 1740, x, 1880], 40, "#8a5a34"); e.caja(c, -300, 1712, 740, 54, 10, "#c98a4c"); for (let i = 0; i < 5; i++) e.caja(c, -40 + i * 100, 1716, 8, 46, 2, "#8a5a34", { grosor: 2 }); }); gente(c, BRU, { x: 230, suelo: 1720, alto: 720, pose: g ? "cabeza" : "saluda", cara: g ? "grito" : "feliz", mira: 0.8, miraY: 0.5, giro: g ? 0.03 * Math.sin(t * 30) : 0.04 * Math.sin(t * 5), t }); tronco(c, 540, 1970, 1.1, t, { mira: g ? 0 : -0.8, cierra: Math.sin(t * 4.5) > 0.6 && !g ? 1 : 0, cejas: g ? 0.9 : 0 }); if (g) letrero(c, 540, 870, "NOT A LOG", 134, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, NO - 0.1, NO + 0.1)), ang: -0.04 });
  });
}
