// «And you destroy the shampoo.» En un ring con espuma, el champú cae noqueado y Bruno levanta los guantes; confeti.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, entra, BRB, xampu, sombra, tiembla, estallido, confeti, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", DESTROSSA = f.en("destroy"), XAMPU = f.en("shampoo");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.12], [DESTROSSA, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t * 3, "#ffd23f", "#ffc61a", 1500); const k = p.rebota(p.rango(t, DESTROSSA - 0.05, DESTROSSA + 0.35)), n = t > DESTROSSA - 0.05, z = tiembla(t, DESTROSSA, 0.5, 26); c.save(); c.translate(z[0], z[1]); e.objeto(c, (c) => { e.caja(c, -200, 1980, 1480, 600, 20, "#5cc0ff"); for (const y of [1480, 1640, 1800]) e.caja(c, -200, y, 1480, 18, 6, y === 1640 ? "#fff" : "#ff3b4e"); for (const x of [20, 1000]) e.caja(c, x, 1400, 60, 600, 14, "#ff3b4e"); }); sombra(c, 360, 2066, 190); const q = p.latido(t, DESTROSSA, 0.25), g = gente(c, BRB, { x: 330, suelo: 2060, alto: 960, pose: n && q < 0.1 ? "arriba" : "quieto", cara: n ? "contento" : "enfado", mira: 0.8, giro: 0.05 * w, t, ...(n && q < 0.1 ? {} : { manoD: [570, 1560], manoI: [430, 1640] }) }); e.objeto(c, (c) => { for (const m of [g.manoI, g.manoD]) e.bola(c, m[0], m[1], 74, "#ff3b4e"); }); xampu(c, n ? 540 : 800, n ? 2080 : 2050, 0.95, t, { ang: n ? 1.45 * k : 0.03 * w, boca: n ? "mal" : "o", cierra: n ? 1 : 0, mira: -0.8, manos: n ? null : [[-190, -400], [190, -400]] }); if (n) for (let i = 0; i < 4; i++) { const a = t * 5 + i * 1.57; e.objeto(c, (c) => e.pieza(c, (h) => p.estrella(h, 890 + Math.cos(a) * 130, 1760 + Math.sin(a) * 36, 5, 40, 17, a), "#ffe04a")); } c.restore(); estallido(c, 700, 1600, 460, p.rango(t, DESTROSSA - 0.05, DESTROSSA + 0.5), "#fff"); if (n) confeti(c, 540, 1500, t, DESTROSSA + 0.1); letrero(c, 540, 850, n ? "K.O.!!!" : "round 1", n ? 180 : 130, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? DESTROSSA : f.desde + 0.05), ang: -0.04 });
  });
}
