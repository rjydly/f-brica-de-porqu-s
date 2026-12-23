// «Some see signs of a prophecy, so Paul takes the savior role.»
// Arrakis de noche bajo una estrella brillante de profecía: dos Fremen dudan a la izquierda,
// otros celebran a la derecha, Paul alza el puño y su sombra se vuelve gigante sobre la duna iluminada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  FREMEN, PAUL_FREMEN, bufanda, capaAtras, desiertoArrakis, polvo, sombra,
} from "../comun.js";

export const empieza = "some@8";
const F = voz.frase(8);
export const SENAL = F.en("signs");
export const PROFECIA = F.en("prophecy");
export const SALVADOR = F.en("savior");

const FREMEN_4 = {
  piel: "media", pelo: "mono", colorPelo: "#291b22",
  ropa: "#ab7842", franja: "#e3c08d", pantalon: "#523b2a", zapatos: "#33241a",
};

export function pinta(c, t) {
  const starU = p.llega(p.rango(t, SENAL - 0.15, PROFECIA + 0.25));
  const saviorU = p.suaviza(p.rango(t, F.en("paul") - 0.08, SALVADOR + 0.15));
  const shadowScale = p.entre(t, F.en("so"), SALVADOR + 0.2, 0.94, 1.52, p.suaviza);
  const camY = p.recorrido([[F.desde, 965], [PROFECIA, 960], [SALVADOR + 0.2, 945]])(t);
  const zoom = p.recorrido([[F.desde, 1.0], [PROFECIA, 1.02], [SALVADOR + 0.2, 1.05]])(t);

  p.pantalla(c, { x: 540, y: camY, zoom }, () => {
    desiertoArrakis(c, t, {
      paleta: "noche",
      soles: false,
      mesas: false,
      horizonte: 1120,
      dunaDelantera: 1470,
    });

    // Gran estrella dorada de profecía en el cielo derecho
    const sx = 805, sy = 620;
    const pulse = 1 + 0.14 * Math.sin(t * 5) + 0.18 * p.latido(t, PROFECIA, 0.2);
    const gr = c.createRadialGradient(sx, sy, 20, sx, sy, 420 * (0.65 + 0.35 * starU) * pulse);
    gr.addColorStop(0, p.alfa("#ffe87d", 0.95 * (0.5 + 0.5 * starU)));
    gr.addColorStop(0.45, p.alfa("#ffab40", 0.38 * (0.5 + 0.5 * starU)));
    gr.addColorStop(1, "rgba(255,171,64,0)");
    c.fillStyle = gr;
    p.circulo(c, sx, sy, 420 * pulse);
    c.fill();

    c.save();
    c.fillStyle = p.alfa("#ffdc78", 0.18 + 0.12 * starU);
    p.poligono(c, [[sx - 24, sy], [sx + 24, sy], [720, 1580], [220, 1580]]);
    c.fill();
    c.restore();

    c.save();
    c.translate(sx, sy);
    c.scale(pulse * (0.75 + 0.25 * starU), pulse * (0.75 + 0.25 * starU));
    e.pieza(c, (g) => p.estrella(g, 0, 0, 4, 86, 22, 0), "#ffe169", { plano: true, grosor: 6 });
    e.bola(c, 0, 0, 22, "#fffbe0", { plano: true, sinBorde: true });
    c.restore();

    // Pared/duna iluminada en dorado cálido detrás de Paul para que su SOMBRA GIGANTE resalte brutalmente
    const paredG = c.createLinearGradient(0, 680, 960, 1580);
    paredG.addColorStop(0, "#d9ae7a");
    paredG.addColorStop(0.65, "#c28c5c");
    paredG.addColorStop(1, "#8c5c4a");
    c.fillStyle = paredG;
    const dunaClip = (q) => {
      q.beginPath();
      q.moveTo(-250, 1600);
      q.lineTo(-250, 740);
      q.quadraticCurveTo(180, 690, 560, 960);
      q.quadraticCurveTo(860, 1170, 1300, 1330);
      q.lineTo(1300, 2100);
      q.lineTo(-250, 2100);
      q.closePath();
    };
    dunaClip(c);
    c.fill();
    // Contorno suave de la cresta iluminada
    c.strokeStyle = "#f2ce96";
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(-250, 740);
    c.quadraticCurveTo(180, 690, 560, 960);
    c.quadraticCurveTo(860, 1170, 1300, 1330);
    c.stroke();

    // Sombra GIGANTE proyectada hacia la izquierda sobre la duna iluminada (contraste máximo!)
    c.save();
    dunaClip(c);
    c.clip();
    c.globalAlpha = 0.72;
    c.translate(495, 1565);
    c.rotate(-0.46);
    c.scale(shadowScale, shadowScale);
    c.translate(-520, -1580);
    p.enCapa(c, (g) => {
      capaAtras(g, 520, 1580, 780, { color: "#1c1230", borde: null, mira: 1, viento: 0.7, t });
      p.persona(g, e, {
        x: 520,
        suelo: 1580,
        alto: 780,
        quien: PAUL_FREMEN,
        pose: saviorU > 0.2 ? "arriba" : "quieto",
        cara: "normal",
        mira: 1,
        t,
      });
    }, {
      despues: (g, capa) => p.tine(g, capa, "#1c1230"),
    });
    c.restore();

    // Duda (izquierda): 2 Fremen mirando escépticos
    for (const [fx, fy, fh, fq] of [
      [135, 1485, 455, FREMEN[0]],
      [270, 1495, 470, FREMEN[1]],
    ]) {
      sombra(c, fx, fy + 6, 86, 0.28);
      capaAtras(c, fx, fy, fh, { color: "#5e4332", borde: "#b58b5b", mira: 1, viento: 0.6, t: t + fx * 0.01 });
      e.objeto(c, (g) => {
        p.persona(g, e, {
          x: fx,
          suelo: fy,
          alto: fh,
          quien: fq,
          pose: "piensa",
          cara: "duda",
          mira: 1,
          t: t + fx * 0.01,
          delante: (dc, r) => bufanda(dc, r, { color: "#73513a", franja: "#bd9566" }),
        });
      });
    }

    // Asombro (derecha): 2 Fremen celebrando y señalando a la estrella y a Paul
    for (const [fx, fy, fh, fq, pose] of [
      [785, 1485, 475, FREMEN[2], "senala"],
      [915, 1495, 460, FREMEN_4, "arriba"],
    ]) {
      sombra(c, fx, fy + 6, 88, 0.28);
      capaAtras(c, fx, fy, fh, { color: "#78533a", borde: "#cfa06a", mira: -1, viento: 0.9, t: t + fx * 0.01 });
      e.objeto(c, (g) => {
        p.persona(g, e, {
          x: fx,
          suelo: fy,
          alto: fh,
          quien: fq,
          pose,
          cara: t > PROFECIA ? "feliz" : "susto",
          mira: -0.7,
          miraY: -0.45,
          t: t + fx * 0.01,
          delante: (dc, r) => bufanda(dc, r, { color: "#8c6240", franja: "#dbaf79" }),
        });
      });
    }

    // Paul primer plano centro: se yergue y alza el puño como salvador en «savior»
    sombra(c, 530, 1592, 165, 0.34);
    capaAtras(c, 530, 1585, 865, { color: "#b5854b", borde: "#e5c592", mira: 1, viento: 1.1, t });
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 530,
        suelo: 1585,
        alto: 865,
        quien: PAUL_FREMEN,
        pose: saviorU > 0.1 ? ["quieto", "arriba", saviorU] : "quieto",
        cara: t > F.en("paul") ? "listo" : "duda",
        mira: saviorU > 0.3 ? 0.25 : 0.75,
        miraY: saviorU > 0.3 ? -0.1 : -0.55,
        t,
        delante: (dc, r) => bufanda(dc, r, { color: "#b5854b", franja: "#e5c592" }),
      });
    });

    if (saviorU > 0.7) {
      const sp = p.latido(t, SALVADOR, 0.25);
      if (sp > 0.05) {
        c.save();
        c.translate(685, 1020);
        c.scale(sp * 1.2, sp * 1.2);
        e.pieza(c, (g) => p.estrella(g, 0, 0, 4, 48, 12, t * 2), "#ffe985", { plano: true, sinBorde: true });
        c.restore();
      }
    }

    polvo(c, t, { n: 26, color: "#ffd88f", y0: 560, y1: 1680, vx: 70, vy: -18, opacidad: 0.42, semilla: "noche8" });
  });
}
