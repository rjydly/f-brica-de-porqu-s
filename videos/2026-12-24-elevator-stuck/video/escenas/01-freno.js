// «The elevator just stopped. Never force the doors open.» Frenazo entre dos pisos: los tres saltan; Teo mete los dedos en la rendija, tira... y cae el prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, PUERTA, SAMIR, TEO, cabina, prohibido, sombra, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PARA = f.en("stopped"), NUNCA = f.en("never"), FUERZA = f.en("force"), PUERTAS = f.en("doors");
export function pinta(c, t) {
  const no = t > PUERTAS + 0.1, [a, b] = tiembla(t, PARA, 0.45, 42), [d, g] = tiembla(t, PUERTAS + 0.1, 0.3, 18), u = p.rango(t, PARA, PARA + 0.42), h = 230 * Math.sin(Math.PI * u), va = p.suaviza(p.rango(t, NUNCA - 0.35, NUNCA + 0.15)), tira = p.rango(t, FUERZA - 0.1, PUERTAS), w = Math.sin(t * 9), vib = t < PARA ? 5 * Math.sin(t * 50) : 0, zz = p.recorrido([[0, 1.06], [PARA, 1.16], [PARA + 0.2, 0.98], [NUNCA, 1.04], [PUERTAS, 1.24], [f.hasta + 0.4, 1.3]])(t);
  p.pantalla(c, { x: p.mezcla(540, 510, va) + a + d, y: 1010 + b + g + vib, zoom: zz }, () => {
    cabina(c, t, { abre: 0.04 + 0.17 * tira * (no ? 0.7 : 1) + 0.012 * Math.sin(t * 30) * tira, luz: t > PARA && t < PARA + 0.5 ? 0.62 : 1, rellano: (c) => { c.fillStyle = "#fff7c2"; c.fillRect(PUERTA.x0, PUERTA.y0, 700, 400); } });
    const q = (x, quien, alto, i, op) => { sombra(c, x, 1786, alto * 0.18); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1780 - h * (1 - 0.12 * i), alto, quien, t: t + i, ...op })); }, vuela = u > 0 && u < 1;
    q(150, NORA, 800, 1, { pose: vuela ? "arriba" : "quieto", cara: t < PARA ? "normal" : "susto", mira: t < PARA ? 0.3 : 1, miraY: t < PARA ? -0.8 : 0 }); q(930, SAMIR, 830, 2, { pose: vuela ? "arriba" : "quieto", cara: t < PARA ? "contento" : "susto", mira: -1, miraY: t < PARA ? -0.6 : 0 });
    const X = p.mezcla(520, 500, va), k = 20 + 60 * tira; q(X, TEO, 880, 0, va > 0.4 ? { pose: "quieto", cara: no ? "susto" : "dolor", mira: no ? 0 : 0.2, giro: 0.03 * Math.sin(t * 26) * tira, manoI: [X - k - 40, 1240], manoD: [X + k + 40, 1240] } : { pose: vuela ? "salta" : "quieto", cara: t < PARA ? "listo" : "grito" });
    prohibido(c, X, 1240, 205, no ? 1 + 0.8 * (1 - p.llega(p.rango(t, PUERTAS + 0.1, PUERTAS + 0.26))) : 0);
  });
}
