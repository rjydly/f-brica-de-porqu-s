// «Your phone just fell on the subway tracks. Never climb down.» El móvil resbala de la mano de Iris y cae a la vía; luego, el prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, andana, pantalla, sombra, estallido, letrero, prohibido, IRIS } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, VIA = f.en("tracks"), MAI = f.en("never"), BAIXES = f.en("climb");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [MAI, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    andana(c); const u = p.rango(t, 0.05, 0.85), n = t > MAI - 0.12, x = p.mezcla(500, 800, u), y = 1430 - 330 * Math.sin(u * 2.4) + 330 * Math.sin(2.4) * u + 60 * u; c.fillStyle = "rgba(190,235,255," + (u >= 1 ? 0.4 + 0.1 * w : 0) + ")"; p.ovalo(c, 800, 1480, 200, 90); c.fill(); movil(c, x, u >= 1 ? 1480 : y, 0.36, t, { ang: u >= 1 ? 1.35 : u * 7.6, dentro: pantalla }); if (u >= 1) estallido(c, 800, 1480, 130, p.rango(t, 0.85, 1.25)); sombra(c, 330, 2016, 170); gente(c, IRIS, { x: 330 + (n ? 30 * p.rango(t, MAI, FIN) : 0), suelo: 2010, alto: 960, pose: "quieto", cara: u < 1 ? "grito" : "preocupado", mira: 0.9, miraY: 0.3, giro: 0.05, t, manoD: [p.mezcla(500, 610, u), 1500 - 40 * Math.sin(u * 3)] }); if (n) prohibido(c, 800, 1480, 190, entra(t, BAIXES - 0.1)); letrero(c, 540, 850, n ? "NEVER" : "oh no", n ? 170 : 130, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? MAI - 0.1 : 0.7), ang: -0.03 });
  });
}
