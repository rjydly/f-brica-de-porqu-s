// «Never pull over under a bridge. It feels like an indestructible bunker, but it is actually a deadly trap. The narrow gap beneath the road acts like a violent wind tunnel.»
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  BRUNO,
  C,
  cieloTormenta,
  cochePerfil,
  cruzRoja,
  humo,
  lluviaTormenta,
  marcaProhibido,
  puente,
  rayasViento,
  tornado,
  vientoCinta,
} from "../comun.js";

export const empieza = "never@2";
const F2 = voz.frase(2);
const F3 = voz.frase(3);
const F4 = voz.frase(4);

export const NEVER = F2.en("never");
export const FRENA = F2.en("over");
export const BUNKER = F3.en("indestructible");
export const PERO = F3.en("but");
export const TRAMPA = F3.en("trap");
export const HUECO = F4.en("narrow");
export const ACTUA = F4.en("acts");
export const TUNEL = F4.en("tunnel");

const CALZADA_Y = 1320;
const TECHO_Y = 935;
const PASO = 740;
const LOSA_Y = TECHO_Y - 156;

const azPolvo = p.azar("polvo-puente");
const GRAVILLA = Array.from({ length: 18 }, () => ({
  x: azPolvo.entre(210, 870),
  v: azPolvo.entre(240, 420),
  r: azPolvo.entre(6, 14),
  off: azPolvo.entre(0, 1),
}));

