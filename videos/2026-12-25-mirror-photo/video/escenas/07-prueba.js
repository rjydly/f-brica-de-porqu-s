// «In nineteen seventy seven, they tested it. People liked their mirror face more.» Laboratorio de los setenta: Iris ante dos retratos, la foto y el espejo; escoge el del espejo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, corazones, foto, gente, letrero, rayos, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "in@7", PRUEBA = f.en("tested"), GUSTA = f.en("mirror");
export const RETRATO = (c, t, al, cara = "contento") => { c.save(); c.scale(al ? -1 : 1, 1); p.persona(c, e, { x: 20, suelo: 600, alto: 880, quien: { ...IRIS }, pose: "quieto", cara, mira: 0.7, giro: 0.1, t }); c.restore(); };
export function pinta(c, t) {
  const n = t > GUSTA - 0.2, k = n ? p.rebota(p.rango(t, GUSTA - 0.2, GUSTA + 0.05)) : 0, w = Math.sin(t * 6), q = [f.desde + 0.6, f.desde + 0.8].map((T) => p.rebota(p.rango(t, T, T + 0.2)));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [PRUEBA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    c.fillStyle = "#e8a23c"; c.fillRect(-900, -900, 2900, 3700); for (let i = 0; i < 5; i++) for (let j = 0; j < 8; j++) { const X = -100 + i * 320 + (j % 2) * 160, Y = 240 + j * 260; c.fillStyle = "#d98a2a"; p.circulo(c, X, Y, 110 + 6 * Math.sin(t * 3 + i + j)); c.fill(); c.fillStyle = "#c96f22"; p.circulo(c, X, Y, 58); c.fill(); } if (t < PRUEBA + 0.1) letrero(c, 540, 790, "1977", 170, { fondo: "#7a3b1e", color: "#ffe04a", k: p.rebota(p.rango(t, f.desde - 0.05, f.desde + 0.15)), ang: -0.04 + 0.02 * w }); else [["PHOTO", 270], ["MIRROR", 810]].forEach(([d, X], i) => letrero(c, X, 860, d, 92, { fondo: i ? "#ff4f8f" : "#1f1b3d", color: "#fff", k: p.rebota(p.rango(t, PRUEBA + 0.1, PRUEBA + 0.3)) * (i && n ? 1.1 : 1), ang: i ? 0.03 : -0.03 })); if (q[0] > 0.02) foto(c, 270, 1230, 0.86 * q[0] * (1 - 0.12 * k), -0.05, (c) => RETRATO(c, t, 0), { fondo: n ? "#8b93a8" : "#8fd0ff" }); if (q[1] > 0.02) foto(c, 810, 1230, 0.86 * q[1] * (1 + 0.12 * k), 0.05 + 0.03 * w * k, (c) => RETRATO(c, t, 1), { fondo: "#ffc4dd" }); sombra(c, 540, 2206, 190); gente(c, IRIS, { x: 540, suelo: 2200, alto: 740, pose: n ? "senala" : "piensa", cara: n ? "contento" : "duda", mira: n ? 1 : Math.sign(Math.sin(t * 4)), miraY: -0.5, giro: 0.04 * w, t }); if (n) corazones(c, 1000, 1500, t, { n: 5, ancho: 160, alto: 420 });
  });
}
