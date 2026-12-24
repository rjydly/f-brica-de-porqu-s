// «He stood on a platform, high above a crowd, and had the rope cut.» La cámara baja hasta el público, sube con vértigo, y un hacha con cara corta la cuerda, hebra a hebra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { OTIS, cara, chistera, feria, plataforma, publico, estallido, tiembla } from "../comun.js";
const f = voz.frase(6);
export const empieza = "he@6", ALTO = f.en("high"), GENTE = f.en("crowd"), CUERDA = f.en("rope"), CORTA = f.en("cut");
export function pinta(c, t) {
  const y = 760, r = p.suaviza(p.rango(t, ALTO - 0.1, GENTE)), s = p.suaviza(p.rango(t, GENTE + 0.35, CUERDA)), w = Math.sin(t * 9), pre = p.suaviza(p.rango(t, CUERDA - 0.15, CORTA - 0.06)), gol = p.rango(t, CORTA - 0.06, CORTA + 0.02), ya = t > CORTA + 0.02, [a, b] = tiembla(t, CORTA + 0.02, 0.4, 30);
  p.pantalla(c, { x: 540 + a, y: p.mezcla(p.mezcla(700, 1500, r), 330, s) + b, zoom: p.recorrido([[f.desde, 1.12], [ALTO, 1.06], [GENTE, 0.9], [CUERDA, 1.02], [CORTA + 0.4, 1.14]])(t) }, () => {
    feria(c, t); const corte = 90; for (const [col, W] of [["#1f1b3d", 46], ["#e0b878", 28]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = "butt"; c.beginPath(); c.moveTo(540, -1300); c.lineTo(540, ya ? corte - 40 - 160 * p.llega(p.rango(t, CORTA, CORTA + 0.3)) : corte); if (!ya) c.lineTo(540, y - 600); else { c.moveTo(540, y - 600); c.lineTo(540, corte + 26); } c.stroke(); } c.strokeStyle = "#a86c36"; c.lineWidth = 7; for (let i = 0; i < 30; i++) { const Y = -600 + i * 46; if (Y > corte - 60 && ya && Y < corte + 40) continue; if (Y > y - 620) break; c.beginPath(); c.moveTo(528, Y); c.lineTo(552, Y + 20); c.stroke(); }
    plataforma(c, y); e.objeto(c, (c) => { const q = p.persona(c, e, { x: 540, suelo: y + 4, alto: 460, quien: OTIS, pose: t > ALTO ? "jarras" : "saluda", cara: s > 0.3 ? "listo" : "contento", miraY: s > 0.3 ? -1 : 0, giro: 0.04 * w, t }); chistera(c, q); }); publico(c, t, { tapa: 0 });
    // el hacha, con cara de muchas ganas
    if (s > 0) { const an = p.mezcla(0.5, 1.15, pre) - 0.9 * gol + (gol === 0 ? 0.06 * w : 0); c.save(); c.translate(p.mezcla(1500, 985, p.rebota(p.rango(t, GENTE + 0.4, CUERDA))), corte + 120); c.rotate(an); e.objeto(c, (c) => { e.caja(c, -430, -28, 560, 56, 20, "#a86c36"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-440, -70); g.lineTo(-300, -70); g.quadraticCurveTo(-290, 60, -230, 170); g.quadraticCurveTo(-370, 230, -510, 170); g.quadraticCurveTo(-450, 60, -440, -70); g.closePath(); }, "#c3cbdc"); cara(c, -370, 36, 0.78, t, { boca: "risa", mira: -1, cejas: 1 }); }); c.restore(); }
    if (ya) for (let i = 0; i < 9; i++) { const u = p.rango(t, CORTA, CORTA + 0.6), q = i * 0.7; c.save(); c.globalAlpha = 1 - u; c.strokeStyle = "#e0b878"; c.lineWidth = 9; c.translate(540 + Math.cos(q) * 260 * u, corte + Math.sin(q) * 200 * u + 260 * u * u); c.rotate(q + u * 6); c.beginPath(); c.moveTo(-22, 0); c.lineTo(22, 0); c.stroke(); c.restore(); } estallido(c, 540, corte, 260, p.rango(t, CORTA, CORTA + 0.2), "#ffffff");
  });
}
