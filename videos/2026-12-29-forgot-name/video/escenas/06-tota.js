// «Your own name. The one you've had your whole life.» Teo de bebé, de niño y de mayor, siempre con la misma etiqueta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, etiqueta, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(6);
export const empieza = "your@6", NOM = f.en("name"), TOTA = f.en("whole"), VIDA = f.en("life");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffc36b", "#ffb95a", 2000, "#e09a48"); [[180, 480, f.desde, "contento"], [475, 760, TOTA - 0.5, "contento"], [835, 1010, TOTA, "duda"]].forEach(([x, H, T, cara], i) => { const k = entra(t, T - 0.05); if (k <= 0) return; if (!i) { const z = p.suaviza(p.rango(t, TOTA - 0.9, TOTA - 0.45)); x = p.mezcla(540, 180, z); H = p.mezcla(820, 480, z); } sombra(c, x, 2086, 60 + 50 * i); c.save(); c.translate(x, 2080); c.scale(k, k); const r2 = gente(c, i === 0 ? { ...TEO, ropa: "#9fdcff" } : i === 1 ? { ...TEO, ropa: "#ff5c5c" } : TEO, { x: 0, suelo: -10 * Math.abs(Math.sin(t * 5 + i)), alto: H, pose: i === 1 ? "saluda" : "quieto", cara, mira: i === 2 ? -0.5 : 0.5, t: t + i }); etiqueta(c, 0, -H * 0.24, H / 1500, "TEO", { mida: 130, ang: 0.05 * Math.sin(t * 5 + i) }); if (!i) { const [X, Y] = r2.cabeza, R = r2.radio; e.objeto(c, (c) => { e.bola(c, X + R * 0.1, Y + R * 0.55, R * 0.2, "#ff5c8a"); }); } c.restore(); }); letrero(c, 540, 850, t > TOTA - 0.2 ? "your WHOLE life" : "your OWN name", 114, { fondo: t > TOTA - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > TOTA - 0.2 ? TOTA - 0.1 : NOM - 0.3), ang: -0.03 });
  });
}
