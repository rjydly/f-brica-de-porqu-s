// «He defeats his enemies, controls the spice, and claims the throne.»
// Gran sala del trono dorada: Paul patea la espada rival, levanta el frasco brillante de «SPICE»
// y se sienta en el trono mientras la corona imperial cae sobre su cabeza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  PAUL_FREMEN, bufanda, capaAtras, corona, espadaRival, frascoEspecia,
  polvo, salaTrono, sombra,
} from "../comun.js";

export const empieza = "he@9";
const F = voz.frase(9);
export const PATADA = F.en("defeats");
export const ESPECIA = F.en("spice");
export const CORONA = F.en("throne");

export function pinta(c, t) {
  const kickU = p.rango(t, PATADA - 0.05, F.en("enemies") + 0.35);
  const spiceU = p.llega(p.rango(t, F.en("controls") - 0.1, ESPECIA + 0.12));
  const sitU = p.suaviza(p.rango(t, F.en("claims") - 0.1, CORONA - 0.04));
  const crownDrop = p.rango(t, F.en("claims") + 0.05, CORONA);
  const crownBounce = Math.abs(Math.sin(p.rango(t, CORONA, CORONA + 0.28) * Math.PI)) * 22 * (1 - p.rango(t, CORONA, CORONA + 0.28));
  const zoom = p.recorrido([[F.desde, 1.0], [ESPECIA, 1.04], [CORONA + 0.1, 1.08]])(t);
  const camY = p.recorrido([[F.desde, 995], [ESPECIA, 965], [CORONA + 0.1, 955]])(t);
  const shake = 12 * p.latido(t, PATADA + 0.08, 0.1) + 12 * p.latido(t, CORONA + 0.03, 0.1);

  p.pantalla(c, { x: 540 + shake * Math.sin(t * 90), y: camY, zoom }, () => {
    salaTrono(c, t, { frio: 0, altoTrono: 1.0, baseTrono: 1360 });

    // Resplandor dorado detrás del trono en «spice» y «throne»
    const aura = Math.max(0.25, 0.75 * spiceU + 0.35 * sitU);
    const ag = c.createRadialGradient(540, 1020, 60, 540, 1020, 520);
    ag.addColorStop(0, p.alfa("#ffc94a", 0.55 * aura));
    ag.addColorStop(1, "rgba(255,201,74,0)");
    c.fillStyle = ag;
    p.circulo(c, 540, 1020, 520);
    c.fill();

    // Paul: sube por la alfombra, alza la especia y se sienta en el trono
    const paulX = p.recorrido([
      [F.desde, 395],
      [PATADA + 0.12, 520],
      [F.en("controls"), 540],
      [CORONA, 540],
    ])(t);
    const paulSuelo = p.recorrido([
      [F.desde, 1615],
      [F.en("controls"), 1435],
      [CORONA - 0.04, 1425],
    ])(t);
    const paulAlto = p.recorrido([
      [F.desde, 815],
      [F.en("controls"), 775],
      [CORONA - 0.04, 755],
    ])(t);

    sombra(c, paulX, paulSuelo + 6, 155 * (1 - 0.25 * sitU), 0.28);
    capaAtras(c, paulX, paulSuelo, paulAlto, {
      color: "#4a3345",
      borde: "#ffc93c",
      mira: 0.2,
      viento: 0.65,
      t,
    });

    const manoSpiceX = p.mezcla(700, 725, sitU);
    const manoSpiceY = p.mezcla(995, 1085, sitU);
    let paulRef = null;
    e.objeto(c, (g) => {
      paulRef = p.persona(g, e, {
        x: paulX,
        suelo: paulSuelo,
        alto: paulAlto,
        quien: PAUL_FREMEN,
        pose:
          sitU > 0.05
            ? ["quieto", "sentado", sitU]
            : kickU < 0.7
              ? "corre"
              : "quieto",
        cara: t > CORONA - 0.05 ? "listo" : "enfado",
        mira: 0.35,
        t,
        manoD: spiceU > 0.1 ? [manoSpiceX, manoSpiceY] : undefined,
        delante: (dc, r) => bufanda(dc, r, { color: "#4a3345", franja: "#ffc93c" }),
      });
    });

    // Espada rival en los escalones pateada volando fuera a la derecha
    if (kickU < 0.99) {
      const ex = p.mezcla(635, 1185, p.parte(kickU));
      const ey = p.mezcla(1515, 1210, p.llega(kickU)) + 150 * kickU * kickU;
      const eAng = 1.25 + kickU * 7.8;
      espadaRival(c, ex, ey, 200, { ang: eAng });
    }
    // Chispazo metálico en el impacto de la patada
    const spark = p.latido(t, PATADA + 0.08, 0.14);
    if (spark > 0.05) {
      c.save();
      c.translate(645, 1495);
      c.scale(spark * 1.4, spark * 1.4);
      e.pieza(c, (g) => p.estrella(g, 0, 0, 5, 58, 18, t * 4), "#fff3ad", { plano: true, grosor: 5 });
      c.restore();
    }

    // Frasco brillante de especia sostenido limpiamente ENCIMA de su mano derecha
    if (spiceU > 0.05 && paulRef) {
      const spPop = p.rebota(p.rango(t, F.en("controls") - 0.06, ESPECIA + 0.08));
      const jx = paulRef.manoD[0] + 6;
      const jy = paulRef.manoD[1] - 108;
      c.save();
      c.translate(jx, jy);
      c.scale(Math.max(0.01, spPop), Math.max(0.01, spPop));
      frascoEspecia(c, 0, 0, 168, t, { glow: 1.0, etiqueta: true, ang: 0.04 * Math.sin(t * 4) });
      c.restore();
    }

    // Corona imperial dorada cae desde y=530 y aterriza firme en la cabeza de Paul en «throne»
    if (crownDrop > 0 && paulRef) {
      const targetY = paulRef.cabeza[1] - paulRef.radio * 0.86;
      const cy = p.mezcla(530, targetY, p.parte(crownDrop)) - crownBounce;
      corona(c, paulRef.cabeza[0], cy, paulRef.radio * 1.15, {
        ang: (1 - p.llega(crownDrop)) * -0.18,
      });
      const glint = p.latido(t, CORONA + 0.04, 0.22);
      if (glint > 0.05) {
        c.save();
        c.translate(paulRef.cabeza[0] + 55, targetY - 50);
        c.scale(glint * 1.3, glint * 1.3);
        e.pieza(c, (g) => p.estrella(g, 0, 0, 4, 42, 10, t * 3), "#fffbe0", { plano: true, sinBorde: true });
        c.restore();
      }
    }

    polvo(c, t, { n: 22, color: "#ffe59c", y0: 540, y1: 1620, vx: 40, vy: -16, opacidad: 0.36, semilla: "trono9" });
  });
}
