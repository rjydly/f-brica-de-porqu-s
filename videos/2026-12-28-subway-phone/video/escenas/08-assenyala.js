// «You find somebody who works here. You point. That one.» Iris encuentra a un empleado con chaleco y le señala el móvil.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, GUARDA, andana, pantalla, sombra, letrero, IRIS } from "../comun.js";
const f = voz.frase(8);
export const empieza = "you@8", ALGU = f.en("somebody"), ASSENYALA = f.en("point"), AQUELL = f.en("that");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ASSENYALA, 1.06], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    andana(c); c.fillStyle = "rgba(190,235,255,0.4)"; p.ovalo(c, 120, 1480, 170 + 12 * w, 80); c.fill(); movil(c, 120, 1480, 0.36, t, { ang: 1.35, dentro: pantalla }); const u = p.llega(p.rango(t, f.desde, ALGU + 0.1)), a = t > ASSENYALA - 0.15; sombra(c, p.mezcla(1300, 890, u), 2016, 180); gente(c, GUARDA, { x: p.mezcla(1300, 890, u), suelo: 2010, alto: 1000, pose: u < 1 ? "camina" : "quieto", cara: a ? "listo" : "normal", mira: -0.9, miraY: a ? 0.3 : 0, t }); sombra(c, 500, 2036, 170); gente(c, IRIS, { x: 500, suelo: 2030, alto: 920, pose: "quieto", cara: "preocupado", mira: a ? -0.9 : 0.9, t: t + 0.5, manoI: a ? [262 + 8 * w, 1530] : undefined }); letrero(c, 540, 850, t > AQUELL - 0.1 ? "that one" : "ask the STAFF", t > AQUELL - 0.1 ? 140 : 116, { fondo: t > AQUELL - 0.1 ? "#ffd23f" : "#fff", k: entra(t, t > AQUELL - 0.1 ? AQUELL - 0.08 : ALGU - 0.1), ang: 0.03 });
  });
}
