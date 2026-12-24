// «The war ended. The wall is a ruin. The date is still here.» La muralla, comida por la hierba, con una lagartija y una turista; y clavado en ella, un calendario de cocina de hoy: JAN 1.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, calendario, colinas, estallido, muralla, sombra, texto, cara } from "../comun.js";
const f = voz.frase(13);
export const empieza = "the@13", RUINA = f.en("ruin"), FECHA = f.en("date"), AQUI = f.en("here");
export function pinta(c, t) {
  const w = Math.sin(t * 9), u = p.rango(t, f.desde, RUINA), k = p.rebota(p.rango(t, FECHA - 0.08, FECHA + 0.2)), hy = 1 + 0.06 * Math.sin(t * 4), sw = t > FECHA ? 0.05 * Math.sin((t - FECHA) * 9) * Math.exp(-(t - FECHA)) : 0;
  p.pantalla(c, { x: 540, y: 1060, zoom: p.recorrido([[f.desde, 1.14], [RUINA, 1], [FECHA, 1.04], [f.hasta + 0.5, 1.2]])(t) }, () => {
    colinas(c, t, { pueblo: 0 }); muralla(c, 20, 1800, Math.round(p.mezcla(36, 15, p.suaviza(u))), { cols: 6 }); if (u < 1) for (let i = 0; i < 8; i++) { const q = (t * 1.5 + i / 8) % 1; e.caja(c, 60 + i * 125, 1250 + 560 * q * q, 90, 60, 14, "#c9b08a"); }
    for (let i = 0; i < 16; i++) { const X = 10 + i * 70, h = (60 + ((i * 37) % 80)) * p.rango(t, f.desde + 0.2, RUINA + 0.2) * hy; c.strokeStyle = i % 2 ? "#2fae66" : "#63c132"; c.lineWidth = 16; c.lineCap = "round"; for (const q of [-1, 0, 1]) { c.beginPath(); c.moveTo(X, 1806); c.quadraticCurveTo(X + q * 14, 1806 - h * 0.6, X + q * 34 + 6 * w, 1806 - h); c.stroke(); } }
    const lx = p.mezcla(-120, 900, ((t - f.desde) * 0.22) % 1); e.objeto(c, (c) => { c.save(); c.translate(lx, 1480 + 5 * Math.sin(t * 20)); c.strokeStyle = "#1f1b3d"; c.lineWidth = 28; c.lineCap = "round"; c.beginPath(); c.moveTo(-60, 0); c.quadraticCurveTo(-120, 20 * w, -170, 0); c.stroke(); c.strokeStyle = "#a6d934"; c.lineWidth = 14; c.stroke(); e.pieza(c, (g) => p.ovalo(g, 0, 0, 78, 26), "#a6d934"); e.bola(c, 78, -6, 26, "#a6d934"); c.fillStyle = "#1f1b3d"; p.circulo(c, 88, -12, 6); c.fill(); c.restore(); });
    if (t > FECHA - 0.08) { c.save(); c.translate(500, 860); c.rotate(sw); c.scale(k, k); calendario(c, 0, 600, 1, t, "JAN", "1", { boca: t > AQUI ? "risa" : "feliz" }); e.objeto(c, (c) => e.bola(c, 0, -30, 26, "#565c86")); c.restore(); estallido(c, 500, 1150, 520, p.rango(t, FECHA - 0.08, FECHA + 0.1), "#ffffff"); } const nx = p.recorrido([[f.desde, 1300], [RUINA, 900], [f.hasta + 0.5, 890]])(t); sombra(c, nx, 1906, 160); e.objeto(c, (c) => { const and = t < RUINA, r = p.persona(c, e, { x: nx, suelo: 1900, alto: 760, quien: NORA, pose: and ? "camina" : "quieto", cara: t > FECHA ? "susto" : "contento", mira: -1, miraY: t > FECHA ? -0.6 : 0, giro: 0.03 * w, t, manoI: and ? undefined : [nx - 90, 1520], manoD: and ? undefined : [nx + 40, 1530] }); if (!and) { const [X, Y] = r.manoI; e.caja(c, X - 20, Y - 60, 130, 90, 14, "#2b2a45"); e.bola(c, X + 40, Y - 16, 30, "#4cc9f0", { grosor: 6 }); } });
  });
}
