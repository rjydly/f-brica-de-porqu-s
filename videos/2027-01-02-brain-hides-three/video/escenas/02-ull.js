// «Let's catch it. Number one. Close one eye.» Teo, en primer plano, cierra un ojo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, TEOV, parpella, rot } from "../comun.js";
const f = voz.frase(2);
export const empieza = "let's@2", UN = f.en("one"), TANCA = f.en("Close"), ULL = f.en("eye");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TANCA, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffd23f", "#ffcb2b"); const k = p.rango(t, TANCA + 0.05, TANCA + 0.25), h = gente(c, TEOV, { x: 540, suelo: 2790, alto: 1680, pose: "quieto", cara: k > 0 ? "listo" : "normal", mira: 0, giro: 0.02 * Math.sin(t * 3), t: t + (k > 0 ? 1 : 0) }); parpella(c, h, -1, k);
    if (t > ULL - 0.1) { const s = h.radio / 190, x = h.cabeza[0] - 76 * s, y = h.cabeza[1] + 8 * s, R = 84 * s + 6 * Math.sin(t * 9); c.strokeStyle = "#ff3b4e"; c.lineWidth = 16; p.circulo(c, x, y, R * entra(t, ULL - 0.1)); c.stroke(); }
    rot(c, t, [[f.desde + 0.05, "let's CATCH it"], [UN - 0.15, "#1", "#ff3b4e", "#fff"], [TANCA - 0.1, "close ONE eye", "#8fe05c"]]);
  });
}
