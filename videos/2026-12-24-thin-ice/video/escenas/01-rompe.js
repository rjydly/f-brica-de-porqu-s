// «The ice just broke under you. Never climb out the way you were going.» El hielo se abre y Teo cae al agua; la flecha hacia delante recibe su prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HIELO, HOYO, SAMIR, TEO, corte, enAgua, flecha, gorro, grieta, huellas, nieve, prohibido, salpica, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, CAE = f.en("broke") - 0.12, SPLASH = CAE + 0.24, NO = f.en("never") + 0.08;
export function pinta(c, t) {
  const roto = t > CAE, [dx, dy] = tiembla(t, SPLASH, 0.45, 24), u = p.parte(p.rango(t, CAE, SPLASH)), dentro = t > SPLASH;
  p.pantalla(c, { x: 540 + dx, y: p.recorrido([[0, 800], [CAE, 800], [SPLASH, 970], [NO, 980]])(t) + dy, zoom: p.recorrido([[0, 1.08], [CAE, 1.16], [SPLASH, 1.04], [NO, 1], [f.hasta + 0.3, 1.12]])(t) }, () => {
    corte(c, t, { hoyo: roto ? HOYO : null, dentro: (c) => { if (dentro) enAgua(c, t, { hunde: 260 * Math.exp(-(t - SPLASH) * 5) * Math.cos((t - SPLASH) * 9), cara: "grito", mira: t > NO - 0.2 ? 1 : 0 }); } });
    huellas(c, 300, HIELO + 18, 8);
    if (!dentro) { for (let i = 0; i < 5; i++) if (!roto) grieta(c, 540, HIELO + 12, 260, [0.05, Math.PI - 0.05, 0.12, Math.PI - 0.14, 0][i], p.rango(t, 0, CAE), { semilla: i, w: 11, color: "#2f6fa8" }); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 540, suelo: HIELO + 6 + 420 * u, alto: 760, quien: TEO, pose: roto ? "cae" : "tiembla", cara: roto ? "grito" : "susto", mira: 0, miraY: 0.8, t }); gorro(c, r, { ang: roto ? 0.14 : 0 }); }); }
    if (roto) for (const [i, q] of [-1, 1, -0.4, 0.5].entries()) { const v = t - CAE; if (v < 1.1) { c.save(); c.translate(540 + q * (150 + 330 * v), HIELO + 20 - 560 * v * (1 - i * 0.12) + 900 * v * v); c.rotate(q * v * 7); e.pieza(c, (g) => p.poligonoRedondo(g, [[-80, -30], [70, -36], [90, 30], [-60, 40]], 8), "#dff2ff"); c.restore(); } }
    salpica(c, 540, HIELO + 30, t, SPLASH, { n: 24, f: 1.1 }); flecha(c, 800, 900, 260, 0, "#ffc93c", { k: p.rebota(p.rango(t, NO - 0.35, NO - 0.1)) }); prohibido(c, 920, 900, 120, t > NO ? 1 + 0.8 * (1 - p.llega(p.rango(t, NO, NO + 0.16))) : 0);
  });
  nieve(c, t);
}
