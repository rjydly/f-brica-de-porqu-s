// «The train driver has seen you. The brakes are already on. It's not enough.» En la cabina, el maquinista tira del freno; saltan chispas de las ruedas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, MAQ, camp, trenL, cotxe, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "the@6", VIST = f.en("seen"), FRENS = f.en("brakes"), PROU = f.en("enough");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FRENS - 0.1, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("the", 2) - 0.05; if (!n) { c.fillStyle = "#33406e"; c.fillRect(-900, -900, 2900, 3800); e.objeto(c, (c) => { e.caja(c, 60, 930, 960, 560, 40, "#bfe0ff"); }); c.save(); c.beginPath(); c.roundRect(70, 940, 940, 540, 34); c.clip(); c.fillStyle = "#8fb85c"; c.fillRect(0, 1260, 1080, 300); c.fillStyle = "#b09a86"; p.poligono(c, [[690, 1260], [730, 1260], [940, 1500], [560, 1500]]); c.fill(); cotxe(c, 760, 1390 + 20 * p.rango(t, f.desde, FIN), 0.24 + 0.08 * p.rango(t, f.desde, FIN)); c.restore(); gente(c, MAQ, { x: 340, suelo: 2380, alto: 1080, pose: "quieto", cara: "grito", mira: 0.2, miraY: -0.3, t, manoD: [560, 1880] }); c.save(); c.translate(630, 2000); c.rotate(-0.4); e.objeto(c, (c) => { e.caja(c, -20, -230, 40, 260, 12, "#8d95b3"); e.bola(c, 0, -240, 48, "#ff3b4e"); }); c.restore(); letrero(c, 540, 850, "he sees you", 130, { fondo: "#fff", k: entra(t, VIST - 0.2), ang: -0.03 }); return; } camp(c, t); c.fillStyle = "#7a5a48"; c.fillRect(-900, 1960, 2900, 60); c.fillStyle = "#565c86"; c.fillRect(-900, 1940, 2900, 26); const x = 330 - 60 * p.rango(t, FRENS, FIN); trenL(c, x + 6 * Math.sin(t * 50), 1950, 1.15, t * 0.5, 2); const q = p.azar("esp" + Math.floor(t * 14)); for (let i = 0; i < 26; i++) { const X = x + 138 + (i % 4) * 224, L = q.entre(40, 230), a = q.entre(-0.7, -0.05); c.strokeStyle = i % 2 ? "#ffd23f" : "#ff8a1f"; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(X + L * 0.5 * Math.cos(a), 1940 + L * 0.5 * Math.sin(a)); c.lineTo(X + L * Math.cos(a), 1940 + L * Math.sin(a)); c.stroke(); } const m = t > PROU - 0.35; letrero(c, 540, 850, m ? "NOT ENOUGH" : "brakes ON", 134, { fondo: m ? "#ff3b4e" : "#ffd23f", color: m ? "#fff" : undefined, k: entra(t, m ? PROU - 0.25 : FRENS - 0.1), ang: 0.03 });
  });
}
