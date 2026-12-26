// «The faster you go, the bigger it gets. You're not escaping. You're delivering.» Lola corre con gorra de repartidora y mochila AIR; la llama, detrás, se hace más grande a cada zancada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, llama, LOL, sombra, texto, rayas, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "the@4", GRANDE = f.en("bigger"), ESCAPAS = f.en("escaping"), REPARTES = f.en("delivering");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [GRANDE, 1.05], [ESCAPAS, 1], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, f.desde, GRANDE + 0.2), h = 250 + 330 * p.suaviza(u) + 30 * w; c.fillStyle = "#ffd9b0"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#ffcb96"; for (let i = 0; i < 9; i++) c.fillRect(((i * 340 - t * 1500) % 3060 + 3060) % 3060 - 900, -900, 150, 3700); c.fillStyle = "#c98a5a"; c.fillRect(-900, 1880, 2900, 900); rayas(c, t, { y0: 1000, y1: 1850, dir: -1 }); const y = 1960 - 34 * Math.abs(Math.sin(t * 11)); sombra(c, 720, 1975, 170); const g = gente(c, LOL, { x: 720, suelo: y, alto: 980, pose: "corre", ritmo: 1.6, cara: "grito", mira: 0.8, giro: 0.1, t }); const M = g.pecho; llama(c, M[0] - 300 - 60 * u, M[1] + 230, h, t, { boca: "risa", cejas: 0.5, mira: 0.8, ancho: 0.8 }); const [hx, hy] = g.cabeza, R = g.radio;
    e.objeto(c, (c) => { c.save(); c.translate(hx, hy - R * 0.72); c.rotate(0.1); e.pieza(c, (q) => { q.beginPath(); q.moveTo(-R * 0.8, 0); q.quadraticCurveTo(-R * 0.7, -R * 0.72, 0, -R * 0.74); q.quadraticCurveTo(R * 0.7, -R * 0.72, R * 0.8, 0); q.closePath(); }, "#ffd23f"); e.caja(c, R * 0.1, -R * 0.12, R * 1.15, R * 0.2, R * 0.1, "#e8a52c"); c.restore(); }); texto(c, hx, hy - R * 1.02, "AIR", R * 0.4, { color: "#1f1b3d", ang: 0.1 }); if (t > REPARTES - 0.2) letrero(c, 540, 860, "free delivery", 124, { fondo: "#8fe05c", k: entra(t, REPARTES - 0.2), ang: -0.03 }); else if (t > ESCAPAS - 0.2) letrero(c, 540, 860, "escaping: 0%", 116, { fondo: "#ff5c5c", color: "#fff", k: entra(t, ESCAPAS - 0.2), ang: 0.03 });
  });
}
