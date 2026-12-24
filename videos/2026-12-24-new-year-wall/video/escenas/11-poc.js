// «It was working. Until a stone fell on one elephant’s head.» El elefante empuja la muralla y se agrieta; arriba, una piedra con cara se asoma, resbala a cámara lenta... poc.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cara, colinas, elefante, estallido, piedra, muralla, texto, tiembla } from "../comun.js";
const f = voz.frase(11);
export const empieza = "it@11", BIEN = f.en("working"), CAE = f.en("fell"), POC = f.en("head");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, f.en("until") - 0.2, f.en("until") + 0.35)), u = p.rango(t, CAE - 0.35, POC), w = Math.sin(t * 9), ya = t > POC, emp = ya ? 0 : 14 * Math.abs(Math.sin(t * 8)), [a, b] = tiembla(t, POC, 0.35, 26), sx = p.mezcla(700, 484, u), sy = p.mezcla(880, 1130, u * u) + (ya ? -140 * Math.sin(Math.PI * p.rango(t, POC, POC + 0.35)) : 0);
  p.pantalla(c, { x: 540 + a, y: p.recorrido([[f.desde, 1080], [f.en("until") - 0.2, 1080], [f.en("until") + 0.35, 990], [f.hasta + 0.5, 1040]])(t) + b, zoom: p.recorrido([[f.desde, 0.98], [BIEN, 1.02], [CAE, 1.12], [POC, 1.18], [f.hasta + 0.6, 1.1]])(t) }, () => {
    colinas(c, t, { pueblo: 0 }); const m = 5 * Math.sin(t * 34) * (ya ? 0 : 1); c.save(); c.translate(m, 0); muralla(c, 720, 1840, 36, { cols: 4 }); if (t > BIEN - 0.1) { c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.lineJoin = "round"; const g = p.rango(t, BIEN - 0.1, BIEN + 0.4); c.beginPath(); c.moveTo(730, 1420); const P = [[790, 1350], [770, 1270], [850, 1190], [830, 1100], [900, 1020]]; for (let i = 0; i < Math.ceil(P.length * g); i++) c.lineTo(...P[i]); c.stroke(); } c.restore();
    elefante(c, 260 + emp, 1840, 0.9, t, { quieto: 0.7, ritmo: 0.7, boca: ya ? "o" : v > 0.5 ? "feliz" : "risa", cejas: ya ? 0 : 0.8, mira: 1, miraY: ya ? -1 : 0, chichon: ya ? p.rebota(p.rango(t, POC + 0.1, POC + 0.35)) : 0, trompa: 0.15 });
    c.save(); c.translate(ya ? sx - 200 * p.rango(t, POC, POC + 0.5) : sx, ya ? sy + 900 * p.rango(t, POC + 0.18, POC + 0.7) ** 2 : sy); c.rotate(-u * 1.1 - (ya ? 3 * p.rango(t, POC, POC + 0.7) : 0) + (u === 0 ? 0.1 * w : 0)); e.objeto(c, (c) => { piedra(c, 0, 0, 1.15); cara(c, 0, -8, 0.78, t, { boca: u > 0 ? "o" : "risa", miraY: 1, mira: -0.5 }); }); c.restore();
    estallido(c, 484, 1160, 330, p.rango(t, POC, POC + 0.18), "#ffffff"); if (ya) texto(c, 260, 860, "POK", 190, { color: "#ffd23c", contorno: "#1f1b3d", k: p.rebota(p.rango(t, POC, POC + 0.14)), ang: -0.12 });
  });
}
