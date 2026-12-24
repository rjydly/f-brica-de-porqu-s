// «Then one day, silence. And their phone feels too quiet.» La habitación se queda azul; Bruno sacude el móvil, le mira la parte de atrás, le da golpecitos; pasa rodando una bola del desierto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, gente, movil, polvo, sala, sombra } from "../comun.js";
const f = voz.frase(12);
export const empieza = "then@12", SILENCIO = f.en("silence"), MOVIL = f.en("phone"), CALLADO = f.en("quiet");
export function pinta(c, t) {
  const s = t > MOVIL - 0.2 && t < CALLADO ? Math.sin(t * 36) : 0, w = Math.sin(t * 5), bx = p.mezcla(1200, -200, p.rango(t, SILENCIO - 0.1, f.hasta + 0.3)), by = 1830 - 130 * Math.abs(Math.sin(t * 4.2)), z = p.suaviza(p.rango(t, CALLADO - 0.2, CALLADO + 0.3));
  p.pantalla(c, { x: 540, y: p.mezcla(1120, 1080, z), zoom: p.recorrido([[f.desde, 1], [SILENCIO, 1.06], [MOVIL, 1.14], [f.hasta + 0.5, 1.32]])(t) }, () => {
    sala(c, t, { pared: "#56669f", raya: "#5d6eaa", suelo: "#44507f" }); sombra(c, 540, 1896, 190); const r = gente(c, BRUNO, { x: 540, suelo: 1890, alto: 960, pose: "quieto", cara: z > 0.5 ? "triste" : t > SILENCIO ? "duda" : "contento", mira: 0.6, miraY: 0.4, giro: 0.05 * w + 0.05 * s, t, manoD: [735 + 14 * s, 1450 + 60 * s], manoI: t > CALLADO - 0.1 ? [590, 1450 + 14 * Math.abs(Math.sin(t * 13))] : undefined }), [X, Y] = r.manoD; movil(c, X + 10, Y - 90, 0.62, t, { ang: 0.1 + 0.3 * s, cara: "raya", miraY: s ? 1 : 0, luz: "#9fb0e0" }); if (s) { c.strokeStyle = "#fff"; c.lineWidth = 12; c.lineCap = "round"; for (const q of [-1, 1]) { c.beginPath(); c.arc(X + 10, Y - 90, 190, q > 0 ? -0.5 : Math.PI - 0.5, q > 0 ? 0.5 : Math.PI + 0.5); c.stroke(); } }
    sombra(c, bx, 1950, 90); c.save(); c.translate(bx, by + 40); c.rotate(-t * 7); c.strokeStyle = "#8a6230"; c.lineWidth = 12; for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(0, 0, 84, 30 + i * 8, i * 0.9, 0, 7); c.stroke(); } c.strokeStyle = "#1f1b3d"; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.stroke(); c.restore();
  });
}