export function pinta(c, t) {
  const camX = 540;
  const camY = p.recorrido([
    [F2.desde, 1085],
    [F2.hasta + 0.1, 1085],
    [BUNKER, 1015],
    [TRAMPA + 0.4, 1015],
    [HUECO, 1020],
    [12.37, 1020],
  ])(t);
  const zoom = p.recorrido([
    [F2.desde, 1.2],
    [F2.hasta + 0.1, 1.18],
    [BUNKER, 1.0],
    [TRAMPA + 0.4, 1.0],
    [HUECO, 0.87],
    [12.37, 0.87],
  ])(t);

  const vibraPared =
    p.rango(t, PERO + 0.15, TRAMPA) * (1 - p.rango(t, F4.desde, HUECO)) +
    0.45 * p.rango(t, ACTUA, TUNEL + 0.1);
  const golpeTrampa = p.latido(t, TRAMPA + 0.04, 0.16);
  const vientoU = p.llega(p.rango(t, ACTUA - 0.35, TUNEL - 0.1));

  p.pantalla(
    c,
    {
      x: camX + golpeTrampa * 20 * Math.sin(t * 88),
      y: camY + golpeTrampa * 12 * Math.cos(t * 72),
      zoom,
    },
    () => {
      cieloTormenta(c, t, { fuerza: 1.25 + 0.6 * vientoU });

      c.fillStyle = "#3f6239";
      c.beginPath();
      c.moveTo(-600, 1270);
      c.quadraticCurveTo(220, 1140, 540, 1185);
      c.quadraticCurveTo(880, 1120, 1680, 1270);
      c.lineTo(1680, 1600);
      c.lineTo(-600, 1600);
      c.closePath();
      c.fill();

      tornado(c, 315, 1255, 345, t, { ancho: 0.72, gira: 1.5, polvo: 0.85, opacidad: 0.92 });

      puente(c, t, {
        x: 540,
        calzadaY: CALZADA_Y,
        techoY: TECHO_Y,
        ancho: 1700,
        paso: PASO,
        vibra: vibraPared,
        cartel: true,
      });

      const bunkerA = p.visible(t, BUNKER - 0.05, F4.desde + 0.1, 0.2);
      const rojoU = p.suaviza(p.rango(t, PERO, TRAMPA));
      if (bunkerA > 0.02) {
        const colB = p.mezclaColor(e.color.principal, e.color.mal, rojoU);
        c.save();
        c.globalAlpha *= bunkerA;
        c.fillStyle = p.alfa(colB, 0.15 + 0.09 * Math.sin(t * 8));
        p.rectRedondo(c, 170, TECHO_Y, PASO, CALZADA_Y - TECHO_Y, 12);
        c.fill();
        c.strokeStyle = colB;
        c.lineWidth = 14;
        c.setLineDash([28, 18]);
        c.lineDashOffset = -t * 70;
        p.rectRedondo(c, 130, LOSA_Y - 12, PASO + 80, CALZADA_Y - LOSA_Y + 20, 18);
        c.stroke();
        c.setLineDash([]);
        c.restore();

        const escS = p.rebota(p.rango(t, BUNKER + 0.05, BUNKER + 0.35)) * (1 - p.rango(t, PERO + 0.05, PERO + 0.45));
        if (escS > 0.02) {
          c.save();
          c.translate(540, LOSA_Y - 82);
          c.scale(escS, escS);
          e.pieza(
            c,
            (g) => {
              g.beginPath();
              g.moveTo(0, -64);
              g.lineTo(54, -42);
              g.quadraticCurveTo(50, 26, 0, 62);
              g.quadraticCurveTo(-50, 26, -54, -42);
              g.closePath();
            },
            "principal",
            { grosor: 7 }
          );
          c.strokeStyle = "#ffffff";
          c.lineWidth = 11;
          c.lineCap = "round";
          c.lineJoin = "round";
          c.beginPath();
          c.moveTo(-22, 0);
          c.lineTo(-5, 18);
          c.lineTo(25, -18);
          c.stroke();
          c.restore();
        }
      }

      // El coche arranca ya dentro del encuadre frenando fuerte hacia el centro del puente
      const carX = p.entre(t, F2.desde - 0.1, F2.en("bridge") - 0.15, 290, 535, p.llega);
      const frenando = t < F2.en("bridge") - 0.05 ? 1 : 0;
      const inclinaFreno = p.latido(t, FRENA + 0.25, 0.38) * 0.055;
      if (t < F2.hasta + 0.6) {
        const largoMarca = Math.max(0, carX - 180);
        c.fillStyle = p.alfa("#1e202b", 0.55 * (1 - p.rango(t, F2.hasta, F2.hasta + 0.6)));
        c.fillRect(180, CALZADA_Y - 3, largoMarca, 9);
      }
      if (frenando || t < F2.en("bridge") + 0.45) {
        const k = p.visible(t, F2.desde, F2.en("bridge") + 0.45, 0.2);
        humo(c, carX - 185, CALZADA_Y - 18, 48 * k, { color: "#e5ecf2", opacidad: 0.65 * k, t: t * 2.5, semilla: 1 });
        humo(c, carX + 105, CALZADA_Y - 14, 34 * k, { color: "#d5dfe8", opacidad: 0.45 * k, t: t * 2.8, semilla: 4 });
      }

      const gapA = p.visible(t, HUECO - 0.05, 13, 0.25);
      if (gapA > 0.02) {
        c.save();
        c.globalAlpha *= gapA;
        c.fillStyle = p.alfa(e.color.mal, 0.14);
        c.fillRect(170, TECHO_Y, PASO, CALZADA_Y - TECHO_Y);
        for (const bx of [205, 875]) {
          e.trazo(
            c,
            (g) => {
              g.beginPath();
              g.moveTo(bx - 22, TECHO_Y + 12);
              g.lineTo(bx + 22, TECHO_Y + 12);
              g.moveTo(bx, TECHO_Y + 12);
              g.lineTo(bx, CALZADA_Y - 12);
              g.moveTo(bx - 22, CALZADA_Y - 12);
              g.lineTo(bx + 22, CALZADA_Y - 12);
            },
            { papel: "mal", grosor: 12 }
          );
        }
        c.restore();
      }

      const asomaU = p.visible(t, F2.en("under") - 0.15, F3.en("feels") + 0.15, 0.22);
      const caraBruno =
        t < BUNKER ? "susto" : t < PERO ? "contento" : t < TRAMPA ? "preocupado" : "grito";
      const miraBruno = t < F2.hasta ? -0.95 : t < PERO ? 0.25 : -0.75;

      cochePerfil(c, carX, CALZADA_Y + 2, 460, t, {
        giroRuedas: p.entre(t, F2.desde, F2.en("bridge") - 0.15, 0, 10, p.llega),
        frena: t < F3.desde ? 1 : 0.25,
        inclina: inclinaFreno,
        vibra: vibraPared * 0.9,
        faros: 1,
        direccion: 1,
        dentro: (g) => {
          if (asomaU < 0.5) {
            p.persona(g, e, {
              x: 34,
              suelo: -69,
              alto: 104,
              quien: BRUNO,
              cara: caraBruno,
              mira: miraBruno,
              t,
              sudor: t > PERO,
            });
          }
        },
        fuera: (g) => {
          if (asomaU >= 0.5) {
            p.persona(g, e, {
              x: 32 - 8 * asomaU,
              suelo: -58,
              alto: 132,
              quien: BRUNO,
              cara: "susto",
              mira: -0.95,
              t,
              sudor: true,
            });
          }
        },
      });

      const caePolvo = p.visible(t, PERO + 0.2, F4.desde + 0.2, 0.2);
      if (caePolvo > 0.02) {
        c.save();
        c.globalAlpha *= caePolvo;
        c.fillStyle = "#5c6473";
        for (const q of GRAVILLA) {
          const y = TECHO_Y + 20 + (((t * q.v + q.off * 380) % 360) + 360) % 360;
          p.circulo(c, q.x, y, q.r * 0.65);
          c.fill();
        }
        c.restore();
      }

      const cruzA = p.visible(t, TRAMPA - 0.04, F4.desde + 0.05, 0.16);
      if (cruzA > 0.02) {
        c.save();
        c.globalAlpha *= cruzA;
        cruzRoja(c, 540, 1126, 215, { u: p.rango(t, TRAMPA - 0.04, TRAMPA + 0.2) });
        c.restore();
      }

      if (vientoU > 0.02) {
        const cintas = [
          {
            pts: [[-220, 880], [20, 920], [230, 985], [540, 985], [850, 985], [1180, 945]],
            color: C.vientoLento,
            grosor: 28,
            vel: 2.3,
          },
          {
            pts: [[-240, 1030], [10, 1040], [220, 1042], [540, 1042], [860, 1042], [1200, 1035]],
            color: p.mezclaColor(C.vientoLento, C.vientoRapido, vientoU),
            grosor: 32,
            vel: 3.1,
          },
          {
            pts: [[-220, 1190], [20, 1160], [240, 1102], [540, 1098], [840, 1102], [1180, 1140]],
            color: p.mezclaColor(C.vientoLento, C.vientoFuerte, vientoU * 0.8),
            grosor: 26,
            vel: 2.8,
          },
          {
            pts: [[-200, 1285], [50, 1235], [270, 1170], [540, 1152], [820, 1168], [1160, 1225]],
            color: C.vientoRapido,
            grosor: 22,
            vel: 3.3,
          },
        ];
        for (const r of cintas) {
          vientoCinta(c, r.pts, r.grosor, t, { color: r.color, velocidad: r.vel, opacidad: vientoU });
        }
        rayasViento(c, -120, 1240, 955, 1195, t, {
          n: 10,
          velocidad: 2200,
          color: "#fffbe0",
          opacidad: 0.55 * vientoU,
          grosor: 5,
        });
      }

      lluviaTormenta(c, t, { fuerza: 0.55 + 0.4 * vientoU, viento: 0.85, opacidad: 0.22 });
    }
  );

  const negA = p.visible(t, NEVER, F2.hasta + 0.25, 0.16);
  if (negA > 0.02) {
    const s = p.rebota(p.rango(t, NEVER, NEVER + 0.24));
    c.save();
    c.globalAlpha *= negA;
    c.translate(540, 645);
    c.scale(s, s);
    e.cifra(c, 0, 0, "NEVER", { tam: 106, papel: "mal" });
    marcaProhibido(c, -260, 0, 56, { u: 1 });
    c.restore();
  }

  const bunkTxtA = p.visible(t, BUNKER + 0.05, PERO + 0.05, 0.18);
  if (bunkTxtA > 0.02) {
    c.save();
    c.globalAlpha *= bunkTxtA;
    e.cifra(c, 540, 615, "BUNKER?", { tam: 96, papel: "principal" });
    c.restore();
  }

  const trapTxtA = p.visible(t, TRAMPA - 0.04, F4.desde + 0.05, 0.16);
  if (trapTxtA > 0.02) {
    const s = p.rebota(p.rango(t, TRAMPA - 0.04, TRAMPA + 0.2));
    c.save();
    c.globalAlpha *= trapTxtA;
    c.translate(540, 615);
    c.scale(s, s);
    e.cifra(c, 0, 0, "TRAP!", { tam: 112, papel: "mal" });
    c.restore();
  }

  const gapTxtA = p.visible(t, HUECO, TUNEL - 0.15, 0.18);
  if (gapTxtA > 0.02) {
    c.save();
    c.globalAlpha *= gapTxtA;
    e.cifra(c, 540, 615, "NARROW GAP", { tam: 84, papel: "mal" });
    c.restore();
  }

  const tunTxtA = p.visible(t, TUNEL - 0.1, 13, 0.18);
  if (tunTxtA > 0.02) {
    const s = p.rebota(p.rango(t, TUNEL - 0.1, TUNEL + 0.16));
    c.save();
    c.globalAlpha *= tunTxtA;
    c.translate(540, 615);
    c.scale(s, s);
    e.cifra(c, 0, 0, "WIND TUNNEL", { tam: 86, papel: "acento" });
    c.restore();
  }
}
