// «Did you get hotter? No. Sorry. You have the same face.» Teo se hace ojitos en el espejo; tachón; dos retratos idénticos, con el mismo grano, que late.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, ABUELO, estallido, flecha, gente, letrero, rayos, retrato, sombra, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "did@4", NO = f.en("no"), IGUAL = f.en("same");
export function pinta(c, t) {
  const n = t > f.en("have") - 0.35, w = Math.sin(t * 6), k = p.rebota(p.rango(t, NO - 0.1, NO + 0.1)), z = p.rebota(p.rango(t, f.en("have") - 0.35, f.en("have")));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [NO, 1.1], [f.en("have"), 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    rayos(c, t, n ? "#3fae9a" : "#ff9a5c", n ? "#49baa6" : "#ffa76c"); if (!n) { sombra(c, 540, 2026, 190); gente(c, TEO, { x: 540, suelo: 2020, alto: 1080, pose: "jarras", cara: t > NO - 0.05 ? "triste" : "listo", mira: 0.6 * Math.sin(t * 4), giro: 0.07 * w, t }); if (t > NO - 0.1) texto(c, 540, 860, "NO.", 250, { color: "#ff3b4e", contorno: "#1f1b3d", k, ang: -0.05 }); return; }
    [[285, "SINGLE", -0.03], [795, "TAKEN", 0.03]].forEach(([x, d, a], i) => { retrato(c, x, 1250, 1.12 * z, TEO, t, { cara: "normal", ang: a, marco: i ? "#ff5c8a" : "#8a93ad" }); e.objeto(c, (c) => e.bola(c, x + 104, 1342, (13 + 5 * Math.abs(Math.sin(t * 5))) * z, "#ff3b4e")); letrero(c, x, 1610, d, 92, { fondo: i ? "#ff5c8a" : "#fff", color: i ? "#fff" : "#1f1b3d", k: z, ang: a }); }); if (t > IGUAL - 0.1) { const g = p.rebota(p.rango(t, IGUAL - 0.1, IGUAL + 0.1)); texto(c, 540, 1270, "=", 260 * g, { color: "#ffe04a", contorno: "#1f1b3d" }); texto(c, 540, 1810, "same pimple", 100, { color: "#fff", contorno: "#1f1b3d", k: g, ang: -0.03 }); }
  });
}
