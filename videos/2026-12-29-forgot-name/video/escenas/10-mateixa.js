// «It's the same word. And people remember the job better.» Dos marcadores: el oficio sube; el nombre se queda abajo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, etiqueta, barretForner, texto, letrero, ABUELO } from "../comun.js";
const f = voz.frase(10);
export const empieza = "it's@10", MATEIXA = f.en("same"), FEINA = f.en("job"), MILLOR = f.en("better");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#4a43a0", "#453e98", 2060, "#38327f"); const u = p.llega(p.rango(t, FEINA - 0.3, MILLOR + 0.2)); [[300, "job", "#2fae6b", 0.35 + 0.48 * u], [780, "name", "#ff5c5c", 0.35 + 0.08 * u]].forEach(([x, q, col, h], i) => { const H = 640 * h, k = entra(t, f.desde + i * 0.12); e.objeto(c, (c) => e.caja(c, x - 150, 2070 - H * k, 300, H * k, 20, col)); texto(c, x, 2010, q, 90 * Math.min(1, k), { color: "#fff", contorno: "#1f1b3d" }); const y = 2070 - H * k; c.save(); c.translate(x, y - 12 * Math.abs(Math.sin(t * 5 + i)) * (i ? 0.3 : 1)); const r2 = gente(c, { ...ABUELO, ropa: i ? "#6a6790" : "#fff", franja: i ? "#7d7aa0" : "#ff5c5c" }, { x: 0, suelo: 0, alto: 430, pose: !i && u > 0.5 ? "arriba" : "quieto", cara: i ? (u > 0.5 ? "triste" : "normal") : "contento", t }); if (!i) barretForner(c, r2); else etiqueta(c, 0, -110, 0.24, "BAKER", { mida: 110 }); c.restore(); }); letrero(c, 540, 850, t > FEINA - 0.4 ? "the JOB wins" : "SAME word", 136, { fondo: t > FEINA - 0.4 ? "#8fe05c" : "#fff", k: entra(t, t > FEINA - 0.4 ? FEINA - 0.2 : MATEIXA - 0.15), ang: -0.03 });
  });
}
