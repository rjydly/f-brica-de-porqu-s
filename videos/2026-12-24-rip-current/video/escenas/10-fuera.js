// «Cross the edge, and it lets you go. Then swim back in at an angle.» Cruza la línea y las flechas lo sueltan; vuelve en diagonal hasta la arena.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PASILLO, camino, nadador, planta } from "../comun.js";
import { CAMARA, FIN } from "./09-lado.js";
const f13 = voz.frase(13), f14 = voz.frase(14);
export const empieza = "cross@13", paso = "sigue", CRUZA = f13.en("edge"), LIBRE = f13.en("go"), VUELVE = f14.en("swim"), LLEGA = f14.hasta;
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, LIBRE, VUELVE + 0.6));
  p.pantalla(c, { x: p.mezcla(CAMARA.x, 640, u), y: p.mezcla(CAMARA.y, 1140, u), zoom: CAMARA.zoom }, () => {
    planta(c, t, { borde: 1, flechas: 1 });
    const x = p.recorrido([[f13.desde, FIN[0]], [CRUZA + 0.25, 740], [LIBRE + 0.3, 770], [VUELVE, 770], [LLEGA + 0.1, 965]])(t), y = p.recorrido([[f13.desde, FIN[1]], [CRUZA + 0.25, 950], [VUELVE, 950], [LLEGA + 0.1, 1370]])(t);
    const va = 1 - p.rango(t, CRUZA - 0.1, CRUZA + 0.3); if (va > 0) { c.save(); c.globalAlpha *= va; camino(c, [[FIN[0] + 120, FIN[1]], [1010, FIN[1]]], 1, "#21c063", { g: 28, punta: 60 }); c.restore(); }
    camino(c, [[812, 1010], [1000, 1400]], p.llega(p.rango(t, VUELVE - 0.1, VUELVE + 0.6)), "#21c063", { g: 28, punta: 60 });
    // el borde se enciende al cruzarlo
    const b = p.latido(t, CRUZA + 0.2, 0.3); if (b > 0) { c.save(); c.globalAlpha = b; c.strokeStyle = "#fff6b8"; c.lineWidth = 34; c.lineCap = "round"; c.beginPath(); c.moveTo(PASILLO.x + PASILLO.w / 2 + 6, 860); c.lineTo(PASILLO.x + PASILLO.w / 2 + 6, 1060); c.stroke(); c.restore(); }
    const ang = p.recorrido([[f13.desde, Math.PI / 2], [VUELVE - 0.2, Math.PI / 2], [VUELVE + 0.4, Math.PI - 0.45]])(t);
    nadador(c, x, y, ang, t, { s: 0.82, nada: t > LIBRE + 0.2 && t < VUELVE - 0.2 ? 0 : 1 });
  });
}
