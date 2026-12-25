// «So try it on your crush. Nothing? It’s okay. Maybe they slept really well.» Nora bosteza delante de Teo, con corazones; él, fresco como una lechuga, haciendo pesas y brillando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, boca, bosteza, corazones, fondo, gente, letrero, sombra, texto, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "so@13", CRUSH = f.en("crush"), NADA = f.en("nothing"), DURMIO = f.en("slept");
export function pinta(c, t) {
  const u = boca(t, f.desde + 0.15, NADA - f.desde), n = t > NADA - 0.05, z = p.suaviza(p.rango(t, DURMIO - 0.3, DURMIO)), w = Math.sin(t * 6), P = Math.max(0, Math.sin(t * 9));
  p.pantalla(c, { x: p.mezcla(540, 640, z), y: 1150, zoom: p.recorrido([[f.desde, 1.1], [NADA, 1], [DURMIO, 1.12], [f.hasta + 0.4, 1.2]])(t) }, () => {
    fondo(c, "#ffc9de", "#ffbdd6", 1800, "#c9789a"); if (!n) corazones(c, 270, 1230, t, { n: 5, ancho: 300, alto: 420 }); sombra(c, 270, 2006, 170); const r = gente(c, NORA, { x: 270, suelo: 2000, alto: 960, pose: n ? "quieto" : "arriba", cara: n ? "triste" : u > 0.1 ? "dormido" : "contento", mira: 1, giro: 0.04 * w, t }); bosteza(c, r, u); sombra(c, 790, 2006, 170); const y = 2000; const q = gente(c, { ...TEO, ropa: "#4cc9f0", franja: "#fff" }, { x: 790, suelo: y, alto: 960, pose: z > 0.5 ? "quieto" : "quieto", cara: z > 0.5 ? "contento" : "feliz", mira: z > 0.5 ? 0 : -0.7, giro: 0.04 * w, t, ...(z > 0.5 ? { manoI: [600, 1560 - 170 * P], manoD: [980, 1560 - 170 * P] } : {}) }); if (z > 0.5) e.objeto(c, (c) => { const [, Y] = q.manoI, [, Z] = q.manoD, X0 = q.manoI[0], X1 = q.manoD[0]; tira(c, [X0 - 90, Y, X1 + 90, Z], 22, "#c5cbdd"); for (const [X, V] of [[X0 - 90, Y], [X1 + 90, Z]]) e.caja(c, X - 34, V - 110, 68, 220, 26, "#ff5c6c"); e.bola(c, X0, Y, 42, "#b97a50"); e.bola(c, X1, Z, 42, "#b97a50"); }); if (z > 0.3) for (let i = 0; i < 5; i++) { const g = t * 1.5 + i * 1.257, s = 0.5 + 0.5 * Math.sin(t * 7 + i); c.fillStyle = "#fff"; p.estrella(c, 790 + 330 * Math.cos(g), 1290 + 260 * Math.sin(g), 4, 46 * s + 8, 14 * s + 3, 0); c.fill(); } if (n && z < 0.5) texto(c, 540, 870, "...", 240, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, NADA - 0.05, NADA + 0.12)) }); if (t > DURMIO) letrero(c, 700, 830, "9 HOURS", 120, { fondo: "#1f1b3d", color: "#7dffb0", k: p.rebota(p.rango(t, DURMIO, DURMIO + 0.18)), ang: -0.04 });
  });
}
