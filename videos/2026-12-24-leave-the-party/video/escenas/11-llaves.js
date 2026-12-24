// «You still have the glass. And your keys are where the glass was.» El vaso, feliz en la mano; arriba, en la cocina, las llaves solas bajo un foco, con una lágrima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, fiesta, gente, llaves, noche, vaso } from "../comun.js";
const f = voz.frase(11);
export const empieza = "you@11", LLAVES = f.en("keys"), DONDE = f.en("where");
export function pinta(c, t) {
  const n = t > LLAVES - 0.3, w = Math.sin(t * 7), u = p.rango(t, LLAVES - 0.3, LLAVES - 0.05);
  p.pantalla(c, { x: 540, y: 1110, zoom: n ? p.recorrido([[LLAVES - 0.3, 1.25], [LLAVES, 1.04], [f.hasta + 0.5, 1.26]])(t) : p.recorrido([[f.desde, 1.02], [LLAVES, 1.14]])(t) }, () => {
    if (!n) { noche(c, t); c.fillStyle = "#4b4f72"; c.fillRect(-900, 1800, 2900, 1400); const r = gente(c, SAMIR, { x: 330, suelo: 2060, alto: 1080, pose: "quieto", cara: "preocupado", mira: 1, giro: 0.04 * w, t, manoD: [620, 1500] }); vaso(c, 700, 1560 - 30 * Math.abs(w), 1.7, t, { cara: "risa", brazo: 1, mira: -1, ang: 0.08 * w }); e.objeto(c, (c) => { e.bola(c, 610, 1500 - 30 * Math.abs(w), 56, SAMIR.piel?.startsWith?.("#") ? SAMIR.piel : "#eeb083"); }); return; }
    fiesta(c, t, { pared: "#2a2352", raya: "#30285c", suelo: "#1f1a40", luces: 0 }); c.save(); c.globalAlpha = 0.4; c.fillStyle = "#fff6b8"; p.poligono(c, [[480, 300], [600, 300], [900, 1620], [180, 1620]]); c.fill(); c.restore(); e.objeto(c, (c) => { e.caja(c, -100, 1600, 1280, 90, 20, "#e8b56b"); e.caja(c, 60, 1690, 80, 700, 10, "#c98a3c"); e.caja(c, 940, 1690, 80, 700, 10, "#c98a3c"); }); c.strokeStyle = "#ff5c5c"; c.lineWidth = 9; c.setLineDash([26, 20]); c.lineDashOffset = -t * 60; c.beginPath(); c.ellipse(790, 1610, 90, 22, 0, 0, 7); c.stroke(); c.setLineDash([]); llaves(c, 470 + 10 * w, 1240 - 26 * Math.abs(Math.sin(t * 6)), 1.6, t, { mira: Math.sin(t * 3), ang: 0.09 * w }); const q = (t * 0.9) % 1; c.fillStyle = "#4cc9f0"; p.ovalo(c, 420, 1240 + 260 * q * q, 16, 24); c.globalAlpha = 1 - q; c.fill(); c.globalAlpha = 1;
  });
}
