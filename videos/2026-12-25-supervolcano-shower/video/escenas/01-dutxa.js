// «What if the Yellowstone supervolcano erupted, while you’re in the shower?» Teo canta en la ducha; por la ventana, el volcán sonríe, se hincha… y estalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bano, ducha, letrero, tiembla, ventana, volcan } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SUPER = f.en("supervolcano"), ESTALLA = f.en("erupted"), DUCHA = f.en("shower");
export function pinta(c, t) {
  const g = t > ESTALLA, h = p.suaviza(p.rango(t, SUPER, ESTALLA)), [dx, dy] = tiembla(t, ESTALLA, 0.6, 22);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[0, 1.1], [SUPER, 1.02], [ESTALLA, 1.06], [DUCHA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    bano(c, t, { fuego: g ? 1 : 0 }); ventana(c, 310, 1130, 420, 470, (c) => { c.fillStyle = g ? "#ff9a5c" : "#ffd9a0"; c.fillRect(-300, -300, 600, 600); volcan(c, 0, 250, 0.58, t, { ruge: g ? 1 : 0, hincha: g ? 0.3 : h, boca: g ? "risa" : "feliz", cejas: g ? 0.9 : 0.3, mira: 0.7 }); c.fillStyle = "#8fc46a"; c.fillRect(-300, 210, 600, 100); }); ducha(c, 600, 1820, t, { cara: "contento", mira: 0.3 }); if (g) letrero(c, 640, 880, "BOOM", 150, { fondo: "#ff5c3d", color: "#fff", k: p.rebota(p.rango(t, ESTALLA, ESTALLA + 0.2)), ang: 0.04 }); else letrero(c, 720, 900, "la la la", 90, { ang: 0.03 * Math.sin(t * 7) });
  });
}
