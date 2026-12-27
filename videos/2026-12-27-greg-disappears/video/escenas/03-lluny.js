// «Hold the phone far away. And look at the star. Only the star.» Iris estira el brazo con el móvil; luego la estrella, muy diva, pide atención.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, movil, GREG, PLA, pla, estel, sombra, letrero, flecha, IRIS } from "../comun.js";
const f = voz.frase(3);
export const empieza = "hold@3", LLUNY = f.en("away"), ESTEL = f.en("star"), NOMES = f.en("only");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [LLUNY, 1.04], [ESTEL - 0.3, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { fondo(c, "#c9f0d2", "#bdeac8", 1960, "#7cc79a"); const u = p.suaviza(p.rango(t, f.desde, LLUNY + 0.15)); sombra(c, 330, 2012, 190); gente(c, IRIS, { x: 330, suelo: 2006, alto: 1020, pose: "quieto", cara: "listo", mira: 1, t, giro: -0.03 * u, manoD: [p.mezcla(500, 690, u), 1500 + 8 * w] }); movil(c, p.mezcla(520, 740, u), 1420 + 8 * w, 0.62, t, { ang: 0.06, dentro: (c) => { c.fillStyle = PLA; c.fillRect(-140, -250, 280, 500); estel(c, -60, -60, 0.4, t); gente(c, GREG, { x: 70, suelo: 10, alto: 130, pose: "saluda", cara: "contento", t }); } }); flecha(c, 480, 1830, 420 * u, 0, "#ff5c5c", { ancho: 60 }); letrero(c, 540, 850, "FAR AWAY", 140, { fondo: "#ffd23f", k: entra(t, LLUNY - 0.25), ang: -0.03 }); return; } pla(c); const k = p.rebota(p.rango(t, ESTEL - 0.35, ESTEL)), o = t > NOMES; for (let i = 0; i < 10; i++) { const a = i * 0.628 + t * 0.5; c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 16; c.lineCap = "round"; c.beginPath(); c.moveTo(540 + Math.cos(a) * 400, 1400 + Math.sin(a) * 400); c.lineTo(540 + Math.cos(a) * (480 + 24 * w), 1400 + Math.sin(a) * (480 + 24 * w)); c.stroke(); } estel(c, 540, 1400, 4.3 * k * (o ? 1.08 : 1), t, { cara: o ? "risa" : "feliz", cejas: o ? 0.5 : 0 }); letrero(c, 540, 860, o ? "ONLY me." : "look at me", 124, { fondo: o ? "#ffd23f" : "#fff", k: entra(t, o ? NOMES - 0.02 : ESTEL - 0.1), ang: -0.03 });
  });
}
