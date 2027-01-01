// «One minute. Your arms burn. Two minutes. Your brother takes over.» El cronómetro: uno, dos minutos; el hermano la releva.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, FILLA, GERMA, cuina, pareTerra, empeny, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "one@12", UN = f.en("One"), CREMEN = f.en("burn"), DOS = f.en("Two"), GERMA2 = f.en("brother");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [GERMA2, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > GERMA2 - 0.3, k = Math.pow(Math.abs(Math.sin(t * 5.6)), 1.4); cuina(c, t); const v = p.llega(p.rango(t, GERMA2 - 0.3, GERMA2 + 0.1)); sombra(c, 470, 2050, 440); if (!n) empeny(c, FILLA, 470, 1990, 860, t, k, { cara: "dolor", sudor: true }); else { sombra(c, 900, 1990, 130); gente(c, FILLA, { x: p.mezcla(560, 880, v), suelo: 1985, alto: 760, pose: "agachado", cara: "ahogo", sudor: true, mira: -0.6, t }); empeny(c, GERMA, 470, 1990 + 300 * (1 - v), 860, t, k, { cara: "enfado" }); } pareTerra(c, 510, 2050, 0.95, t, { aprieta: k }); e.objeto(c, (c) => e.caja(c, 412, 1852 + 52 * k, 124, 66, 30, "#eeb083")); const m = t > DOS - 0.1; c.save(); c.translate(135, 1260); const s = 0.8 + 0.1 * p.latido(t, m ? DOS : UN, 0.3); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -24, -200, 48, 50, 10, "#8d95b3"); e.bola(c, 0, 0, 158, "#fff"); }); c.fillStyle = "#ffd23f"; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 130, -1.571, -1.571 + 6.283 * ((t * 0.9) % 1)); c.closePath(); c.fill(); texto(c, 0, 4, m ? "2:00" : "1:00", 110); c.restore(); const i = n ? 3 : m ? 2 : t > CREMEN - 0.2 ? 1 : 0; letrero(c, 540, 850, ["1 MINUTE", "arms on FIRE", "2 MINUTES", "SWITCH!"][i], [160, 134, 146, 190][i], { fondo: ["#fff", "#ff8f3f", "#fff", "#8fe05c"][i], k: entra(t, [UN + 0.02, CREMEN - 0.15, DOS, GERMA2 - 0.25][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
