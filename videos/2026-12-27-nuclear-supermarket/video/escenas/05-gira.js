// «So you turn around. You go back in. Away from the windows.» Lola frena, da media vuelta con el carro y se aleja de los cristales, que hacen crac.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, entra, suelo, carro, LOL, botiga, sombra, polvo, rayas, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", GIRA = f.en("around"), DINS = f.en("back"), VIDRE = f.en("windows");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [GIRA, 1.05], [DINS, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("away") - 0.05, dir = t > GIRA - 0.1 ? 1 : -1; if (!n) { botiga(c, t * 700 * dir); const x = 470 + 10 * w; rayas(c, t, { y0: 1000, y1: 1800, dir: -dir, n: 8 }); sombra(c, x, 2010, 170); gente(c, LOL, { x, suelo: 2000, alto: 960, pose: "corre", cara: dir > 0 ? "listo" : "susto", mira: dir, t }); carro(c, x + dir * 300, 2010, 1.15, { t, dir }); polvo(c, x - dir * 40, 2000, 150, p.rango(t, GIRA - 0.1, GIRA + 0.4), { dir: -dir }); letrero(c, 540, 850, dir > 0 ? "back inside" : "turn around", 128, { fondo: dir > 0 ? "#8fe05c" : "#fff", k: entra(t, dir > 0 ? DINS - 0.15 : f.desde + 0.05), ang: -0.03 }); return; } c.fillStyle = "#ffe3b0"; c.fillRect(-900, -900, 2900, 3800); suelo(c, 1800); const z = 5 * Math.sin(t * 34); e.objeto(c, (c) => { e.caja(c, 40 + z, 960, 620, 900, 20, "#8a92ab"); e.caja(c, 76 + z, 996, 264, 828, 10, "#c9efff"); e.caja(c, 360 + z, 996, 264, 828, 10, "#c9efff"); }); c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 16; c.lineCap = "round"; for (const q of [130, 410]) { c.beginPath(); c.moveTo(q + 90, 1040); c.lineTo(q, 1200); c.stroke(); } ojos(c, 350 + z, 1330, 1.8, t, { boca: "mal", cejas: -0.8, mira: 1 }); const x = p.mezcla(720, 900, p.rango(t, f.en("away"), FIN)); sombra(c, x, 2016, 150); gente(c, LOL, { x, suelo: 2006, alto: 920, pose: "camina", cara: "preocupado", mira: 1, t, ritmo: 1.6 }); letrero(c, 540, 880, "away from glass", 100, { fondo: "#ffd23f", k: entra(t, VIDRE - 0.25), ang: 0.03 });
  });
}
