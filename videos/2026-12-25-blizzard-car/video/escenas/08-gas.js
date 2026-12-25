// «If snow blocks it, the gas comes back inside. You can’t see it. You can’t smell it.» El fantasma del gas choca con el tapón, da la vuelta y entra de puntillas; Samir ni se entera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { coche, dentro, fantasma, gente, nieve, paramo, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "if@8", TAPA = f.en("blocks"), DENTRO = f.en("inside"), VER = f.en("see"), OLER = f.en("smell");
export function pinta(c, t) {
  const u = p.rango(t, TAPA, DENTRO), w = Math.sin(t * 6), v = p.rango(t, VER - 0.2, VER + 0.3), x = p.recorrido([[0, 60], [0.35, 90], [0.7, 260], [1, 560]])(u), y = p.recorrido([[0, 1750], [0.35, 1500], [0.7, 1180], [1, 1400]])(u), z = p.suaviza(p.rango(t, DENTRO - 0.1, VER));
  p.pantalla(c, { x: 540, y: p.mezcla(1160, 1240, z), zoom: p.mezcla(1, 1.2, z) + 0.05 * p.rango(t, VER, f.hasta) }, () => {
    paramo(c, t); coche(c, 560, 1900, 1.0, t, { vibra: 1, luz: 1, nieva: 0.45, dentro: (c) => { p.persona(c, e, { x: 60, suelo: 80, alto: 580, quien: { ...p.GENTE.samir, ropa: "#e8553a", gorro: "lana" }, pose: "quieto", cara: t > OLER ? "duda" : "contento", mira: t > OLER ? -0.8 * w : 0.6, giro: 0.05 * w, t }); if (u >= 1) fantasma(c, -150, -330, 0.72, t, { boca: "risa", mira: 0.8, a: p.mezcla(0.95, 0.3, v) }); } }); c.fillStyle = "#fff"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; p.circulo(c, 10, 1810, 76 + 6 * Math.sin(t * 9)); c.fill(); c.stroke(); if (u < 1) fantasma(c, x, y, 0.85, t, { boca: u < 0.35 ? "o" : "feliz", mira: u < 0.35 ? -1 : 1, a: 0.92 }); nieve(c, t, { n: 34, viento: 0.6 }); if (t > VER - 0.05) texto(c, 390, 860, "CAN'T SEE", 96, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, VER - 0.05, VER + 0.12)), ang: -0.06 }); if (t > OLER - 0.05) texto(c, 680, 990, "CAN'T SMELL", 92, { color: "#ffe04a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, OLER - 0.05, OLER + 0.12)), ang: 0.05 });
  });
}
