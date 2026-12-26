// «Doorbell. Cold drinks for everybody. You're a genius.» Suena el timbre: los invitados levantan latas heladas y a Iris le sale una aureola de genio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, fondo, rayos, entra, IRE, llauna, sombra, confeti, letrero, NORA, LOLA } from "../comun.js";
const f = voz.frase(14);
export const empieza = "doorbell@14", TOTHOM = f.en("everybody"), GENI = f.en("genius");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [TOTHOM, 1], [GENI, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("cold") - 0.1; if (!n) { fondo(c, "#ffd6e6", "#ffcadf", 1980, "#c98a5a"); const z = 10 * Math.sin(t * 60); e.objeto(c, (c) => { e.caja(c, 390 + z, 1330, 300, 420, 40, "#fff"); e.bola(c, 540 + z, 1600, 80, "#ff4f5c"); }); ojos(c, 540 + z, 1440, 1.6, t, { boca: "o", cejas: 0.4 }); c.strokeStyle = "#ff4f5c"; c.lineWidth = 20; c.lineCap = "round"; for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const v = (t * 2 + i / 3) % 1; c.globalAlpha = 1 - v; c.beginPath(); c.arc(540 + q * 180, 1540, 60 + 200 * v, q > 0 ? -0.7 : 2.44, q > 0 ? 0.7 : 3.84); c.stroke(); } c.globalAlpha = 1; letrero(c, 540, 850, "DING DONG", 150, { fondo: "#ffd23f", k: entra(t, f.desde), ang: -0.03 }); return; }
    rayos(c, t * 1.4, "#8fdcff", "#7fd0f8", 1500); confeti(c, t); [[NORA, 215], [LOLA, 865]].forEach(([Q, X], i) => { const b = 24 * Math.abs(Math.sin(t * 7 + i)); sombra(c, X, 1996, 130); const g = gente(c, Q, { x: X, suelo: 2000 - b, alto: 820, pose: "quieto", cara: "contento", giro: 0.05 * w, t: t + i, [i ? "manoD" : "manoI"]: [X + (i ? 150 : -150), 1590 - b] }), m = i ? g.manoD : g.manoI; llauna(c, m[0], m[1] + 60, 0.5, t, { frio: 1 }); }); const u = p.suaviza(p.rango(t, GENI - 0.3, GENI + 0.1)); sombra(c, 540, 2106, 180); const g = gente(c, IRE, { x: 540, suelo: 2100 - 30 * u, alto: 900, pose: "jarras", cara: t > GENI - 0.1 ? "listo" : "contento", mira: 0, giro: 0.03 * w, t }), [x, y] = g.cabeza, R = g.radio; if (u > 0) { c.strokeStyle = "#1f1b3d"; for (const [col, W] of [["#1f1b3d", 40], ["#ffd23f", 22]]) { c.strokeStyle = col; c.lineWidth = W; p.ovalo(c, x, y - R * 1.65 - 80 * (1 - u) + 8 * w, R * 0.8 * u, R * 0.2 * u); c.stroke(); } } letrero(c, 540, 830, t > GENI - 0.2 ? "GENIUS" : "cheers!", 130, { fondo: "#fff", k: entra(t, t > GENI - 0.2 ? GENI - 0.2 : f.en("cold")), ang: -0.03 });
  });
}
