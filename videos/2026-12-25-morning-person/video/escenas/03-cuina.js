// «I put mine in the kitchen. Now I sleep in the kitchen.» Suena; Teo cruza la cocina como un zombi, lo apaga y se queda dormido abrazado a la nevera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PJ, alarma, gente, letrero, nevera, nit, sombra } from "../comun.js";
const f = voz.frase(3);
export const empieza = "i@3", COCINA = f.en("kitchen"), DUERMO = f.en("sleep");
export function pinta(c, t) {
  const g = t > f.en("now") - 0.1, u = p.rango(t, f.desde - 0.2, f.en("now")), w = Math.sin(t * 2.4);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [COCINA, 1], [DUERMO, 1.05], [f.hasta + 0.4, 1.14]])(t) }, () => {
    nit(c, t, { luna: 0, a: "#4a5298", b: "#525ba4" }); nevera(c, 720, 1980, 1.12, t, { boca: g ? "feliz" : "o", mira: -0.8, cierra: g ? 1 : 0, cejas: g ? 0 : -0.6 }); e.objeto(c, (c) => { e.caja(c, 900, 1720, 300, 270, 14, "#c98a5c"); e.caja(c, 880, 1690, 340, 44, 10, "#fff"); }); alarma(c, 985, 1570, 80, t, { suena: g ? 0 : 1, boca: g ? "raya" : "risa", mira: -0.7 }); const X = p.mezcla(140, 340, u); sombra(c, X, 1996, 170); if (g) { e.objeto(c, (c) => { e.caja(c, 140, 1960, 380, 60, 30, "#ff9a6a"); }); } const r = gente(c, PJ, { x: X, suelo: 1990, alto: 900, pose: g ? "quieto" : "camina", cara: g ? "dormido" : "ahogo", mira: 0.8, giro: g ? 0.24 + 0.02 * w : 0.1, t, manoI: g ? [540, 1640] : [X + 200, 1540], manoD: g ? [575, 1560] : [X + 230, 1480] }); if (g) for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; c.save(); c.globalAlpha = 1 - q; c.translate(r.cabeza[0] - 60 - 120 * q, r.cabeza[1] - r.radio * 1.0 - 170 * q); c.scale(0.7 + q, 0.7 + q); c.strokeStyle = "#fff"; c.lineWidth = 14; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-24, -28); c.lineTo(24, -28); c.lineTo(-24, 28); c.lineTo(24, 28); c.stroke(); c.restore(); } letrero(c, 540, 870, g ? "new bedroom" : "RING RING", 120, { fondo: g ? "#8fd0ff" : "#ff5c5c", color: g ? "#1f1b3d" : "#fff", k: p.rebota(p.rango(t, g ? DUERMO - 0.2 : f.desde, (g ? DUERMO - 0.2 : f.desde) + 0.2)) * (g && t < DUERMO - 0.2 ? 0 : 1), ang: g ? -0.03 : 0.04 * Math.sin(t * 30) });
  });
}
