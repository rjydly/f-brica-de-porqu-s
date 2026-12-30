// «Then your friend hugs you. To say thank you. And you say, ouch. My back.» Teo abraza a Samir para darle las gracias; Samir se queja.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, carrer, esquena, sombra, corazones, letrero, TEO, SAMIR } from "../comun.js";
const f = voz.frase(9);
export const empieza = "then@9", ABRACA = f.en("hugs"), GRACIES = f.en("thank"), AI = f.en("ouch");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AI, 1.12], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t); const u = p.llega(p.rango(t, ABRACA - 0.5, ABRACA)), a = t > AI - 0.08; const z = a ? 6 * Math.sin(t * 40) * (1 - p.rango(t, AI, AI + 0.5)) : 0; sombra(c, 420, 2116, 180); sombra(c, 700, 2116, 170); gente(c, TEO, { x: p.mezcla(1000, 650, u), suelo: 2110, alto: 960, pose: u < 1 ? "arriba" : "quieto", cara: a ? "duda" : "contento", mira: -0.8, t, manoI: u >= 1 ? [500, 1790] : undefined }); gente(c, SAMIR, { x: 400 + z, suelo: 2110, alto: 980, pose: a ? "quieto" : "quieto", cara: a ? "dolor" : "feliz", mira: 0.7, giro: a ? -0.08 : 0, t, manoD: a ? [520, 1870] : [560, 1760] }); if (t > GRACIES - 0.2 && !a) corazones(c, 540, 1380, t); if (a) { esquena(c, 520, 1870, 1.1, t); bocadillo(c, 330, 1100, "OUCH!", 96, entra(t, AI - 0.05), { lado: 1 }); } else letrero(c, 540, 850, "THANK YOU!", 140, { fondo: "#ff9ec2", k: entra(t, GRACIES - 0.15), ang: 0.03 }); if (a) letrero(c, 540, 850, "my BACK", 150, { fondo: "#ff3b4e", color: "#fff", k: entra(t, f.en("back") - 0.15), ang: -0.03 });
  });
}
