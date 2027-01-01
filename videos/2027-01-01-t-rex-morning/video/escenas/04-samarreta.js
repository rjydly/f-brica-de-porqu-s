// «It can read your T-shirt from across town.» El T. rex, muy lejos, lee la camiseta de Nora.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, NO, trex, carrer, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "it@4", LLEGIR = f.en("read"), SAMA = f.en("t-shirt"), LLUNY = f.en("across");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t); trex(c, 200, 1900, 0.42, t, { boca: 0.12 + 0.12 * Math.sin(t * 8), ulls: "normal" }); const k = p.llega(p.rango(t, LLEGIR - 0.1, LLEGIR + 0.3)); c.strokeStyle = "rgba(255,90,90,0.9)"; c.lineWidth = 12; c.setLineDash([26, 22]); c.lineDashOffset = -t * 120; c.beginPath(); c.moveTo(310, 1590); c.lineTo(p.mezcla(310, 760, k), p.mezcla(1590, 1830, k)); c.stroke(); c.setLineDash([]); sombra(c, 800, 2146, 180); const h = gente(c, { ...NO, ropa: "#ffffff", franja: null }, { x: 800, suelo: 2140, alto: 960, pose: "quieto", cara: t > LLUNY - 0.1 ? "susto" : "contento", mira: -0.6, t }); const [x, y] = h.pecho; texto(c, x, y + 26, "I LOVE", 48); texto(c, x, y + 78, "NAPS", 62, { color: "#ff3b4e" }); if (t > SAMA - 0.2) bocadillo(c, 330, 1290, "I love naps", 74, entra(t, SAMA - 0.15), { lado: -1 }); letrero(c, 540, 850, t > LLUNY - 0.15 ? "from ACROSS town" : "it can READ", t > LLUNY - 0.15 ? 100 : 150, { fondo: t > LLUNY - 0.15 ? "#ffd23f" : "#fff", k: entra(t, t > LLUNY - 0.15 ? LLUNY - 0.1 : LLEGIR - 0.15), ang: -0.03 });
  });
}
