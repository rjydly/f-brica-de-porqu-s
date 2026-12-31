// «So you don't hate your voice. You just hate knowing it's yours.» Nora baila con la voz; aparece la etiqueta «TÚ» y la odia.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, movil, JO, ona, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", NO = f.en("don't"), SABER = f.en("knowing"), TEVA = f.en("yours");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TEVA, 1.04], [FIN + 0.4, 1.09]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > TEVA - 0.3; fondo(c, n ? "#e8705c" : "#ffd98a", n ? "#de6853" : "#ffd27a", 2060, n ? "#b84f3f" : "#e0a84a"); movil(c, 800, 1620, 1.2, t, { ang: 0.05 * Math.sin(t * 4), dentro: (c) => { c.fillStyle = "#fff"; c.fillRect(-140, -250, 280, 500); ona(c, 0, -60, 220, 170, t, { n: 11, col: n ? "#ff3b4e" : "#2fae6b" }); const k = entra(t, TEVA - 0.3); if (k > 0) { c.save(); c.translate(0, 130); c.rotate(-0.1); c.scale(k, k); e.objeto(c, (c) => e.caja(c, -110, -60, 220, 120, 20, "#ffd23f")); texto(c, 0, 5, "YOU", 96); c.restore(); } } }); sombra(c, 320, 2126, 180); if (n) gente(c, JO, { x: 320, suelo: 2120, alto: 960, pose: "cabeza", cara: "dolor", giro: 0.03 * Math.sin(t * 20), t }); else gente(c, JO, { x: 320 + 24 * Math.sin(t * 7), suelo: 2120 - 24 * Math.abs(Math.sin(t * 7)), alto: 960, pose: "quieto", cara: "feliz", giro: 0.09 * Math.sin(t * 7), t }); letrero(c, 540, 850, n ? "it's YOURS" : "you DON'T hate it", n ? 156 : 98, { fondo: "#fff", k: entra(t, n ? TEVA - 0.25 : NO - 0.1), ang: -0.03 });
  });
}
