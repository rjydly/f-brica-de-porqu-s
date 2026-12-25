// «It works with songs. With neighbors. And with your own nose.» Una radio que baila, un vecino en bata que saluda y una nariz con patas: el cerebro, cada vez más enamorado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, bocadillo, cerebro, corazones, fondo, gente, nariz, ojos, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "it@5", CANCION = f.en("songs"), VECINO = f.en("neighbors"), NARIZ = f.en("nose");
export function pinta(c, t) {
  const i = t < VECINO - 0.3 ? 0 : t < NARIZ - 0.45 ? 1 : 2, T = [f.desde - 0.1, VECINO - 0.3, NARIZ - 0.45][i], k = p.rebota(p.rango(t, T, T + 0.25)), w = Math.sin(t * 8), b = Math.abs(Math.sin(t * 8));
  p.pantalla(c, { x: 540, y: 1150, zoom: 1.04 + 0.06 * p.rango(t, T, T + 1.4) }, () => {
    rayos(c, t, ["#ff7a9c", "#4fae7a", "#f0a02e"][i], ["#ff8aa9", "#5cba87", "#f7ac40"][i], 1300); c.save(); c.translate(360, 1500); c.scale(k, k); if (i === 0) e.objeto(c, (c) => { c.save(); c.translate(0, -40 * b); c.rotate(0.08 * w); tiraRadio(c, t); c.restore(); }); else if (i === 1) gente(c, { ...ABUELO, ropa: "#7fc9ff", franja: "#fff", pantalon: "#7fc9ff" }, { x: 0, suelo: 480, alto: 980, pose: "saluda", cara: "contento", mira: 0.6, giro: 0.05 * w, t }); else nariz(c, 0, 90 - 40 * b, 1.7, t, { brazo: 1 }); c.restore(); if (i === 0) for (let j = 0; j < 3; j++) { const q = (t * 0.8 + j / 3) % 1; texto(c, 200 + j * 170, 1240 - 330 * q, "♪", 130, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q), ang: 0.2 * w }); } cerebro(c, 850, 1690 - 16 * b, 0.9, t, { boca: "risa", mira: -0.8, brazos: [[-190, -40 + 20 * w], [190, -40 - 20 * w]] }); corazones(c, 850, 1440, t, { n: 3 + 2 * i, ancho: 260, alto: 360 });
  });
}
function tiraRadio(c, t) { c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.beginPath(); c.moveTo(170, -190); c.lineTo(260, -420); c.stroke(); e.bola(c, 260, -430, 20, "#ff3b4e"); e.caja(c, -290, -200, 580, 400, 60, "#5b6cff"); for (const q of [-160, 160]) { e.bola(c, q, 40, 108 + 8 * Math.sin(t * 16), "#1f1b3d"); e.bola(c, q, 40, 46, "#c5cbdd"); } ojos(c, 0, -80, 1.15, t, { boca: "risa" }); }
