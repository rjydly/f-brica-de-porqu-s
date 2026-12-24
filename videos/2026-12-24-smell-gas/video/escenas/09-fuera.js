// «Open a window, and get everyone out. Yes, the cat too.» La ventana se abre y se lleva la nube; salen el abuelo, el peque, Nora... frena, vuelve, y sale con el gato en brazos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, NORA, PEQUE, cocina, gas, gato, polvo, rayas, sombra } from "../comun.js";
const f = voz.frase(9);
export const empieza = "open@9", ABRE = f.en("window"), FUERA = f.en("everyone"), GATO = f.en("yes"), MIAU = f.en("cat");
export function pinta(c, t) {
  const a = p.rebota(p.rango(t, ABRE - 0.1, ABRE + 0.12)), g = p.suaviza(p.rango(t, ABRE, ABRE + 0.9)), v = p.suaviza(p.rango(t, ABRE + 0.3, FUERA)), z = p.recorrido([[f.desde, 1.35], [ABRE + 0.3, 1.3], [FUERA, 1], [GATO, 1.02], [MIAU, 1.26], [f.hasta + 0.3, 1.34]])(t);
  p.pantalla(c, { x: p.recorrido([[f.desde, 330], [ABRE + 0.3, 340], [FUERA, 540], [f.hasta, 540]])(t), y: p.recorrido([[f.desde, 900], [ABRE + 0.3, 900], [FUERA, 1040], [MIAU, 1080]])(t), zoom: z }, () => {
    cocina(c, t, { abre: a }); gas(c, p.mezcla(620, 260, g), p.mezcla(900, 790, g), 0.95 * (1 - 0.93 * g), t, { boca: g > 0.1 ? "o" : "feliz", mira: -1 }); if (g > 0 && g < 1) rayas(c, t, { dir: -1, n: 10, y0: 640, y1: 1000 });
    const pasa = (q, T, alto, i) => { const x = p.mezcla(-300, 1500, p.rango(t, T, T + 1.0)); if (x > -300 && x < 1500) { sombra(c, x, 1800, alto * 0.18); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1795, alto, quien: q, pose: "corre", ritmo: 1.7, cara: i ? "contento" : "susto", mira: 1, t: t + i })); polvo(c, x - 100, 1795, 150, (t * 2.6 + i * 0.3) % 1, { dir: -1 }); } };
    pasa(ABUELO, FUERA - 0.45, 860, 0); pasa(PEQUE, FUERA - 0.15, 620, 1);
    if (t > GATO - 0.35) { const x = p.recorrido([[GATO - 0.35, -300], [GATO + 0.1, 540], [f.hasta + 0.5, 540]])(t), k = t > MIAU - 0.15, u = p.rebota(p.rango(t, MIAU - 0.15, MIAU + 0.1)); sombra(c, x, 1840, 200); e.objeto(c, (c) => { p.persona(c, e, { x, suelo: 1835, alto: 960, quien: NORA, pose: t < GATO + 0.1 ? "corre" : "quieto", ritmo: 1.6, cara: k ? "listo" : "susto", mira: k ? 0 : 1, t, manoI: k ? [x - 90, 1500] : undefined, manoD: k ? [x + 90, 1500] : undefined }); if (k) { gato(c, x, 1580 - 60 * (1 - u), 0.95 * u, t, { mira: Math.sin(t * 4) }); for (const q of [-1, 1]) e.bola(c, x + q * 80, 1520, 34, "#ffd2b0"); } }); }
  });
}
