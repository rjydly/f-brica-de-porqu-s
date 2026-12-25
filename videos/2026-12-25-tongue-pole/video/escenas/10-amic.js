// «So your friend calls. The same friend who said, I dare you.» Bruno, al teléfono, sudando, con halo torcido; Lola lo mira; la farola lo señala con la bombilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, LOL, TEU, calle, farola, gente, letrero, pegado, sombra } from "../comun.js";
const f = voz.frase(10);
export const empieza = "so@10", LLAMA = f.en("calls"), MISMO = f.en("same"), RETO = f.en("dare");
export function pinta(c, t) {
  const g = t > MISMO - 0.1, w = Math.sin(t * 6), u = p.rango(t, MISMO - 0.1, MISMO + 0.3);
  p.pantalla(c, { x: p.mezcla(540, 400, u), y: 1200, zoom: p.recorrido([[f.desde, 1.08], [LLAMA, 1], [MISMO + 0.2, 1.14], [f.hasta + 0.4, 1.22]])(t) }, () => {
    calle(c, t); farola(c, 930, 2000, 1.02, t, { boca: "raya", cejas: 0.9, mira: -0.9 }); pegado(c, TEU, { x: 690, suelo: 2000, alto: 780, pose: "jarras", cara: g ? "enfado" : "ahogo", mira: g ? -0.8 : 0.7, giro: 0.05, t }, 868, { w: 40 }); sombra(c, 330, 2004, 170); const r = gente(c, BRU, { x: 330, suelo: 2000, alto: 940, pose: "quieto", cara: g ? "preocupado" : "susto", mira: g ? 0.8 : 0, giro: 0.03 * w, t, manoI: [190, 1370] }); e.objeto(c, (c) => { c.save(); c.translate(r.manoI[0], r.manoI[1] - 14); c.rotate(0.2); e.caja(c, -32, -74, 64, 140, 14, "#2b2a45"); c.restore(); }); c.fillStyle = "#5cc0ff"; if (g) for (let i = 0; i < 5; i++) { const q = (t * 1.1 + i / 5) % 1; p.ovalo(c, r.cabeza[0] + (i - 2) * 80, r.cabeza[1] - r.radio * 0.6 + 230 * q, 11, 21); c.fill(); } letrero(c, g ? 400 : 540, 870, t > RETO - 0.3 ? "...oops" : g ? "YOU?!" : "911? hi", 118, { fondo: t > RETO - 0.3 ? "#fff" : g ? "#ff5c5c" : "#8fd0ff", color: g && t < RETO - 0.3 ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, t > RETO - 0.3 ? RETO - 0.3 : g ? MISMO : LLAMA - 0.2, (t > RETO - 0.3 ? RETO - 0.3 : g ? MISMO : LLAMA - 0.2) + 0.2)), ang: -0.03 }); void LOL;
  });
}
