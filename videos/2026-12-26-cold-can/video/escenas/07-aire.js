// «Why so slow? Because cold air is lazy. It barely touches the can.» El aire frío, una nubecita en una tumbona, toca la lata con un dedo y vuelve a dormirse.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, rayos, entra, llauna, vapor, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "why@7", PEREZA = f.en("lazy"), TOCA = f.en("touches");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [PEREZA, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.latido(t, TOCA + 0.1, 0.5), z = t < PEREZA - 0.1 || u > 0.3; rayos(c, t * 0.5, "#cfe0ff", "#c0d4fb", 1500); sombra(c, 820, 2006, 170); llauna(c, 820, 1996, 1.25, t, { frio: 0, boca: "raya", cejas: -0.4, mira: -0.8, miraY: 0.1 }); vapor(c, 820, 1390, t, 0.7); sombra(c, 340, 2006, 300); e.objeto(c, (c) => { tira(c, [60, 1720, 560, 1880], 40, "#ffb52e"); for (const x of [130, 520]) tira(c, [x, 1770 + (x - 130) * 0.3, x, 1990], 26, "#c98a4a"); }); const X = 310, Y = 1640 + 14 * Math.sin(t * 2.2); e.objeto(c, (c) => { e.pieza(c, (g) => p.nube(g, X, Y - 40, 470, 270), "#f4faff"); tira(c, [X + 150, Y + 40, p.mezcla(X + 230, 600, u), p.mezcla(Y + 140, 1690, u), p.mezcla(X + 190, 700, u), p.mezcla(Y + 190, 1660, u)], 34, "#dfeefc"); }); ojos(c, X, Y - 10, 1.9, t, { boca: z ? "raya" : "o", mira: 0.8, cierra: z ? 0.5 : 1 }); if (!z) for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; texto(c, X + 130 + 90 * q, 1420 - 260 * q, "z", 70 + 70 * q, { color: "#3a68d8" }); } letrero(c, 540, 850, t > TOCA - 0.2 ? "one finger" : t > PEREZA - 0.2 ? "lazy air" : "cold air", 134, { fondo: t > TOCA - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > TOCA - 0.2 ? TOCA - 0.2 : t > PEREZA - 0.2 ? PEREZA - 0.2 : f.desde + 0.2), ang: -0.03 });
  });
}
