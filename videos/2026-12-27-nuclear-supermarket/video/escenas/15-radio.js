// «That's the thing everyone forgets. Aisle nine. A radio. With batteries.» La radio aparece como una estrella bajo el cartel del pasillo 9, con dos pilas de baile.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, tira, entra, LOL, botiga, radio, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "that's@15", NOU = f.en("nine"), RADIO = f.en("radio"), PILES = f.en("batteries");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [RADIO, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    botiga(c); c.save(); c.translate(540, 1560); c.rotate(-t * 0.2); c.fillStyle = "rgba(255,246,190,0.5)"; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1500, i * 0.628, i * 0.628 + 0.3); c.closePath(); c.fill(); } c.restore(); const n = t > RADIO - 0.25, m = t > PILES - 0.2; if (!n) { const z = 0.05 * Math.sin(t * 5); c.save(); c.translate(540, 1000); c.rotate(z); tira(c, [-200, -500, -200, 0], 12, "#c9cfe0"); tira(c, [200, -500, 200, 0], 12, "#c9cfe0"); e.objeto(c, (c) => e.caja(c, -330, 0, 660, 420, 40, "#4f8cff")); texto(c, 0, 110, "AISLE", 120, { color: "#fff" }); texto(c, 0, 280, "9", 230 * (0.9 + 0.1 * entra(t, NOU - 0.1)), { color: "#ffd23f" }); c.restore(); sombra(c, 540, 2016, 170); gente(c, LOL, { x: 540, suelo: 2010, alto: 560, pose: "corre", cara: "contento", mira: 1, t }); return; } const u = p.rebota(p.rango(t, RADIO - 0.25, RADIO + 0.05)); radio(c, 540, p.mezcla(500, 1470, u) + 14 * w, 1.35, t, { ones: 1, boca: "risa" }); if (m) for (const q of [-1, 1]) { const k = entra(t, PILES - 0.2 + (q > 0 ? 0.1 : 0)), b = 50 * Math.abs(Math.sin(t * 8 + q)); c.save(); c.translate(540 + q * 300, 1990 - b); c.scale(k, k); c.rotate(0.12 * Math.sin(t * 8 + q)); e.objeto(c, (c) => { e.caja(c, -28, -300, 56, 50, 10, "#c9cfe0"); e.caja(c, -80, -260, 160, 260, 24, "#63c132"); e.caja(c, -80, -260, 160, 76, 24, "#33324f"); }); ojos(c, 0, -110, 0.85, t, { boca: "risa" }); c.restore(); } letrero(c, 540, 850, m ? "with BATTERIES" : "a RADIO", m ? 116 : 146, { fondo: m ? "#8fe05c" : "#ffd23f", k: entra(t, m ? PILES - 0.2 : RADIO - 0.15), ang: 0.03 });
  });
}
