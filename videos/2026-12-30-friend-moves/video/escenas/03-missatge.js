// «Read the message. But don't open it. If you open it, you own a sofa.» La notificación en el móvil; al ir a abrirla, un sofá asoma de la pantalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, fondo, entra, sofa, texto, letrero, prohibido } from "../comun.js";
const f = voz.frase(3);
export const empieza = "read@3", LLEGEIX = f.en("Read"), NO = f.en("don't"), OBRES = f.en("open"), SOFA = f.en("sofa");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NO, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#6a5ae0", "#6353d6"); const z = t > SOFA - 0.4, s = z ? 10 * Math.sin(t * 40) * (1 - p.rango(t, SOFA - 0.4, SOFA)) : 0; c.save(); c.translate(540 + s, 1590); c.rotate(0.02 * w); e.objeto(c, (c) => { e.caja(c, -290, -560, 580, 1120, 70, "#2b2a45"); e.caja(c, -260, -520, 520, 1040, 44, "#bfe0ff"); }); const k = entra(t, f.desde + 0.05); c.save(); c.translate(0, -330); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -236, -110, 472, 220, 30, "#fff"); e.bola(c, -170, -44, 38, "#17b0a4"); }); texto(c, -118, -46, "Teo", 52, { alinea: "left" }); texto(c, 0, 40, "free SATURDAY?", 52, { color: "#5a5690" }); c.restore(); c.restore(); if (!z) { const u = p.llega(p.rango(t, NO - 0.5, NO)), b = t > NO ? 14 * Math.sin(t * 16) : 0, hx = p.mezcla(1150, 700, u) + b, hy = p.mezcla(2200, 1420, u); if (u > 0) { tira(c, [hx + 460, hy + 620, hx + 170, hy + 260, hx + 40, hy + 70], 120, "#4cc22e"); e.objeto(c, (c) => e.bola(c, hx + 40, hy + 60, 84, "#ffd2b0")); tira(c, [hx + 20, hy + 40, hx - 30, hy - 60], 46, "#ffd2b0"); } if (t > NO - 0.05) prohibido(c, 540, 1560, 270, entra(t, NO - 0.05)); } else { const v = entra(t, SOFA - 0.35); sofa(c, 540, 1960, 1.55 * v, 0.05 * Math.sin(t * 5)); } const i = z ? 2 : t > NO - 0.1 ? 1 : 0; letrero(c, 540, 850, ["READ it", "DON'T open it", "you own a SOFA"][i], [160, 122, 112][i], { fondo: ["#fff", "#ff3b4e", "#ffd23f"][i], color: i === 1 ? "#fff" : undefined, k: entra(t, [LLEGEIX, NO - 0.05, SOFA - 0.25][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
