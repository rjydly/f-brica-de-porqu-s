// «Your dad just collapsed. Never just wait for the ambulance.» El padre en el suelo de la cocina; Iris, con las manos en la boca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, FILLA, cuina, pareTerra, sombra, tiembla, polvo, letrero } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PARE2 = f.en("dad"), MAI = f.en("Never"), ESPERA = f.en("wait"), AMB = f.en("ambulance");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [MAI, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > MAI - 0.05, [sx, sy] = tiembla(t, 0.1, 0.5, 16); c.save(); c.translate(sx, sy); cuina(c, t); sombra(c, 420, 2040, 420); pareTerra(c, 440, 2040, 0.92, t); polvo(c, 300, 2030, 240, p.rango(t, 0, 0.6)); sombra(c, 820, 1896, 150); gente(c, FILLA, { x: n ? 800 : 820, suelo: 1890, alto: 800, pose: n ? "cabeza" : "boca", cara: "susto", mira: -0.6, miraY: 0.6, giro: 0.02 * Math.sin(t * 14), t }); c.restore(); letrero(c, 540, 850, n ? "DON'T just wait" : "DAD?!", n ? 124 : 210, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? MAI : 0.12), ang: -0.03 });
  });
}
