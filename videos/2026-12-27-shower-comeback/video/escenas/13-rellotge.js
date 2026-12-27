// «So next time, don't fight. Just say, give me three hours.» Bruno, muy tranquilo, enseña su reloj a Iris, que no entiende nada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, rayos, entra, BRB, IRD, sombra, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "so@13", NO = f.en("don't"), DIGUES = f.en("say"), HORES = f.en("hours");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [NO, 1.05], [HORES, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t, "#8fdcff", "#7fd2fa", 1500); const n = t > DIGUES - 0.1; sombra(c, 270, 2046, 180); sombra(c, 800, 2056, 180); gente(c, IRD, { x: 260, suelo: 2040, alto: 960, pose: n ? "quieto" : "jarras", cara: n ? "duda" : "listo", mira: 0.8, giro: n ? 0.08 : 0.03 * w, t }); gente(c, BRB, { x: 800, suelo: 2050, alto: 980, pose: "quieto", cara: n ? "listo" : "enfado", mira: -0.8, giro: n ? 0 : 0.05 * Math.sin(t * 14), t, manoI: n ? [640, 1640] : [640, 1600 + 20 * w], manoD: [940, 1700] }); if (n) { const k = p.rebota(p.rango(t, DIGUES - 0.1, DIGUES + 0.15)); c.save(); c.translate(545, 1640); c.scale(0.86 * k, 0.86 * k); e.objeto(c, (c) => { e.caja(c, -46, -210, 92, 420, 24, "#ff5c5c"); e.bola(c, 0, 0, 140, "#fff"); }); const g = t * 7; tira(c, [0, 0, Math.sin(g) * 96, -Math.cos(g) * 96], 8, "#ff3b4e"); tira(c, [0, 0, Math.sin(g / 9) * 66, -Math.cos(g / 9) * 66], 12, "#33324f"); c.restore(); } letrero(c, 540, 850, n ? "give me 3 hours" : "don't fight", 112, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? HORES - 0.45 : NO - 0.1), ang: 0.03 });
  });
}
