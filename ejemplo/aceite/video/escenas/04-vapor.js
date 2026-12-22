// «Down there it's way hotter than boiling, so the water turns into steam in an instant.» En el fondo, la gota tiembla, se pone roja y revienta en vapor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { CORTE, agua, corte } from "../comun.js";

export const empieza = "down@4";
const F = voz.frase(4);
export const CALOR = F.en("hotter"), VAPOR = F.en("steam");
const r = p.azar("vapor"), NUBES = Array.from({ length: 26 }, () => ({ a: r.entre(0, 6.28), d: r.entre(90, 430), r: r.entre(50, 120), v: r.entre(0.7, 1.2) }));

export function pinta(c, t) {
  const calor = p.rango(t, CALOR - 0.2, CALOR + 0.5), k = p.rango(t, VAPOR, VAPOR + 0.9);
  p.pantalla(c, { x: 540, y: p.recorrido([[F.desde, 1200], [VAPOR, 1200], [VAPOR + 0.7, 1080]])(t), zoom: p.recorrido([[F.desde, 1.7], [VAPOR, 1.9], [VAPOR + 0.7, 1.15]])(t) }, () => {
    corte(c, t, { calor }, () => {
      if (t < VAPOR + 0.05) { const x = 540 + 9 * calor * Math.sin(t * 60); agua(c, x, CORTE.fondo - 120, 112 * (1 + 0.12 * p.rango(t, VAPOR - 0.4, VAPOR)), t, { susto: 1 }); }
      else e.objeto(c, (c) => {
        e.pieza(c, (g) => { g.beginPath(); g.arc(540, CORTE.fondo - 140, 210 * k, 0, Math.PI * 2); for (const n of NUBES) { const s = p.llega(p.limita(k * n.v)), x = 540 + Math.cos(n.a) * n.d * s, y = CORTE.fondo - 130 + Math.min(80, Math.sin(n.a) * n.d * s * 0.9), R = n.r * (0.4 + 0.6 * s) * (1 + 0.05 * Math.sin(t * 8 + n.a)); g.moveTo(x + R, y); g.arc(x, y, R, 0, Math.PI * 2); } }, "claro");
        for (const n of NUBES.slice(0, 7)) { p.circulo(c, 540 + Math.cos(n.a) * n.d * 0.6 * k, CORTE.fondo - 150 + Math.sin(n.a) * n.d * 0.4 * k, n.r * 0.4); c.fillStyle = "#d6e6ff"; c.fill(); }
      });
    });
    if (t < VAPOR) for (let i = 0; i < 5; i++) e.flecha(c, 380 + i * 80, CORTE.fondo + 60, 380 + i * 80, CORTE.fondo - 24 - 14 * Math.sin(t * 9 + i), { u: calor, papel: "mal", grosor: 13 });
  });
  if (t > VAPOR) { const s = p.rebota(p.rango(t, VAPOR + 0.05, VAPOR + 0.3)); c.save(); c.translate(540, 660); c.scale(s, s); e.cifra(c, 0, 0, "STEAM!", { tam: 120, papel: "claro" }); c.restore(); }
}
