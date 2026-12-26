// «Drop. Flat on the floor. Flames climb. And standing up, you're the ladder.» Lola se deja caer plana; después, la llama trepa por una escalera con la cara de Lola arriba... hasta que la escalera se tumba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, llama, LOL, salon, rueda, sombra, polvo, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "drop@7", CAE = f.en("drop"), PLANA = f.en("flat"), TREPA = f.en("climb"), ESCALERA = f.en("ladder");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [PLANA, 1], [f.en('flames') - 0.08, 1.05], [f.en('flames'), 1], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < f.en("flames") - 0.06) { const u = p.suaviza(p.rango(t, CAE - 0.02, CAE + 0.3)), b = p.latido(t, CAE + 0.34, 0.2); salon(c, t); sombra(c, 540, 1990, 360); if (u < 0.6) { c.save(); c.translate(420, 1980); c.rotate(-1.35 * u); gente(c, LOL, { x: 0, suelo: 0, alto: 960, pose: "quieto", cara: "listo", t }); c.restore(); } else { rueda(c, 560, 1870 - 40 * b, 1.05, 0, { t, tapa: 0 }); for (const q of [-1, 1]) polvo(c, 540 + q * 380, 1960, 150, p.rango(t, CAE + 0.2, CAE + 0.8), { dir: q, color: "#fff" }); llama(c, 640, 1790 - 30 * b, 260, t, { boca: "o", cejas: -0.6, mira: w }); } letrero(c, 540, 870, "2. DROP", 150, { fondo: "#ffb52e", k: entra(t, CAE - 0.05), ang: 0.03 }); return; }
    const u = p.rango(t, f.en("flames"), ESCALERA), k = 5 * u, y = 1960 - 500 * u; fondo(c, "#ffcf9f", "#ffc48c", 1960, "#c96a50"); const g = gente(c, LOL, { x: 540, suelo: 2000, alto: 1080, pose: "arriba", cara: t > TREPA ? "susto" : "preocupado", mira: 0, miraY: 0.9, giro: 0.02 * Math.sin(t * 12), t, manoI: [330, 1330], manoD: [750, 1330] }); void g; e.objeto(c, (c) => { for (let i = 0; i < 6; i++) e.caja(c, 330, 1920 - i * 110, 420, 30, 12, "#e0b26a"); for (const x of [306, 734]) e.caja(c, x, 1300, 44, 690, 14, "#c98a4a"); }); llama(c, 540 + 50 * Math.sin(k * 6.28), y + 60, 330, t, { boca: "risa", cejas: 0.7, miraY: -0.8, ancho: 0.9 }); if (t > ESCALERA - 0.25) letrero(c, 540, 850, "you = ladder", 124, { fondo: "#ff5c5c", color: "#fff", k: entra(t, ESCALERA - 0.25), ang: -0.03 });
  });
}
