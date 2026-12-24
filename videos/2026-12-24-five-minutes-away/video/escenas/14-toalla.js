// «And you’re standing there in a towel, with shampoo in your eyes.» Lola abre el agua a medias: patina sobre el pato, se agarra a la cortina y la espuma le baja a los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA_BATA, azulejos, burbujas, espuma, pato, sombra } from "../comun.js";
const f = voz.frase(16);
export const empieza = "and@16", PATINA = f.en("standing"), OJOS = f.en("shampoo");
export function pinta(c, t) {
  const s = p.rango(t, PATINA, f.en("towel")), bal = 0.42 * Math.sin((t - PATINA) * 9) * Math.exp(-Math.max(0, t - PATINA) * 1.5) * (t > PATINA ? 1 : 0), pique = p.rango(t, OJOS, OJOS + 0.3);
  p.pantalla(c, { x: 540 + 30 * bal, y: p.entre(t, OJOS - 0.2, OJOS + 0.4, 1010, 930, p.suaviza), zoom: p.recorrido([[f.desde, 1], [OJOS - 0.2, 1.04], [OJOS + 0.4, 1.32], [f.hasta + 0.3, 1.38]])(t) }, () => {
    azulejos(c, "#a895ff", "#b9aaff"); c.fillStyle = "#7d6be0"; c.fillRect(-800, 1680, 2700, 900);
    e.objeto(c, (c) => { e.caja(c, -200, 560, 1500, 26, 13, "metal"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(760, 580); g.lineTo(1200, 580); g.lineTo(1200, 1700); for (let i = 0; i <= 6; i++) g.lineTo(1200 - (i * 440) / 6 + 60 * bal, 1700 - (i % 2) * 40); g.closePath(); }, "#ffc93c"); });
    const pie = 540 + 150 * Math.sin((t - PATINA) * 5) * Math.exp(-Math.max(0, t - PATINA) * 1.8) * (t > PATINA ? 1 : 0); c.fillStyle = "rgba(190,232,255,0.7)"; p.ovalo(c, 540, 1790, 380, 50); c.fill(); pato(c, pie + 190, 1760, 1, bal * 2);
    burbujas(c, t, { n: 14 }); sombra(c, 540, 1776, 170); const r = {}; e.objeto(c, (c) => Object.assign(r, p.persona(c, e, { x: 540, suelo: 1770, alto: 1060, quien: LOLA_BATA, pose: pique > 0.3 ? "cabeza" : t > PATINA && t < OJOS - 0.2 ? "cae" : "tiembla", cara: pique > 0 ? "dolor" : t < PATINA ? "susto" : "grito", mira: 1, giro: bal, t })));
    // la torre de espuma se le escurre por la cara
    const [hx, hy] = r.cabeza, R = r.radio; 
    if (pique > 0) for (const [k, dx] of [-0.5, 0.45].entries()) { const y = hy - R * 0.7 + R * (0.75 + 0.25 * k) * p.suaviza(pique) + 60 * p.rango(t, OJOS, f.hasta); e.pieza(c, (g) => { g.beginPath(); g.moveTo(hx + dx * R - 50, hy - R * 0.85); g.lineTo(hx + dx * R + 50, hy - R * 0.85); g.lineTo(hx + dx * R + 40, y); g.arc(hx + dx * R, y, 46, 0, Math.PI); g.closePath(); }, "#ffffff", { grosor: 7 }); }
    espuma(c, hx, hy - R * 0.92, R * 1.5, t, { n: 8, r: 74 }); espuma(c, hx - 10, hy - R * 1.35, R * 0.8, t, { n: 5, r: 66 });
    for (let i = 0; i < 8; i++) { const u = (t * 1.6 + i / 8) % 1; c.fillStyle = "#8fd4ff"; p.gota(c, 330 + i * 60, 1300 + u * 460, 13); c.fill(); }
  });
}
