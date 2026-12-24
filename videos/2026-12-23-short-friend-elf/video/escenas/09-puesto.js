// «It looks like holiday decor, but it fits their head like a glove.»
// Primer plano de Toby sobre rayos (1 de 2 fondos de rayos del vídeo): menta -> oro brillante al encajarse el gorro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TOBY, destello, gorroElfo } from "../comun.js";

export const empieza = "it@10";
const F = voz.frase(10);
export const HOLIDAY = F.en("holiday");
export const FITS = F.en("fits");
export const HEAD = F.en("head");
export const GLOVE = F.en("glove");

function ramitaAcebo(c, x, y, s, ang, opacidad = 1) {
  if (opacidad <= 0.01) return;
  c.save();
  c.globalAlpha *= opacidad;
  c.translate(x, y);
  c.rotate(ang);
  c.scale(s, s);
  for (const [dx, dy, a] of [[-46, -10, -0.45], [46, -10, 0.45], [0, -48, 0]]) {
    c.save();
    c.translate(dx * 0.4, dy * 0.4);
    c.rotate(a);
    e.pieza(c, (g) => p.ovalo(g, 0, -28, 22, 42), "#1f8f5c", { grosor: 6, sombraEn: 6 });
    c.restore();
  }
  for (const [bx, by] of [[-14, 4], [14, 4], [0, -14]]) {
    e.pieza(c, (g) => p.circulo(g, bx, by, 14), "#ff3b4e", { grosor: 5, plano: true });
    p.circulo(c, bx - 4, by - 4, 4);
    c.fillStyle = "rgba(255,255,255,0.85)";
    c.fill();
  }
  c.restore();
}

export function pinta(c, t) {
  const fitU = p.llega(p.rango(t, FITS - 0.14, FITS + 0.16));
  const oro = p.suaviza(p.rango(t, FITS - 0.05, FITS + 0.35));
  const bounce = p.latido(t, FITS + 0.08, 0.11);
  const gloveB = p.latido(t, GLOVE + 0.04, 0.12);

  // Fondo de rayos: verde menta festivo -> oro triunfal al encajarse el gorro
  e.fondo(c, {
    rayos: t * 0.85,
    color: p.mezclaColor("#2db87d", "#f5a623", oro),
    color2: p.mezclaColor("#45cf94", "#ffc93c", oro),
  });

  // Adornos flotantes de temporada (ramitas de acebo y bolas) mientras dice «holiday decor»
  const decorOp = 1 - p.rango(t, FITS - 0.08, FITS + 0.25);
  if (decorOp > 0.01) {
    const bob = 12 * Math.sin(t * 3.4);
    ramitaAcebo(c, 155, 1185 + bob, 1.35, -0.35 + 0.05 * Math.sin(t * 2.5), decorOp);
    ramitaAcebo(c, 925, 1165 - bob, 1.25, 0.35 - 0.05 * Math.cos(t * 2.5), decorOp);
    // Bolas navideñas pequeñas balanceándose
    for (const [bx, by, col] of [[195, 760, "#ff5c5c"], [885, 785, "#ffc93c"]]) {
      c.save();
      c.globalAlpha *= decorOp;
      c.strokeStyle = "#ffffff";
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(bx, 500);
      c.lineTo(bx, by - 46);
      c.stroke();
      e.pieza(c, (g) => p.circulo(g, bx, by + Math.sin(t * 3 + bx) * 8, 42), col, { grosor: 6, sombraEn: 8 });
      c.restore();
    }
  }

  // Onda dorada al ajustarse el gorro como un guante
  const ring = p.rango(t, FITS, FITS + 0.52);
  if (ring > 0 && ring < 1) {
    c.save();
    c.globalAlpha = 1 - ring;
    c.strokeStyle = "#fff8b8";
    c.lineWidth = Math.max(4, 24 * (1 - ring));
    p.circulo(c, 500, 1020, 210 + ring * 340);
    c.stroke();
    c.restore();
  }

  const zoom = 1 + 0.045 * bounce + 0.025 * gloveB;
  const pomponRebote = 0.24 * Math.sin(p.rango(t, FITS, FITS + 0.55) * Math.PI * 3) * (1 - p.rango(t, FITS, FITS + 0.55)) + 0.18 * gloveB;
  const bajaMano = p.suaviza(p.rango(t, FITS + 0.18, HEAD + 0.25));

  p.pantalla(c, { x: 540, y: 980, zoom }, () => {
    const manoHold = [805, 1300 + 10 * Math.sin(t * 4.5)];
    const manoArc = [
      p.mezcla(805, 680, fitU),
      p.mezcla(1300, 1140, fitU) - 115 * Math.sin(fitU * Math.PI),
    ];
    const manoD = bajaMano < 0.02 ? manoArc : undefined;

    e.objeto(c, (g) => {
      const r = p.persona(g, e, {
        x: 500,
        suelo: 2080,
        alto: 1180,
        quien: TOBY,
        pose: bajaMano > 0.1 ? ["quieto", "jarras", bajaMano] : "quieto",
        cara: t < FITS - 0.04 ? "duda" : t < GLOVE - 0.15 ? "listo" : "feliz",
        mira: p.mezcla(0.75, 0, fitU),
        miraY: p.mezcla(0.18, 0, fitU),
        giro: -0.04 * oro + 0.025 * Math.sin(t * 3.5) * oro * (1 - p.rango(t, 35.35, 35.6)),
        manoD,
        delante: (g2, rr) => {
          // El MISMO gorro verde viaja en un arco limpio de su mano a su cabeza (sin duplicarse)
          const R = rr.radio;
          const arc = Math.sin(fitU * Math.PI);
          const hx = p.mezcla(manoHold[0] - 8, rr.cabeza[0], fitU);
          const hy = p.mezcla(manoHold[1] + 20, rr.cabeza[1] - R * 0.52, fitU) - 140 * arc;
          const hw = p.mezcla(390, R * 2.28, fitU);
          const hang = p.mezcla(0.24, -0.05, fitU);
          const hdobla = p.mezcla(0.55, 0.85, fitU) + 0.08 * arc;
          gorroElfo(g2, hx, hy, hw, {
            ang: hang,
            dobla: hdobla,
            pompon: pomponRebote,
            t,
          });
        },
        t,
      });

      // Destello guiño/chispazo dorado cuando queda encajado
      if (t > FITS + 0.05) {
        const dp = 1 - p.rango(t, 35.35, 35.6) * 0.3;
        destello(g, r.cabeza[0] - r.radio * 0.88, r.cabeza[1] - r.radio * 1.15, 42 * oro * dp, "#fff8b8", t * 1.3, oro);
        destello(g, r.cabeza[0] + r.radio * 1.38, r.cabeza[1] - r.radio * 1.85, 36 * oro * dp, "#ffffff", -t * 1.1, oro);
        destello(g, r.cabeza[0] + r.radio * 0.92, r.cabeza[1] - r.radio * 0.12, 32 * gloveB + 18 * oro * dp, "#fff8b8", t * 1.6, oro);
      }
    });
  });

  // Placa breve «FITS!» en «glove»
  if (t > GLOVE - 0.08) {
    const s = p.rebota(p.rango(t, GLOVE - 0.08, GLOVE + 0.18));
    c.save();
    c.translate(540, 1520);
    c.scale(s, s);
    e.cifra(c, 0, 0, "FITS!", { tam: 96, papel: "claro" });
    c.restore();
  }
}
