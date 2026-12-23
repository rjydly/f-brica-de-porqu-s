// «Movie 1 drops Paul Atreides on the desert planet Arrakis.»
// Arrakis de día bajo dos soles con el cartel MOVIE 1: Paul cae en perspectiva desde lejos (bajo los subtítulos)
// hasta aterrizar en la duna y detrás emerge la silueta colosal de un gusano de arena.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  PAUL, cartel, desiertoArrakis, gusano, polvo, sombra,
} from "../comun.js";

export const empieza = "movie@4";
const F = voz.frase(4);
export const CARTEL = F.en("movie");
export const CAE = F.en("drops");
export const ATERRIZA = F.en("on");
export const GUSANO = F.en("planet") - 0.15;

export function pinta(c, t) {
  const landShake = 18 * p.latido(t, ATERRIZA + 0.04, 0.12) + 16 * p.latido(t, GUSANO + 0.35, 0.22);
  const camY = p.recorrido([[F.desde, 955], [CAE, 955], [ATERRIZA + 0.25, 975], [11.6, 970]])(t);
  const zoom = p.recorrido([[F.desde, 1.0], [ATERRIZA, 1.02], [11.55, 1.05]])(t);

  p.pantalla(c, { x: 540 + landShake * Math.sin(t * 88), y: camY + landShake * 0.5 * Math.cos(t * 76), zoom }, () => {
    desiertoArrakis(c, t, {
      paleta: "dia",
      soles: true,
      mesas: true,
      horizonte: 1090,
      dunaDelantera: 1455,
      solX: 835,
      solY: 615,
    });

    const temblor = 0.35 + 0.65 * p.rango(t, GUSANO - 0.4, GUSANO + 0.3);
    c.save();
    for (let i = 0; i < 3; i++) {
      const rr = ((t * 0.9 + i / 3) % 1);
      c.strokeStyle = p.alfa("#a65424", 0.5 * temblor * (1 - rr));
      c.lineWidth = 7;
      p.ovalo(c, 755, 1270, 80 + rr * 220, 18 + rr * 42);
      c.stroke();
    }
    c.restore();

    const uW = p.llega(p.rango(t, GUSANO, F.en("arrakis") + 0.25));
    if (uW > 0.01) {
      const wormY = p.mezcla(1490, 865, uW) + Math.sin(t * 5) * 6 * uW;
      c.save();
      c.beginPath();
      c.rect(-200, 0, 1500, 1295);
      c.clip();
      gusano(c, 755, wormY, 174, t, {
        cuerpoAlto: 540,
        curva: 45,
        abre: 0.65 + 0.3 * Math.sin(t * 6.5),
        silueta: true,
      });
      c.restore();
    }

    c.fillStyle = "#f2a44c";
    c.beginPath();
    c.moveTo(-400, 1345);
    c.quadraticCurveTo(260, 1390, 620, 1280);
    c.quadraticCurveTo(860, 1225, 1480, 1330);
    c.lineTo(1480, 2300);
    c.lineTo(-400, 2300);
    c.closePath();
    c.fill();
    c.fillStyle = "#cc7d33";
    c.beginPath();
    c.moveTo(-400, 1470);
    c.quadraticCurveTo(240, 1410, 740, 1480);
    c.quadraticCurveTo(1060, 1520, 1480, 1445);
    c.lineTo(1480, 2300);
    c.lineTo(-400, 2300);
    c.closePath();
    c.fill();

    if (uW > 0.05) {
      const pBurst = p.rango(t, GUSANO, GUSANO + 0.85);
      c.save();
      for (let i = 0; i < 8; i++) {
        const ang = -Math.PI + 0.25 + (i / 7) * (Math.PI - 0.5);
        const dist = 70 + 185 * pBurst;
        const px = 755 + Math.cos(ang) * dist;
        const py = 1265 + Math.sin(ang) * dist * 0.55;
        p.circulo(c, px, py, Math.max(8, (54 - i * 2) * (1 - pBurst * 0.35)));
        c.fillStyle = p.alfa("#e8a258", 0.72 * (1 - pBurst * 0.4));
        c.fill();
      }
      c.restore();
    }

    // Paul cae acercándose desde el fondo siempre POR DEBAJO de los subtítulos (head top >= 630)
    const cae = p.rango(t, F.desde, ATERRIZA);
    const pAlto = p.mezcla(450, 865, p.suaviza(cae));
    const py = p.mezcla(1110, 1580, p.parte(cae));
    const squash = p.latido(t, ATERRIZA + 0.05, 0.14);
    const sombraK = p.entre(t, F.desde, ATERRIZA, 0.22, 1, p.parte);
    sombra(c, 355, 1590, 170 * sombraK, 0.26 * sombraK);

    if (cae < 0.94) {
      c.save();
      c.strokeStyle = p.alfa("#fff2cf", 0.72);
      c.lineWidth = 7;
      c.lineCap = "round";
      for (const lx of [285, 355, 425]) {
        const lyTop = Math.max(585, py - pAlto - 110);
        c.beginPath();
        c.moveTo(lx, lyTop);
        c.lineTo(lx, lyTop + 95);
        c.stroke();
      }
      c.restore();
    }

    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 355,
        suelo: py + 16 * squash,
        alto: pAlto - 48 * squash,
        quien: PAUL,
        pose:
          t < ATERRIZA
            ? "cae"
            : t < ATERRIZA + 0.36
              ? ["agachado", "quieto", p.rango(t, ATERRIZA + 0.08, ATERRIZA + 0.36)]
              : "quieto",
        cara: t > GUSANO + 0.15 ? "susto" : "preocupado",
        mira: t > GUSANO ? 1 : 0.2,
        miraY: t > GUSANO ? -0.2 : 0.2,
        t,
        sudor: t > GUSANO + 0.1,
      });
    });

    const landDust = p.rango(t, ATERRIZA - 0.02, ATERRIZA + 0.65);
    if (landDust > 0 && landDust < 1) {
      c.save();
      c.fillStyle = p.alfa("#f7cb88", 0.78 * (1 - landDust));
      for (const side of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const dx = side * (65 + landDust * 165 + i * 32);
          const dy = 1565 - landDust * (28 + i * 16);
          p.circulo(c, 355 + dx, dy, Math.max(8, (46 + i * 10) * (1 - landDust * 0.4)));
          c.fill();
        }
      }
      c.restore();
    }

    polvo(c, t, { n: 28, color: "#ffe7b3", y0: 560, y1: 1700, vx: 145, vy: -10, opacidad: 0.42, semilla: "arrakis1" });
  });

  // Cartel «MOVIE 1» nítido en la esquina superior izquierda bajo subtítulos
  const cs = p.rebota(p.rango(t, CARTEL - 0.04, CARTEL + 0.22));
  if (cs > 0.02) {
    c.save();
    c.translate(215, 595);
    c.scale(cs, cs);
    cartel(c, 0, 0, "MOVIE 1", { papel: "claro", tam: 54 });
    c.restore();
  }
}
