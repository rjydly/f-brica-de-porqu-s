// «So you go with it. Feet on the floor. Head up.» Iris se balancea con la gente, con los pies bien plantados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, concert, espatlles, sombra, letrero, flecha, IRIS, LOLA, SAMIR } from "../comun.js";
const f = voz.frase(8);
export const empieza = "so@8", VES = f.en("go"), PEUS = f.en("Feet"), CAP = f.en("Head");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PEUS, 1.04], [CAP, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const s = 70 * Math.sin(t * 2.4), g = 0.09 * Math.sin(t * 2.4); concert(c, t, { x: s * 0.3 }); espatlles(c, t, 1600, 0.75, s, 11); for (const [Q, x, H] of [[SAMIR, 90, 880], [LOLA, 860, 900]]) gente(c, Q, { x: x + s * 0.8, suelo: 2100, alto: H, pose: "quieto", cara: "preocupado", mira: 0.4, giro: g, t }); sombra(c, 480 + s * 0.5, 2110, 200); const cp = t > CAP - 0.1; gente(c, IRIS, { x: 480 + s * 0.5, suelo: 2104, alto: 1000, pose: "quieto", cara: "listo", mira: 0.3, miraY: cp ? -0.7 : 0, giro: g, t }); if (t > PEUS - 0.1 && !cp) for (const q of [-1, 1]) flecha(c, 480 + s * 0.5 + q * 190, 1880 + 12 * w, 130, 1.571, "#8fe05c", { ancho: 60, k: entra(t, PEUS - 0.05) }); if (cp) flecha(c, 480 + s * 0.5 + 330, 1270 - 12 * w, 150, -1.571, "#8fe05c", { ancho: 60, k: entra(t, CAP - 0.05) }); const i = cp ? 2 : t > PEUS - 0.1 ? 1 : 0; letrero(c, 540, 850, ["GO with it", "FEET on the floor", "HEAD up"][i], [140, 98, 150][i], { fondo: i ? "#8fe05c" : "#8fc3ff", k: entra(t, [VES - 0.1, PEUS - 0.05, CAP - 0.05][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
