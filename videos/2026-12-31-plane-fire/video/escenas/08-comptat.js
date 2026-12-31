// «You can't see the exit. But you don't need to. Because you counted.» Todo oscuro, EXIT se borra; Nora levanta dos dedos: lo tiene contado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, seient, fum, exit, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "you@8", SORTIDA = f.en("exit"), FALTA = f.en("need"), COMPTAT = f.en("counted");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [COMPTAT, 1.12], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("because") - 0.05; c.fillStyle = n ? "#38327f" : "#332d4e"; c.fillRect(-900, -900, 2900, 3800); if (!n) { const v = 1 - p.rango(t, f.desde, SORTIDA + 0.3); exit(c, 800, 1200, 1.1); c.fillStyle = "rgba(56,50,78," + (0.35 + 0.6 * (1 - v)) + ")"; c.fillRect(-900, -900, 2900, 3800); fum(c, t, 1330, 0.75); } else { for (let i = 0; i < 4; i++) { const k = entra(t, f.en("because") + i * 0.12); seient(c, 150 + i * 260, 1600 + 8 * Math.sin(t * 4 + i), 0.62 * k); texto(c, 150 + i * 260, 1475 + 8 * Math.sin(t * 4 + i), String(i + 1), 130 * k, { color: "#ffd23f", contorno: "#1f1b3d" }); } } sombra(c, 520, 2136, 190); gente(c, JO, { x: 520, suelo: n ? 2590 : 2130, alto: n ? 980 : 900, pose: n ? "senala" : "agachado", cara: n ? "listo" : t > FALTA - 0.4 ? "duda" : "preocupado", mira: n ? 0.3 : 0.8, miraY: n ? -0.5 : -0.2, t }); letrero(c, 540, 850, n ? "you COUNTED" : t > FALTA - 0.3 ? "you DON'T need to" : "can't SEE it", n ? 116 : t > FALTA - 0.3 ? 100 : 136, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? COMPTAT - 0.2 : t > FALTA - 0.3 ? FALTA - 0.3 : f.desde + 0.25), ang: 0.03 });
  });
}
