// «The emperor betrays Paul, and a rival house takes Arrakis.»
// Arrakis al atardecer: el emperador desde el acantilado señala a Paul; dos guerreros negros
// corren, derriban a Paul, le arrebatan la bandera azul y alzan la rival en lo alto mientras Paul huye a la cueva.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  EMPERADOR, PAUL, RIVAL, armaduraRival, bandera, capaAtras,
  desiertoArrakis, polvo, sombra,
} from "../comun.js";

export const empieza = "the@6";
const F = voz.frase(6);
export const TRAICION = F.en("betrays");
export const GOLPE_PAUL = F.en("paul");
export const TOMA = F.en("takes");

export function pinta(c, t) {
  const golpe = 18 * p.latido(t, GOLPE_PAUL, 0.13);
  const camX = p.recorrido([[F.desde, 520], [TRAICION, 535], [TOMA, 560], [18.1, 550]])(t);

  p.pantalla(c, { x: camX + golpe * Math.sin(t * 90), y: 960 + golpe * 0.4 * Math.cos(t * 82), zoom: 1.0 }, () => {
    desiertoArrakis(c, t, {
      paleta: "tarde",
      soles: false,
      mesas: false,
      horizonte: 1125,
      dunaDelantera: 1475,
    });

    // Acantilado rocoso escalonado a la izquierda donde manda el Emperador
    e.objeto(c, (g) => {
      e.pieza(g, (q) => p.poligonoRedondo(q, [
        [-80, 1055], [300, 1055], [335, 1110], [310, 1300], [355, 1590], [-80, 1590],
      ], 16), "#7a3b30", { grosor: 8, sombraEn: 18 });
      g.fillStyle = "#5c2725";
      p.poligono(g, [[195, 1060], [300, 1060], [330, 1120], [300, 1320], [345, 1585], [175, 1585]]);
      g.fill();
      g.strokeStyle = "#9c513a";
      g.lineWidth = 8;
      g.beginPath();
      g.moveTo(0, 1190); g.lineTo(245, 1190);
      g.moveTo(-20, 1360); g.lineTo(230, 1360);
      g.stroke();
    });

    // Emperador en lo alto del acantilado
    sombra(c, 155, 1060, 86, 0.28);
    capaAtras(c, 155, 1055, 430, { color: "#611b3b", borde: "#ffc93c", mira: 1, viento: 1.2, t });
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 155,
        suelo: 1055,
        alto: 430,
        quien: EMPERADOR,
        pose: t > TRAICION - 0.15 ? "senala" : "jarras",
        cara: "enfado",
        mira: 1,
        miraY: 0.35,
        t,
      });
    });

    // Roca de fondo de la cueva a la derecha
    c.fillStyle = "#592826";
    p.poligonoRedondo(c, [[855, 960], [1160, 910], [1180, 1620], [835, 1620]], 28);
    c.fill();
    c.fillStyle = "#1d0f18";
    c.beginPath();
    c.moveTo(885, 1600);
    c.lineTo(885, 1185);
    c.quadraticCurveTo(960, 1020, 1130, 1055);
    c.lineTo(1140, 1600);
    c.closePath();
    c.fill();

    // Paul: empieza centro-der, recibe el empujón en «Paul» y huye a la cueva derecha
    const caeU = p.rango(t, GOLPE_PAUL - 0.08, GOLPE_PAUL + 0.35);
    const huyeU = p.rango(t, F.en("rival") - 0.1, F.en("arrakis") + 0.3);
    const paulX = p.recorrido([
      [F.desde, 710],
      [GOLPE_PAUL - 0.05, 710],
      [GOLPE_PAUL + 0.32, 795],
      [F.en("rival"), 820],
      [F.en("arrakis") + 0.35, 1025],
    ])(t);
    const paulOpa = 1 - p.rango(t, F.en("arrakis") + 0.1, F.en("arrakis") + 0.42);
    if (paulOpa > 0.02) {
      sombra(c, Math.min(930, paulX), 1592, 138 * paulOpa);
      c.save();
      c.beginPath();
      c.rect(-200, 0, 1195, 1920);
      c.clip();
      e.objeto(c, (g) => {
        p.persona(g, e, {
          x: paulX,
          suelo: 1585 + 22 * Math.sin(caeU * Math.PI) * (1 - huyeU),
          alto: 735,
          quien: PAUL,
          pose:
            huyeU > 0.12
              ? "corre"
              : caeU > 0.05
                ? ["quieto", "cae", Math.min(1, caeU)]
                : "quieto",
          cara: t > GOLPE_PAUL - 0.12 ? "grito" : "susto",
          mira: huyeU > 0.12 ? 1 : -1,
          t,
          sudor: true,
        });
      }, { opacidad: paulOpa });
      c.restore();
    }

    // Dintel delantero rocoso de la cueva
    e.pieza(c, (q) => p.poligonoRedondo(q, [[975, 920], [1180, 910], [1180, 1650], [995, 1650], [1020, 1190]], 20), "#6e3129", { grosor: 8, sombraEn: 14 });

    // Bandera rival negra/roja muy ALTA: ondea en pleno cielo despejado ENCIMA de los guerreros
    const rivalFlagU = p.rebota(p.rango(t, TOMA - 0.08, TOMA + 0.25));
    if (rivalFlagU > 0.02) {
      c.save();
      c.translate(415, 1560);
      c.scale(1, Math.max(0.01, rivalFlagU));
      bandera(c, 0, 0, 910, t, { ang: 0.04, color: "#282c38", emblema: "#ff4d3d", lado: 1 });
      c.restore();
    }

    // Dos guerreros rivales negros corriendo y empujando
    const rushU = p.llega(p.rango(t, TRAICION - 0.1, GOLPE_PAUL + 0.12));
    const w2x = p.mezcla(335, 425, rushU);
    const w1x = p.mezcla(455, 605, rushU);

    sombra(c, w2x, 1555, 125);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: w2x,
        suelo: 1550,
        alto: 625,
        quien: RIVAL,
        pose: t > TOMA - 0.08 ? "arriba" : "corre",
        cara: "enfado",
        mira: 1,
        t: t + 0.4,
        delante: (dc, r) => armaduraRival(dc, r),
      });
    });

    // Bandera azul Atreides: arrancada e inclinada hacia la derecha en primer plano (se ve clarísimo!)
    const agarraU = p.llega(p.rango(t, TOMA - 0.25, TOMA + 0.22));
    const flagX = p.mezcla(725, 695, agarraU);
    const flagY = p.mezcla(1585, 1345, agarraU);
    const flagAng = p.mezcla(0.02, 0.56, agarraU);
    sombra(c, w1x, 1590, 132);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: w1x,
        suelo: 1585,
        alto: 665,
        quien: RIVAL,
        pose: t > TOMA - 0.15 ? "saluda" : rushU > 0.6 ? "empuja" : "corre",
        cara: "enfado",
        mira: 1,
        t,
        manoD: t > TOMA - 0.15 ? [flagX - 6, flagY - 35] : undefined,
        delante: (dc, r) => armaduraRival(dc, r),
      });
    });
    // Dibujada DESPUÉS del guerrero 1 para que se vea cómo la arrebata e inclina
    bandera(c, flagX, flagY, 645, t, { ang: flagAng, color: "#35508f", emblema: "#ffc93c", lado: 1 });

    const dust = p.rango(t, GOLPE_PAUL - 0.04, GOLPE_PAUL + 0.55);
    if (dust > 0 && dust < 1) {
      c.save();
      c.fillStyle = p.alfa("#ffb885", 0.72 * (1 - dust));
      for (const [dx, dy, r] of [[-40, -10, 42], [20, -35, 52], [75, 5, 36]]) {
        p.circulo(c, 695 + dx + dx * dust, 1520 + dy - dust * 30, Math.max(8, r * (1 - dust * 0.35)));
        c.fill();
      }
      c.restore();
    }

    polvo(c, t, { n: 26, color: "#ffbf80", y0: 620, y1: 1680, vx: 165, vy: -8, opacidad: 0.42, semilla: "tarde6" });
  });
}
