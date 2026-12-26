// «The river is driving now. And the river has no license.» El río al volante, con gafas de sol; Bruno, de copiloto, encogido; el carnet dice «none».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, campo, volante, BRU, lluvia, rio, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "the@7", CONDUCE = f.en("driving"), CARNET = f.en("license");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [CONDUCE, 1.06], [CARNET, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    campo(c, t, { vx: -t * 500, cielo: "#9db7d6", y: 1420 }); lluvia(c, t, 22); const s = 0.05 * Math.sin(t * 4); e.objeto(c, (c) => { e.caja(c, 60, 1240, 420, 900, 90, "#7a5ad0"); e.caja(c, 600, 1240, 420, 900, 90, "#7a5ad0"); }); gente(c, BRU, { x: 830, suelo: 2330, alto: 1000, pose: "quieto", cara: "susto", mira: -0.9, giro: 0.04 * Math.sin(t * 11), t, manoI: [760, 1880], manoD: [900, 1880] }); rio(c, 300, 1900, 1.22, t, { gafas: 1, boca: "risa", ang: s, brazos: [[-120, 10], [130, 30]] }); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-300, 1990); g.quadraticCurveTo(540, 1890, 1380, 1990); g.lineTo(1380, 2900); g.lineTo(-300, 2900); g.closePath(); }, "#3f4668")); volante(c, 300, 2020, 170, 0.7 * Math.sin(t * 4)); for (const q of [-1, 1]) e.objeto(c, (c) => e.bola(c, 300 + q * 140, 1950 + 40 * q * Math.sin(t * 4), 50, "#ffffff"));
    const k = entra(t, CARNET - 0.35); if (k > 0) { c.save(); c.translate(540, 960); c.rotate(-0.04); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -330, -170, 660, 340, 36, "#fff"); e.caja(c, -290, -80, 190, 210, 20, "#bfe6ff"); }); texto(c, 0, -118, "DRIVER LICENSE", 58, { color: "#3a68d8" }); rio(c, -195, 118, 0.36, t, { boca: "feliz", cejas: 0 }); texto(c, 110, 30, "none", 130, { color: "#ff3b4e", ang: -0.08 }); c.restore(); }
  });
}
