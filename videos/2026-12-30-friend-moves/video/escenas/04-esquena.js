// «Step two. You have a bad back. Since this morning. Left side. Remember the side.» Samir se agarra el lado izquierdo de la espalda, con mucho teatro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, esquena, sombra, letrero, flecha, SAMIR } from "../comun.js";
const f = voz.frase(4);
export const empieza = "step@4", ESQ = f.en("back"), MATI = f.en("morning"), ESQUERRA = f.en("Left"), RECORDA = f.en("Remember");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ESQUERRA, 1.06], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffd9a0", "#ffd193", 2080, "#d9a066"); const n = t > ESQUERRA - 0.3; sombra(c, 540, 2096, 210); gente(c, SAMIR, { x: 540, suelo: 2090, alto: 1060, pose: "quieto", cara: t > RECORDA - 0.1 ? "listo" : t > ESQ - 0.2 ? "dolor" : "normal", mira: t > RECORDA ? 0 : -0.5, giro: t > ESQ - 0.2 ? -0.08 + 0.02 * Math.sin(t * 9) : 0, t, manoI: t > ESQ - 0.2 ? [400, 1840] : undefined, manoD: t > ESQ - 0.2 && !n ? [640, 1560] : undefined }); if (t > ESQ - 0.1) esquena(c, 400, 1840, 1.2, t, entra(t, ESQ - 0.1)); if (n) flecha(c, 100, 1840 + 6 * w, 190, 0, "#ff3b4e", { ancho: 90, k: entra(t, ESQUERRA - 0.2) }); if (t < ESQ - 0.15) letrero(c, 540, 850, "STEP 2", 170, { fondo: "#ffd23f", k: entra(t, f.desde + 0.05), ang: 0.03 }); const i = t > RECORDA - 0.1 ? 2 : n ? 1 : 0; letrero(c, 540, 850, ["BAD back", "LEFT side", "REMEMBER this"][i], [146, 150, 104][i], { fondo: ["#fff", "#ffd23f", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [ESQ - 0.15, ESQUERRA - 0.15, RECORDA - 0.05][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
