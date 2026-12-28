// «The sign says three minutes. Don't trust it.» El panel del andén dice 3 minutos y, de golpe, 1.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, entra, andana, sombra, texto, IRIS } from "../comun.js";
const f = voz.frase(5);
export const empieza = "the@5", TRES = f.en("three"), NO = f.en("don't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NO, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    andana(c); const n = t > NO - 0.05; c.save(); c.translate(540, 940); c.rotate(0.012 * Math.sin(t * 3)); tira(c, [-300, -700, -300, 0], 16, "#8a92ab"); tira(c, [300, -700, 300, 0], 16, "#8a92ab"); e.objeto(c, (c) => { e.caja(c, -470, 0, 940, 520, 40, "#2b2a45"); e.caja(c, -430, 40, 860, 440, 20, "#12112a"); }); texto(c, 0, 130, "NEXT TRAIN", 100, { color: "#ffb52e" }); texto(c, 0, 330, n ? "1 min" : "3 min", 240 * (n ? entra(t, NO - 0.05) : 1), { color: n ? "#ff5c5c" : "#ffb52e" }); c.restore(); sombra(c, 540, 2196, 180); gente(c, IRIS, { x: 540, suelo: 2190, alto: 760, pose: n ? "cabeza" : "quieto", cara: n ? "susto" : "duda", mira: 0, miraY: -0.9, t });
  });
}
