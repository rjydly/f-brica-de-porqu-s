// «Step four. Never look at their stories. That's what your grandma's account is for.» En el móvil, la cuenta de la abuela mira las historias del ex.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, movil, AVIA, platja, texto, letrero, prohibido } from "../comun.js";
const f = voz.frase(6);
export const empieza = "step@6", NO = f.en("never"), HIST = f.en("stories"), AVI = f.en("grandma's");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AVI, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("that's") - 0.05; fondo(c, n ? "#a895ff" : "#ffc9c9", n ? "#9f8bfb" : "#ffbfbf"); movil(c, 540, 1520 + 8 * w, 1.75, t, { ang: 0.02 * w, dentro: (c) => { c.fillStyle = "#fff"; c.fillRect(-140, -250, 280, 500); if (!n) { platja(c, -140, -250, 280, 500, t); for (let i = 0; i < 4; i++) { c.fillStyle = i < Math.floor((t - f.desde) * 1.5) % 4 + 1 ? "#fff" : "rgba(255,255,255,0.45)"; c.fillRect(-126 + i * 65, -236, 56, 10); } } else { c.save(); p.circulo(c, 0, -90, 110); c.fillStyle = "#ffe0b8"; c.fill(); c.lineWidth = 12; c.strokeStyle = "#ff5c8a"; c.stroke(); c.clip(); gente(c, AVIA, { x: 0, suelo: 200, alto: 400, pose: "quieto", cara: "contento", mira: 0.4 * w, t }); c.restore(); texto(c, 0, 66, "@grandma", 50, { color: "#1f1b3d" }); e.caja(c, -104, 116, 208, 86, 26, "#4c8dff", { grosor: 6 }); texto(c, 0, 160, "WATCH", 48, { color: "#fff" }); } } }); if (!n) prohibido(c, 540, 1520, 330, entra(t, NO)); letrero(c, 540, 880, n ? "GRANDMA'S account" : "step 4: don't look", n ? 82 : 104, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? AVI - 0.2 : NO - 0.1), ang: -0.03 });
  });
}
