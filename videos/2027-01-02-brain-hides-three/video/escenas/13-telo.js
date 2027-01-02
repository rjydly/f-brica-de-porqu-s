// «Because every time your eyes jump, your brain hides the blur. That's why the world doesn't shake.» El mundo, sacudido; el cerebro baja un telón en cada salto, y al levantarlo está quieto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, cervell, parc, telo, sombra, rayas, rot, NORA } from "../comun.js";
const f = voz.frase(13);
export const empieza = "because@13", SALTA = f.en("jump"), AMAGA = f.en("hides"), BORR = f.en("blur"), MON = f.en("world"), TREM = f.en("shake");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AMAGA, 1.0], [FIN + 0.4, 1.04]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const a = t < AMAGA - 0.25, k = a ? 0 : t < MON - 0.35 ? p.rebota(p.rango(t, AMAGA - 0.25, AMAGA + 0.05)) : 1 - p.llega(p.rango(t, MON - 0.35, MON)), K = Math.min(1, k); const v = a ? 260 * Math.sin((t - f.desde) * 9) : 0; c.save(); c.translate(v * 0.5, 0); parc(c, t, { x: 300 }); if (a) gente(c, NORA, { x: 560, suelo: 2040, alto: 720, pose: "quieto", cara: "duda", t }); c.restore(); if (a) for (let i = 1; i < 4; i++) { c.save(); c.globalAlpha *= 0.3; c.translate(v * (0.5 + i * 0.28), 0); parc(c, t, { x: 300 }); gente(c, NORA, { x: 560, suelo: 2040, alto: 720, pose: "quieto", cara: "duda", t }); c.restore(); } else if (K < 1) { sombra(c, 320, 2050, 130); gente(c, NORA, { x: 320, suelo: 2040, alto: 720, pose: "saluda", cara: "feliz", t }); }
    if (a) rayas(c, t, { y0: 1000, y1: 2100, n: 16, dir: v > 0 ? 1 : -1 }); telo(c, K * 0.97, { y0: 230 }); if (!a) { const u = p.llega(p.rango(t, AMAGA - 0.3, AMAGA)); sombra(c, 770, 2130, 180); cervell(c, 770, 2120 + 600 * (1 - u), 0.98, t, { boca: t > MON ? "risa" : "raya", cejas: t > MON ? 0 : 0.5, mira: t > MON ? 0 : -0.5, miraY: -0.4, mI: [-210, -360 + 130 * K], mD: t > MON ? [90, -130] : [210, -140] }); const X = 770 - 206; c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.beginPath(); c.moveTo(X, 230); c.lineTo(X, 2120 + 600 * (1 - u) - 0.98 * (360 - 130 * K) + 10); c.stroke(); }
    rot(c, t, [[SALTA - 0.25, "eyes JUMP"], [AMAGA - 0.1, "brain hides the BLUR", "#ffd23f"], [MON - 0.15, "a CALM world", "#8fe05c"]]);
  });
}
