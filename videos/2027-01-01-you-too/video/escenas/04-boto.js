// «So your brain stopped listening. It hears a nice voice, and it just presses the button.» Dentro de la cabeza: un botón enorme, YOU TOO.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, texto, estallido, letrero, TEO } from "../comun.js";
const f = voz.frase(4);
export const empieza = "so@4", PARA = f.en("stopped"), VEU = f.en("voice"), BOTO = f.en('button');
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [BOTO, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const d = t > f.en("presses") - 0.1 ? p.latido(t, f.en("presses"), 0.35) : 0; fondo(c, "#ff9ec2", "#ff94bb"); for (let i = 0; i < 5; i++) { c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 46; c.lineCap = "round"; c.beginPath(); for (let k = 0; k < 9; k++) c.lineTo(-60 + k * 150, 1120 + i * 110 + 46 * Math.sin(k * 1.5 + i * 2 + t * 0.8)); c.stroke(); } const s = t > PARA - 0.1; c.save(); c.translate(540, 1850); c.scale(1.15, 1.15); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 0, 90, 380, 120), "#5a5f7a"); e.pieza(c, (g) => { g.beginPath(); g.ellipse(0, 20 + 60 * d, 300, 96, 0, 0, 3.1416); g.lineTo(-300, -90 + 110 * d); g.ellipse(0, -90 + 110 * d, 300, 96, 0, 3.1416, 0); g.closePath(); }, "#c9252f"); e.pieza(c, (g) => p.ovalo(g, 0, -90 + 110 * d, 300, 96), "#ff4a55"); }); c.save(); c.translate(0, -84 + 110 * d); c.scale(1, 0.62); texto(c, 0, 0, "YOU TOO", 116, { color: "#fff" }); c.restore(); c.restore(); const y = t > f.en("presses") - 0.2 ? 1640 - 60 + 90 * d : 1480 + 20 * Math.sin(t * 4); gente(c, { ...TEO, ropa: "#ffe07a" }, { x: 540, suelo: y + 40, alto: 470, pose: s && t < VEU ? "jarras" : t > VEU ? "arriba" : "quieto", cara: s && t < VEU - 0.2 ? "dormido" : "feliz", giro: s && t < VEU - 0.2 ? 0.1 * Math.sin(t * 2) : 0, t }); if (t > VEU - 0.3 && t < BOTO) for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; c.strokeStyle = "rgba(255,255,255," + (1 - q) + ")"; c.lineWidth = 16; c.beginPath(); c.arc(1080, 1300, 120 + 300 * q, 2.3, 4); c.stroke(); } if (d > 0) estallido(c, 540, 1700, 420, p.rango(t, f.en("presses"), f.en("presses") + 0.4)); letrero(c, 540, 850, t > BOTO - 0.3 ? "the BUTTON" : t > VEU - 0.3 ? "a NICE voice!" : "NOT listening", t > BOTO - 0.3 ? 156 : 128, { fondo: t > BOTO - 0.3 ? "#ff3b4e" : t > VEU - 0.3 ? "#ffd23f" : "#fff", color: t > BOTO - 0.3 ? "#fff" : undefined, k: entra(t, t > BOTO - 0.3 ? BOTO - 0.25 : t > VEU - 0.3 ? VEU - 0.25 : PARA - 0.1), ang: -0.03 });
  });
}
