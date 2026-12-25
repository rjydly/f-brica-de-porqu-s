// «But the person who laughs at your jokes when you have nothing to give them? Keep that one.» Teo, sin corona y con los bolsillos vacíos; Lola, en el banco, muerta de risa; un corazón los rodea.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, TEO, corazones, gente, jajas, letrero, sombra, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "but@13", NADA = f.en("nothing"), QUEDATELA = f.en("keep");
export function pinta(c, t) {
  const n = t > NADA - 0.2 && t < QUEDATELA - 0.2, q = t > QUEDATELA - 0.15, w = Math.sin(t * 5), k = p.rebota(p.rango(t, QUEDATELA - 0.15, QUEDATELA + 0.15));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [NADA, 1.08], [QUEDATELA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.fillStyle = "#ffb88a"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#ffd6a0"; p.circulo(c, 540, 1500, 620); c.fill(); c.fillStyle = "#ffe9b8"; p.circulo(c, 540, 1500, 380); c.fill(); if (k > 0) { c.fillStyle = "#ff7a94"; p.corazon(c, 540, 1500, 900 * k * (1 + 0.04 * Math.sin(t * 8))); c.fill(); } c.fillStyle = "#7fbf7a"; c.fillRect(-900, 1880, 2900, 1500); e.objeto(c, (c) => { for (const x of [170, 910]) e.caja(c, x - 18, 1700, 36, 270, 8, "#5c4a6b"); for (const y of [1470, 1560]) e.caja(c, 90, y, 900, 64, 16, "#c98a4c"); e.caja(c, 70, 1720, 940, 60, 16, "#c98a4c"); }); sombra(c, 540, 1980, 420); const r = gente(c, TEO, { x: 330, suelo: 1960, alto: 860, pose: "sentado", cara: q ? "feliz" : n ? "preocupado" : "contento", mira: 0.7, giro: 0.03 * w, t, ...(n ? { manoI: [190, 1790], manoD: [470, 1790] } : {}) }); if (n) e.objeto(c, (c) => { for (const m of [r.manoI, r.manoD]) e.pieza(c, (g) => p.poligonoRedondo(g, [[m[0] - 30, m[1] + 10], [m[0] + 30, m[1] + 10], [m[0] + 20, m[1] + 90 + 6 * w], [m[0] - 20, m[1] + 90 - 6 * w]], 14), "#fff"); }); gente(c, LOLA, { x: 750, suelo: 1960 - 18 * Math.abs(Math.sin(t * 9)), alto: 860, pose: "sentado", cara: "contento", mira: -0.6, giro: 0.07 * Math.sin(t * 9), t }); jajas(c, 800, 1260, t, { n: 3, ancho: 420, alto: 230, tam: 84 }); if (q) { corazones(c, 540, 1240, t, { n: 6, ancho: 700, alto: 240, tam: 46 }); letrero(c, 540, 860, "keep her", 130, { fondo: "#ff5c8a", color: "#fff", k, ang: -0.03 }); } else if (n) letrero(c, 540, 905, "$0.00", 130, { k: p.rebota(p.rango(t, NADA - 0.2, NADA)), ang: 0.03 }); void tira;
  });
}
