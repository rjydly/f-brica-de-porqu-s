// «And it works. The truck is empty. You carried one lamp. You're a genius.» Camión vacío; Samir, con corona, levanta la lámpara como un trofeo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, carrer, camio, lampada, sombra, texto, confeti, letrero, SAMIR } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", BUIT = f.en("empty"), UNA = f.en("one"), GENI = f.en("genius");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t); camio(c, 690, 2030, 0.95, (c) => { if (t < UNA) texto(c, 130, -520, "empty!", 96, { color: "rgba(255,255,255,0.7)", k: entra(t, BUIT - 0.15) }); }); const n = t > GENI - 0.4, b = n ? 20 * Math.abs(Math.sin(t * 7)) : 0; sombra(c, 340, 2126, 200); const q = gente(c, { ...SAMIR, ...(n ? { gorro: "corona", colorGorro: "#ffd23f" } : {}) }, { x: 340, suelo: 2120 - b, alto: 940, pose: "quieto", cara: "contento", t, manoD: [565, 1600 - b], manoI: n ? [130, 1580 - b] : [200, 1840] }); lampada(c, 585, 1640 - b, 0.95, t, { ang: 0.1 * Math.sin(t * 6) }); confeti(c, 540, 1300, t, GENI - 0.2, {}); const i = n ? 2 : t > UNA - 0.3 ? 1 : 0; letrero(c, 540, 850, ["it WORKS", "1 lamp. DONE.", "GENIUS"][i], [150, 124, 176][i], { fondo: ["#fff", "#ffd23f", "#8fe05c"][i], k: entra(t, [f.desde + 0.1, UNA - 0.2, GENI - 0.25][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
