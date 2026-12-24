// «Perfection builds a wall. Presence breaks it.» Los ladrillos se apilan solos alrededor de Bruno; Teo atraviesa el muro corriendo y acaban todos bailando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, LOLA, NORA, SAMIR, TEO, baila, calleAcera, confeti, muroLadrillos, polvo, rayas, sombra } from "../comun.js";
const f = voz.frase(14), g5 = voz.frase(15);
export const empieza = "perfection@14", CRECE = f.en("builds") - 0.35, ROMPE = g5.en("breaks") + 0.04, BAILAN = ROMPE + 0.42;
export const FILAS = Array.from({ length: 7 }, (_, i) => CRECE + ((f.hasta - CRECE) * (i + 0.6)) / 7);
export function pinta(c, t) {
  const tie = p.latido(t, ROMPE + 0.1, 0.35), pr = p.rango(t, CRECE, f.hasta), rot = p.rango(t, ROMPE, ROMPE + 0.95);
  p.pantalla(c, { x: 540 + 24 * tie * Math.sin(t * 95), y: 960 + 14 * tie * Math.cos(t * 80), zoom: p.recorrido([[f.desde, 1.22], [f.hasta, 1.02], [ROMPE - 0.05, 1.08], [ROMPE + 0.3, 1]])(t) }, () => {
    calleAcera(c, t, {});
    const baile = t > BAILAN;
    if (baile) { e.objeto(c, (c) => baila(c, t, { x: 130, suelo: 1590, alto: 720, quien: NORA, fase: 1 })); e.objeto(c, (c) => baila(c, t, { x: 960, suelo: 1590, alto: 720, quien: LOLA, fase: 2 })); }
    if (baile) e.objeto(c, (c) => baila(c, t, { x: 700, suelo: 1660, alto: 980, quien: BRUNO, cara: "contento", fase: 0.5, fuerza: 0.8 }));
    else { sombra(c, 600, 1660, 180); e.objeto(c, (c) => p.persona(c, e, { x: 600 + 100 * p.rango(t, ROMPE, BAILAN), suelo: 1656 - 90 * p.latido(t, ROMPE + 0.2, 0.4), alto: 980, quien: BRUNO, pose: t > ROMPE ? "cae" : t < CRECE ? "jarras" : "cabeza", cara: t > ROMPE ? "grito" : t < CRECE + 0.1 ? "listo" : "susto", mira: t > ROMPE ? -1 : 0.7 * Math.sin(t * 12), t })); }
    // los ladrillos llegan volando y se encajan
    if (t > CRECE && rot < 1) { for (let i = 0; i < 10; i++) { const T = CRECE + i * 0.09, u = p.rango(t, T, T + 0.28); if (u > 0 && u < 1 && t < f.hasta) { const l = i % 2 ? 1 : -1; c.save(); c.translate(p.mezcla(540 + l * 900, 540 + l * 180, u), p.mezcla(500, 1600 - pr * 850, u) - 260 * Math.sin(Math.PI * u)); c.rotate(u * 7 * l); e.caja(c, -80, -48, 160, 96, 10, "#8c93a8"); c.restore(); } }
      muroLadrillos(c, 600, 1690, 840, 850, { filas: 7, cols: 5, progreso: pr, rotura: rot, t }); }
    // Teo entra de cabeza
    const tx = p.recorrido([[ROMPE - 0.4, -420], [ROMPE, 170], [ROMPE + 0.35, 390]])(t); if (t > ROMPE - 0.4) { if (baile) e.objeto(c, (c) => baila(c, t, { x: 370, suelo: 1690, alto: 960, quien: TEO, fase: 0 })); else { sombra(c, tx, 1694, 170); e.objeto(c, (c) => p.persona(c, e, { x: tx, suelo: 1690, alto: 960, quien: TEO, pose: "corre", cara: "contento", mira: 1, giro: 0.2, t, ritmo: 1.4 })); } }
    if (rot > 0) { const k = p.rango(t, ROMPE, ROMPE + 0.22); if (k < 1) e.pieza(c, (g) => p.estrella(g, 430, 1180, 12, 520 * p.llega(k), 230 * p.llega(k), t), k < 0.5 ? "#fff6b8" : "#ffc93c"); polvo(c, 500, 1690, 420, p.rango(t, ROMPE, ROMPE + 0.8)); polvo(c, 500, 1690, 420, p.rango(t, ROMPE, ROMPE + 0.8), { dir: -1 }); }
    confeti(c, 540, 1500, t, BAILAN, { n: 60, fuerza: 1250 });
  });
  if (t > ROMPE - 0.4 && t < ROMPE) rayas(c, t, { n: 14 });
}
