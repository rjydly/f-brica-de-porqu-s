// «Step two. Go to the gym once. Take forty photos. That's your whole year of gym.» Lola posa con la pesa; las fotos se amontonan: cuarenta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, sombra, letrero, LOLA } from "../comun.js";
const f = voz.frase(4);
export const empieza = "step@4", GIM = f.en("gym"), FOTOS = f.en("forty"), ANY = f.en("year");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FOTOS, 1.05], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#7dd3a0", "#72c994", 1880, "#3d8f66"); const j = Math.floor(t * 2.2) % 3, y = [1330, 1480, 1400][j]; for (let i = 0; i < 12; i++) { const k = entra(t, FOTOS - 0.2 + i * 0.1); if (k > 0) { c.save(); c.translate(120 + (i % 2 ? 840 : 0) + (i % 3) * 20 - 10, 1080 + Math.floor(i / 2) * 170); c.rotate(((i * 37) % 7 - 3) * 0.07); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -88, -98, 176, 196, 10, "#fff"); e.caja(c, -72, -82, 144, 130, 6, ["#ffb27a", "#9fdcff", "#ffd23f"][i % 3]); }); gente(c, LOLA, { x: 0, suelo: 50, alto: 124, pose: ["arriba", "jarras", "saluda"][i % 3], cara: "contento", t: i }); c.restore(); } } sombra(c, 540, 2036, 210); gente(c, LOLA, { x: 540, suelo: 2030, alto: 1060, pose: "quieto", cara: ["contento", "listo", "contento"][j], mira: [-0.6, 0.6, 0][j], giro: [-0.05, 0.05, 0][j], t, manoD: [830, y], manoI: [330, 1640] }); e.objeto(c, (c) => { e.caja(c, 735, y - 30, 190, 32, 10, "#8d95b3"); for (const q of [715, 900]) e.caja(c, q, y - 82, 46, 136, 14, "#ff5c5c"); }); const n = t > ANY - 0.6; letrero(c, 540, 850, n ? "gym: DONE" : t > FOTOS - 0.2 ? "40 photos" : "step 2: gym", 138, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? ANY - 0.4 : t > FOTOS - 0.2 ? FOTOS - 0.15 : GIM - 0.2), ang: n ? 0.03 : -0.03 });
  });
}
