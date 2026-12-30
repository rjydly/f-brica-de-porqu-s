// «And your little brother. With your ice cream. Found you.» El hermano pequeño, con el helado de Teo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, garatge, gelat, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(15);
export const empieza = "and@15", GERMA = f.en("brother"), GELAT = f.en("ice"), TROBAT = f.en("found");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TROBAT, 1.05], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    garatge(c, t); const n = t > TROBAT - 0.1, g = t > GELAT - 0.3; sombra(c, 700, 2096, 170); const L = n ? 0 : 6 * Math.sin(t * 7); sombra(c, 250, 2110, 160); gente(c, TEO, { x: 250, suelo: 2104, alto: 980, pose: "quieto", cara: n ? "ahogo" : "duda", mira: 0.9, miraY: 0.4, t }); gente(c, PETIT, { x: 700, suelo: 2090, alto: 800, pose: "quieto", cara: n ? "contento" : "listo", mira: -0.8, miraY: -0.3, t, manoD: [850, 1700 + L], manoI: n ? [520, 1720] : undefined, habla: n }); gelat(c, 862, 1620 + L, 1.0, 0.1); if (g) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 12; const k = entra(t, GELAT - 0.2); p.circulo(c, 862, 1590 + L, 150 * k); c.stroke(); } const i = n ? 2 : g ? 1 : 0; letrero(c, 540, 850, ["your BROTHER", "YOUR ice cream", "FOUND YOU"][i], [130, 110, 132][i], { fondo: ["#fff", "#ff9ec2", "#ffd23f"][i], k: entra(t, [GERMA - 0.2, GELAT - 0.2, TROBAT - 0.05][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
