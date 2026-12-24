// «And running tells it something. It says, chase me.» Nora corre con un letrero luminoso a la espalda: CHASE ME, con flechas; al oso se le encienden los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bosque, cabezaOso, osoCorre, polvo, rayas, sombra, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", DICE = f.en("says"), CHASE = f.en("chase");
export function pinta(c, t) {
  const v = (t - f.desde) * 1200, on = t > CHASE - 0.08, k = p.rebota(p.rango(t, DICE - 0.35, DICE - 0.05)), w = Math.sin(t * 9), pr = p.suaviza(p.rango(t, CHASE - 0.1, CHASE + 0.4)), X = p.recorrido([[f.desde, 560], [DICE - 0.3, 640], [f.hasta + 0.5, 700]])(t), S = 1800;
  p.pantalla(c, { x: 540, y: 1040 + 8 * w, zoom: p.recorrido([[f.desde, 1.14], [DICE, 1], [CHASE, 1.04], [f.hasta + 0.5, 1.12]])(t) }, () => {
    bosque(c, t, { corre: v, cielo: on ? "#ffb86b" : "#8fd6ff" }); rayas(c, t, { dir: 1, n: 12, y0: 900, y1: 1800 }); const ox = p.recorrido([[f.desde, -420], [DICE, -200], [CHASE, -60], [f.hasta + 0.5, 130]])(t); sombra(c, ox, 1700, 300); osoCorre(c, ox, 1690, 0.86, t, { ritmo: 0.6 + 0.5 * pr, boca: on ? "risa" : "o", ojos: on ? "#ffd23c" : "#fff", brillo: on ? 1 : 0, mira: 1, miraY: on ? -0.6 : 0 });
    sombra(c, X, S + 5, 170); polvo(c, X - 130, S, 170, (t * 2.8) % 1, { dir: -1 }); if (k > 0.02 && t > DICE - 0.35) { const s = Math.sin(t * 16) > 0; c.save(); c.translate(X - 50, S - 890 - 20 * Math.abs(Math.sin(t * 14))); c.rotate(-0.06 + 0.05 * w); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -22, 60, 44, 480, 8, "#8a5a34"); e.caja(c, -270, -170, 540, 290, 40, "#c92a6b"); e.caja(c, -240, -140, 480, 230, 26, "#ff5c9c"); }); for (let i = 0; i < 20; i++) { const a = i < 7 ? [-240 + i * 80, -156] : i < 10 ? [256, -76 + (i - 7) * 70] : i < 17 ? [240 - (i - 10) * 80, 104] : [-256, 64 - (i - 17) * 70]; c.fillStyle = (i + Math.floor(t * 5)) % 2 ? "#fff6b8" : "#ffb52e"; p.circulo(c, a[0], a[1], 13); c.fill(); } if (on) { texto(c, 0, -24, "CHASE ME", 100, { color: "#ffffff", contorno: "#7a1f3a" }); } else texto(c, 0, -24, "...", 130, { color: "#ffffff", contorno: "#7a1f3a" }); c.restore(); }
    e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: S, alto: 800, quien: NORA, pose: "corre", ritmo: 1.9, cara: on ? "grito" : "susto", mira: on ? -1 : 1, giro: 0.06, t }));
  });
}
