// «Send this to the friend who says, it’s fine, it’ll hold.» Samir salta sobre el hielo con los pulgares arriba; las grietas crecen a cada salto; mira abajo, nos mira... y desaparece.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HIELO, SAMIR, corte, grieta, nieve, pez, polvo, salpica, texto } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", BIEN = f.en("fine"), HOLD = f.en("hold"), CAE = HOLD + 0.3;
export function pinta(c, t) {
  const quieto = p.rango(t, HOLD - 0.05, HOLD + 0.02), s = (1 - quieto) * 100 * Math.abs(Math.sin((t - f.desde) * 6)), n = Math.floor(((t - f.desde) * 6) / Math.PI), u = p.parte(p.rango(t, CAE, CAE + 0.2)), roto = t > CAE;
  p.pantalla(c, { x: 540, y: 790, zoom: p.recorrido([[f.desde, 1.02], [BIEN, 1.1], [HOLD, 1.24], [CAE + 0.1, 1.08]])(t) }, () => {
    corte(c, t, { hoyo: roto ? [350, 730] : null, dentro: (c) => { pez(c, 540 + 260 * Math.sin(t * 1.2), 1420, 1.1, t, { dir: Math.cos(t * 1.2) > 0 ? 1 : -1, cara: 1 }); if (roto) e.objeto(c, (c) => p.persona(c, e, { x: 540, suelo: HIELO + 6 + 640 * u, alto: 720, quien: SAMIR, pose: "arriba", ritmo: 0.01, cara: "susto", t })); } });
    if (!roto) { for (let i = 0; i < 8; i++) grieta(c, 540, HIELO + 14 + (i % 3) * 14, 130 + 60 * n, i % 2 ? 0.05 * i : Math.PI - 0.05 * i, p.limita((n + 1 - i * 0.5) / 2), { semilla: 60 + i, w: 10, color: "#2f6fa8" }); e.objeto(c, (c) => p.persona(c, e, { x: 540, suelo: HIELO + 6 - s, alto: 720, quien: SAMIR, pose: quieto ? "quieto" : "saluda", cara: quieto ? "susto" : "contento", mira: 0, miraY: quieto ? 0.9 : 0, t, ...(quieto ? {} : { manoI: [360, HIELO - 450 - s], manoD: [720, HIELO - 450 - s] }) })); const v = ((t - f.desde) * 6 / Math.PI) % 1; if (!quieto) for (const d of [-1, 1]) polvo(c, 540, HIELO, 130, v, { dir: d, color: "#ffffff" }); }
    salpica(c, 540, HIELO + 30, t, CAE + 0.14, { n: 26, f: 1.1 }); const g = p.rango(t, CAE + 0.2, CAE + 0.6); if (g > 0) { c.save(); c.translate(560 + 40 * g, p.mezcla(700, 1050, p.suaviza(g))); c.rotate(g * 3); e.objeto(c, (c) => { e.caja(c, -80, -26, 160, 60, 24, "#ff7a3d"); }); c.restore(); }
  });
  nieve(c, t);
}
