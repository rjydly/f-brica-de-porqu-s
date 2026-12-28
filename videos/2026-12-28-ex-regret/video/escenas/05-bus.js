// «Step three. Laugh in every picture. Nobody is that happy at a bus stop. You are.» Lola se ríe sola en la parada, bajo la lluvia, junto a una señora que se aparta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, sombra, letrero, BRUNO, LOLA } from "../comun.js";
const f = voz.frase(5);
export const empieza = "step@5", RIU = f.en("laugh"), BUS = f.en("bus"), TU = f.en("you");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [BUS, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#8fa3c4"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#7d90b0"; for (const [x, W, y] of [[-100, 260, 1100], [200, 200, 1250], [430, 240, 1050], [700, 180, 1200], [900, 300, 1080]]) c.fillRect(x, y, W, 1000); c.fillStyle = "#5b6580"; c.fillRect(-900, 1900, 2900, 1300); e.objeto(c, (c) => { e.caja(c, 60, 1060, 960, 60, 16, "#ff8f3f"); e.caja(c, 90, 1110, 36, 830, 8, "#565c86"); e.caja(c, 954, 1110, 36, 830, 8, "#565c86"); }); c.strokeStyle = "rgba(225,238,255,0.75)"; c.lineWidth = 7; c.lineCap = "round"; for (let i = 0; i < 40; i++) { const q = (t * 1.6 + i * 0.173) % 1, x = (i * 97) % 1200 - 40 - 80 * q, y = 560 + 1500 * q; if (x > 80 && x < 1000 && y > 1040) continue; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 8, y + 56); c.stroke(); } const h = Math.abs(Math.sin(t * 9)); sombra(c, 380, 2010, 190); gente(c, LOLA, { x: 380, suelo: 2004, alto: 880, pose: "quieto", cara: "contento", giro: 0.05 * Math.sin(t * 9), mira: 0.2, t, manoD: [560, 1500 - 14 * h] }); movil(c, 580, 1420 - 14 * h, 0.36, t, { ang: 0.1 }); const u = p.rango(t, BUS, FIN); sombra(c, 800 + 90 * u, 2016, 160); gente(c, BRUNO, { x: 800 + 90 * u, suelo: 2010, alto: 820, pose: "quieto", cara: "duda", mira: -0.9, t }); letrero(c, 540, 850, t > TU - 0.2 ? "SO happy" : t > BUS - 0.6 ? "at a bus stop" : "step 3: HA HA", t > TU - 0.2 ? 150 : 118, { fondo: t > TU - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > TU - 0.2 ? f.hasta - 0.3 : t > BUS - 0.6 ? BUS - 0.3 : RIU - 0.15), ang: -0.03 });
  });
}
