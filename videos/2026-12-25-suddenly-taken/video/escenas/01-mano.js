// «Why does nobody want you when you’re single, and everybody when you’re taken?» Teo, solo, con telarañas y grillos; entra Nora, le coge la mano y el móvil estalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, corazones, estallido, fondo, gente, movil, sombra, telarana, texto } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SOLO = f.en("single"), TODOS = f.en("everybody"), PILLADO = f.en("taken");
export function pinta(c, t) {
  const s = p.suaviza(p.rango(t, SOLO - 0.1, TODOS)), n = t > TODOS - 0.05, w = Math.sin(t * 6), m = p.rebota(p.rango(t, TODOS, TODOS + 0.2)), x = p.mezcla(540, 330, s);
  p.pantalla(c, { x: 540 + (n ? 5 * Math.sin(t * 44) : 0), y: 1150, zoom: p.recorrido([[0, 1.18], [SOLO, 1.06], [TODOS, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, n ? "#ffb3cf" : "#a9b7d6", n ? "#ffa3c4" : "#a0aed0", 1900, n ? "#e86a9a" : "#7d88b0"); if (n) corazones(c, 540, 1400, t, { n: 10, ancho: 900, alto: 800, tam: 40 }); sombra(c, x, 1986, 180); const r = gente(c, TEO, { x, suelo: 1980, alto: 960, pose: "quieto", cara: n ? "grito" : t > 0.35 ? "triste" : "normal", mira: s > 0.2 ? 0.8 : 0.5 * Math.sin(t * 3), giro: n ? 0.04 * Math.sin(t * 26) : 0.03 * w, t, ...(s > 0.75 ? { manoD: [x + 180, 1700] } : {}) }); if (!n) { telarana(c, r.cabeza[0] - r.radio * 0.9, r.cabeza[1] - r.radio * 0.3, 210, Math.PI * 0.95, t); telarana(c, r.cabeza[0] + r.radio * 0.6, r.cabeza[1] - r.radio * 0.8, 190, -Math.PI * 0.45, t); telarana(c, x - 150, 1700, 170, Math.PI * 0.8, t); const y = 1000 + 60 * Math.sin(t * 5); c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.moveTo(x + 400, 560); c.lineTo(x + 400, y); c.stroke(); e.objeto(c, (c) => e.bola(c, x + 400, y + 26, 30, "#4a3a6b")); } if (s > 0) { const nx = p.mezcla(1350, 730, s); sombra(c, nx, 1986, 170); gente(c, NORA, { x: nx, suelo: 1980, alto: 920, pose: s < 0.95 ? "camina" : "quieto", cara: "feliz", mira: -0.8, giro: 0.03 * w, t, ...(s > 0.75 ? { manoI: [560, 1700] } : {}) }); } if (n) { movil(c, 540, 880, 0.62 * m, t, { cara: "grito", col: "#ff5c8a", ang: 0.12 * Math.sin(t * 40), n: Math.min(99, 1 + Math.floor((t - TODOS) * 60)) }); estallido(c, 540, 900, 420, p.rango(t, TODOS, TODOS + 0.25), "#fff"); }
  });
}
