// «In movie 2, Paul teams up with the Fremen desert tribe.»
// Día despejado brillante en Arrakis con «MOVIE 2»: Paul llega cansado corriendo hacia los Fremen
// y Chani le coloca sobre los hombros una capa arena igual a la suya.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  CHANI, FREMEN, PAUL, PAUL_FREMEN, bufanda, capaAtras, cartel,
  desiertoArrakis, polvo, sombra,
} from "../comun.js";

export const empieza = "in@7";
const F = voz.frase(7);
export const CARTEL = F.en("movie");
export const CAPA = F.en("fremen");
export const FIN_CAPA = F.en("tribe");

export function pinta(c, t) {
  const zoom = p.recorrido([[F.desde, 1.0], [CAPA, 1.04], [20.9, 1.07]])(t);
  const camX = p.recorrido([[F.desde, 540], [CAPA, 535], [20.9, 535]])(t);

  p.pantalla(c, { x: camX, y: 970, zoom }, () => {
    desiertoArrakis(c, t, {
      paleta: "brillo",
      soles: true,
      mesas: false,
      horizonte: 1110,
      dunaDelantera: 1465,
      solX: 255,
      solY: 640,
    });

    for (const [fx, fy, fh, fq, pose] of [
      [585, 1435, 585, FREMEN[0], "saluda"],
      [885, 1445, 610, FREMEN[2], "arriba"],
    ]) {
      sombra(c, fx, fy + 6, 108, 0.2);
      capaAtras(c, fx, fy, fh, { color: fq.ropa, borde: fq.franja, mira: -1, viento: 0.9, t: t + fx * 0.01 });
      e.objeto(c, (g) => {
        p.persona(g, e, {
          x: fx,
          suelo: fy,
          alto: fh,
          quien: fq,
          pose,
          cara: t > CAPA ? "feliz" : "contento",
          mira: -1,
          t: t + fx * 0.01,
          delante: (dc, r) => bufanda(dc, r, { color: fq.ropa, franja: fq.franja }),
        });
      });
    }

    const correU = p.llega(p.rango(t, F.desde, F.en("teams") + 0.16));
    const paulX = p.mezcla(145, 385, correU);
    const capaU = p.suaviza(p.rango(t, CAPA - 0.14, CAPA + 0.28));
    const yaPuesta = capaU > 0.55;

    const chaniStep = p.suaviza(p.rango(t, F.en("with") - 0.1, CAPA + 0.08));
    const chaniX = p.mezcla(725, 615, chaniStep);

    sombra(c, paulX, 1592, 165);
    if (capaU > 0.05) {
      capaAtras(c, paulX, 1585, 865, {
        color: "#b5854b",
        borde: "#e5c592",
        mira: 1,
        viento: 0.85,
        t,
        opacidad: p.rango(capaU, 0.35, 0.9),
      });
    }
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: paulX,
        suelo: 1585,
        alto: 865,
        quien: yaPuesta ? PAUL_FREMEN : PAUL,
        pose: correU < 0.9 ? "corre" : yaPuesta ? "quieto" : "empuja",
        cara: yaPuesta ? "feliz" : "preocupado",
        mira: 1,
        t,
        sudor: !yaPuesta,
        delante: yaPuesta
          ? (dc, r) => bufanda(dc, r, { color: "#b5854b", franja: "#e5c592" })
          : undefined,
      });
    });

    sombra(c, chaniX, 1592, 165);
    capaAtras(c, chaniX, 1585, 860, { color: CHANI.ropa, borde: CHANI.franja, mira: -1, viento: 0.95, t: t + 0.6 });
    let chaniRef = null;
    e.objeto(c, (g) => {
      chaniRef = p.persona(g, e, {
        x: chaniX,
        suelo: 1585,
        alto: 860,
        quien: CHANI,
        pose: capaU > 0.02 && capaU < 0.92 ? "empuja" : yaPuesta ? "saluda" : "quieto",
        cara: "feliz",
        mira: -1,
        t: t + 0.5,
        manoI: capaU > 0.02 && capaU < 0.92 ? [p.mezcla(530, paulX + 35, capaU), p.mezcla(1215, 1145, capaU)] : undefined,
        delante: (dc, r) => bufanda(dc, r, { color: CHANI.ropa, franja: CHANI.franja }),
      });
    });

    if (capaU > 0.02 && capaU < 0.92) {
      const mx = p.mezcla(chaniRef ? chaniRef.manoI[0] - 25 : 540, paulX, capaU);
      const my = p.mezcla(1220, 1160, capaU) - Math.sin(capaU * Math.PI) * 95;
      const cw = p.mezcla(140, 290, capaU);
      const ch = p.mezcla(100, 165, capaU);
      e.objeto(c, (g) => {
        e.pieza(g, (q) => {
          q.beginPath();
          q.moveTo(mx - cw * 0.45, my - ch * 0.3);
          q.quadraticCurveTo(mx, my - ch * 0.65, mx + cw * 0.45, my - ch * 0.3);
          q.lineTo(mx + cw * 0.56, my + ch * 0.55);
          q.quadraticCurveTo(mx, my + ch * 0.85, mx - cw * 0.56, my + ch * 0.55);
          q.closePath();
        }, "#b5854b", { grosor: 7, sombraEn: 10 });
      }, { opacidad: 1 - p.rango(capaU, 0.72, 0.92) });
    }

    polvo(c, t, { n: 24, color: "#fff2c2", y0: 600, y1: 1680, vx: 110, vy: -10, opacidad: 0.42, semilla: "fremen7" });
  });

  const cs = p.rebota(p.rango(t, CARTEL - 0.04, CARTEL + 0.22));
  if (cs > 0.02) {
    c.save();
    c.translate(220, 595);
    c.scale(cs, cs);
    cartel(c, 0, 0, "MOVIE 2", { papel: "claro", tam: 54 });
    c.restore();
  }
}
