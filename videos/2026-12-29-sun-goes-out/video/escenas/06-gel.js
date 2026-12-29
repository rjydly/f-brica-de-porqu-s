// «Week one. The average temperature on Earth drops below freezing. Even your beach.» El termómetro cae; la playa se cubre de nieve y Lola tiembla bajo la sombrilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, LOLA2, mar, para, neva, gorra, sombra, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "week@6", TEMP = f.en("temperature"), GEL = f.en("freezing"), PLATJA = f.en("beach");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, TEMP, GEL + 0.2)); mar(c, t, 1, u); para(c, 330, 2080, 1.02, t); sombra(c, 420, 2110, 200); const r2 = gente(c, LOLA2, { x: 420, suelo: 2100, alto: 800, pose: u > 0.4 ? "tiembla" : "quieto", cara: u > 0.4 ? "ahogo" : "duda", mira: 0.7, t, tinte: ["#6fa8ff", 0.15 + 0.3 * u] }); if (u > 0.55) gorra(c, r2, "#ff8a1f"); neva(c, t, Math.round(12 + 40 * u)); c.save(); c.translate(870, 1560); e.objeto(c, (c) => { e.caja(c, -62, -420, 124, 700, 62, "#fff"); e.bola(c, 0, 300, 104, u > 0.6 ? "#4c8dff" : "#ff5c5c"); }); const h = p.mezcla(480, 90, u); c.fillStyle = u > 0.6 ? "#4c8dff" : "#ff5c5c"; c.beginPath(); c.roundRect(-28, 240 - h, 56, h + 20, 28); c.fill(); p.circulo(c, 0, 300, 84); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(28, -330 + i * 90); c.lineTo(58, -330 + i * 90); c.stroke(); } c.restore(); letrero(c, 540, 850, t > PLATJA - 0.4 ? "even your BEACH" : t > GEL - 0.3 ? "BELOW FREEZING" : "WEEK 1", t > PLATJA - 0.4 ? 98 : t > GEL - 0.3 ? 94 : 146, { fondo: t > PLATJA - 0.4 ? "#ffd23f" : t > GEL - 0.3 ? "#8fc3ff" : "#fff", k: entra(t, t > PLATJA - 0.4 ? PLATJA - 0.25 : t > GEL - 0.3 ? GEL - 0.2 : f.desde + 0.1), ang: -0.03 });
  });
}
