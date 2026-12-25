// «Send this to the friend who already paid for the whole year.» Bruno, dónut en mano, junto a un contrato larguísimo que se desenrolla: 12 MONTHS; la tarjeta de crédito llora.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, fondo, gente, gimnasio, letrero, ojos, sombra, texto } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", PAGO = f.en("paid"), AÑO = f.en("year");
export function pinta(c, t) {
  const w = Math.sin(t * 6), u = p.suaviza(p.rango(t, f.desde, PAGO)), k = p.rebota(p.rango(t, PAGO - 0.2, PAGO)), h = 260 + 700 * u;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [PAGO, 1], [f.hasta + 0.6, 1.09]])(t) }, () => {
    gimnasio(c, t); e.objeto(c, (c) => { e.caja(c, 610, 960, 380, h, 14, "#fff"); e.caja(c, 580, 930, 440, 60, 30, "#e8e0f5"); e.caja(c, 580, 940 + h, 440, 60, 30, "#e8e0f5"); }); c.save(); c.beginPath(); c.rect(610, 990, 380, h - 50); c.clip(); texto(c, 800, 1070, "GYM", 100, { color: "#ff3b4e" }); for (let i = 0; i < 12; i++) { c.fillStyle = "#c9c4d6"; c.fillRect(660, 1150 + i * 58, 190, 16); c.fillStyle = "#ff8fa6"; c.fillRect(880, 1150 + i * 58, 66, 16); } c.restore(); sombra(c, 320, 2016, 190); const m = Math.abs(Math.sin(t * 8)), r = gente(c, BRUNO, { x: 320, suelo: 2010, alto: 980, pose: "quieto", cara: t > AÑO ? "preocupado" : "feliz", mira: t > AÑO ? 0.9 : 0.2, giro: 0.04 * w, t, manoI: [190, 1470 - 40 * m] }), [x, y] = r.manoI; e.objeto(c, (c) => { c.save(); c.translate(x - 20, y - 60); c.rotate(0.1 * w); e.bola(c, 0, 0, 84, "#e0a55c"); e.bola(c, 0, -6, 70, "#ff8fc0"); for (let i = 0; i < 8; i++) { c.save(); c.rotate(i * 0.785); c.fillStyle = ["#fff", "#ffe04a", "#4cc9f0"][i % 3]; c.fillRect(40, -5, 20, 10); c.restore(); } e.bola(c, 0, 0, 24, "#5b8def"); c.restore(); }); if (k > 0.02) { e.objeto(c, (c) => { c.save(); c.translate(560, 1790); c.rotate(-0.1 + 0.04 * w); c.scale(k, k); e.caja(c, -180, -110, 360, 220, 28, "#3fbf7f"); c.fillStyle = "#1f1b3d"; c.fillRect(-172, -76, 344, 40); ojos(c, 0, 20, 0.9, t, { boca: "mal", cejas: -0.9 }); c.restore(); }); for (let i = 0; i < 4; i++) { const q = (t * 1.5 + i / 4) % 1; c.fillStyle = "#6fc3ff"; p.ovalo(c, 560 + (i % 2 ? 1 : -1) * (60 + 60 * q), 1830 + 180 * q, 13, 19); c.fill(); } } if (t > AÑO - 0.2) letrero(c, 540, 830, "12 MONTHS", 140, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, AÑO - 0.2, AÑO)), ang: -0.03 });
  });
}
