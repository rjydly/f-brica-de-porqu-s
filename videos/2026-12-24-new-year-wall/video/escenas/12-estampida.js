// «The elephant screamed, the other elephants panicked, and they ran over the Romans.» Trompetazo con la trompa al cielo; todos los elefantes dan media vuelta y los romanos salen volando como bolos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LEGION, colinas, elefante, estallido, polvo, rayas, romano, texto, tiembla } from "../comun.js";
const f = voz.frase(12);
export const empieza = "the@12", GRITA = f.en("screamed"), PANICO = f.en("panicked"), ENCIMA = f.en("over");
export function pinta(c, t) {
  const w = Math.sin(t * 9); if (t < f.en("other") - 0.15) { const k = p.rebota(p.rango(t, GRITA - 0.1, GRITA + 0.12)); return p.pantalla(c, { x: 520 + 10 * Math.sin(t * 50) * p.rango(t, GRITA - 0.1, GRITA), y: 1090, zoom: p.recorrido([[f.desde - 0.3, 1.1], [GRITA, 1.26], [f.en("other"), 1.16]])(t) }, () => {
    colinas(c, t, { pueblo: 0, cielo: "#ff9d6b" }); if (t > GRITA - 0.1) for (let i = 0; i < 4; i++) { const u = (t * 2.2 + i / 4) % 1; c.strokeStyle = `rgba(255,255,255,${1 - u})`; c.lineWidth = 20; c.beginPath(); c.arc(800, 820, 80 + 420 * u, -2.6, 0.6); c.stroke(); } elefante(c, 260, 1840, 1, t, { quieto: 1, trompa: k, boca: "risa", cierra: 0, miraY: -1, chichon: 1 }); if (t > GRITA - 0.1) texto(c, 420, 790, "PRRRRT!", 150, { color: "#ffffff", contorno: "#1f1b3d", k, ang: -0.1 + 0.04 * Math.sin(t * 30) }); }); }
  const T = ENCIMA - 0.25, [a, b] = tiembla(t, T, 0.9, 26), sal = 14 * Math.abs(Math.sin(t * 12));
  p.pantalla(c, { x: 540 + a, y: 1050 + sal + b, zoom: p.recorrido([[f.en("other") - 0.15, 1.12], [PANICO, 1.02], [T, 0.96], [f.hasta + 0.5, 1.08]])(t) }, () => {
    colinas(c, t, { pueblo: 0, corre: -(t - f.en("other")) * 900 }); rayas(c, t, { dir: -1, n: 14, y0: 900, y1: 1800 }); const x0 = p.recorrido([[f.en("other") - 0.15, 1500], [PANICO, 780], [T, 560], [f.hasta + 0.5, 380]])(t); [[430, 1500, 0.55], [180, 1620, 0.68], [560, 1650, 0.72]].forEach(([d, Y, s], i) => elefante(c, x0 + d, Y, s, t, { dir: -1, boca: "o", ritmo: 1.3, fase: i * 1.7, cejas: -1, trompa: 0.7, manta: ["#3aa0ff", "#ffc93c", "#2fae66"][i] }));
    LEGION.concat(LEGION).forEach((q, i) => { const T1 = T + i * 0.13, u = p.rango(t, T1, T1 + 1.1), X = 60 + i * 60, S = 1800 + (i % 3) * 30; if (u >= 1) return; const xx = X - (i - 2.5) * -240 * u, yy = S - 1500 * u + 1300 * u * u; c.save(); c.translate(xx, yy - 260); c.rotate(u * (i % 2 ? 9 : -9)); c.translate(-xx, -(yy - 260)); romano(c, q, { x: xx, suelo: yy, alto: 560, pose: u > 0 ? "cae" : "tiembla", cara: "grito", mira: 1, t: t + i }, { escudo: 0 }); c.restore(); });
    for (const d of [0, 0.33, 0.66]) polvo(c, x0 + 420, 1840, 330, (t * 2.4 + d) % 1, { dir: 1 }); elefante(c, x0, 1840, 0.95, t, { dir: -1, boca: "risa", ritmo: 1.3, chichon: 1, trompa: 1, cejas: -1 }); estallido(c, 300, 1500, 480, p.rango(t, T, T + 0.18), "#ffffff");
  });
}
