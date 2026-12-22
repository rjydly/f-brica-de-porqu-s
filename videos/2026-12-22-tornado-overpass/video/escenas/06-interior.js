// «If no sturdy building is near, keep your seat belt buckled. Duck below the windows and cover your head with a thick coat.»
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  BRUNO,
  C,
  cieloTormenta,
  escombro,
  lluviaTormenta,
  marcaProhibido,
  rayasViento,
} from "../comun.js";

export const empieza = "if@8";
const F8 = voz.frase(8);
const F9 = voz.frase(9);

export const EDIFICIO = F8.en("building");
export const CINTURON = F8.en("keep");
export const CLICK = F8.en("buckled");
export const AGACHA = F9.en("duck");
export const VENTANA = F9.en("windows");
export const CUBRE = F9.en("cover");
export const ABRIGO = F9.en("coat");

// Parka gruesa acolchada con capucha de pelo, mangas y cremallera envolviendo la cabeza y hombros de Bruno.
function parkaSobreCabeza(c, x, y, esc = 1) {
  c.save();
  c.translate(x, y);
  c.scale(esc, esc);

  // Mangas gruesas acolchadas dobladas abrazando los lados
  for (const sgn of [-1, 1]) {
    c.save();
    c.scale(sgn, 1);
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        g.moveTo(118, -32);
        g.quadraticCurveTo(238, -22, 248, 128);
        g.lineTo(222, 265);
        g.quadraticCurveTo(170, 290, 145, 250);
        g.lineTo(132, 130);
        g.closePath();
      },
      [C.abrigo, C.abrigoSombra],
      { grosor: 9, sombraEn: 18 }
    );
    // Puño oscuro y costuras acolchadas en la manga
    e.caja(c, 145, 232, 82, 34, 12, "#9c5c10", { grosor: 7, plano: true });
    c.strokeStyle = p.alfa(e.color.contorno, 0.42);
    c.lineWidth = 6;
    c.lineCap = "round";
    for (const yy of [50, 120, 185]) {
      c.beginPath();
      c.moveTo(148, yy);
      c.lineTo(232, yy + 14);
      c.stroke();
    }
    c.restore();
  }

  // Cuerpo principal acolchado con hueco arriba donde se ve el rostro de Bruno bajo la capucha
  const cuerpo = (g) => {
    g.beginPath();
    g.moveTo(-165, 295);
    g.lineTo(-182, 20);
    g.quadraticCurveTo(-180, -148, -68, -205);
    g.quadraticCurveTo(0, -228, 68, -205);
    g.quadraticCurveTo(180, -148, 182, 20);
    g.lineTo(165, 295);
    g.closePath();
  };
  e.pieza(c, cuerpo, [C.abrigo, C.abrigoSombra], { grosor: 9, sombraEn: 22 });

  // Solapas laterales y costuras horizontales suaves (acolchado)
  c.save();
  cuerpo(c);
  c.clip();
  c.strokeStyle = p.alfa(e.color.contorno, 0.35);
  c.lineWidth = 6;
  for (const yy of [125, 195, 255]) {
    c.beginPath();
    c.moveTo(-190, yy);
    c.quadraticCurveTo(0, yy + 14, 190, yy);
    c.stroke();
  }
  c.restore();

  // Solapa y cremallera metálica + bolsillos frontales bajos para que se lea como abrigo al instante
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 9;
  c.beginPath();
  c.moveTo(0, 72);
  c.lineTo(0, 292);
  c.stroke();
  for (const yy of [118, 178, 238]) {
    e.bola(c, 0, yy, 9, "metal", { grosor: 4, plano: true });
  }
  for (const sgn of [-1, 1]) {
    e.caja(c, sgn > 0 ? 46 : -128, 186, 82, 58, 12, C.abrigoSombra, { grosor: 6, plano: true });
    c.fillStyle = "#b86b0f";
    c.fillRect(sgn > 0 ? 46 : -128, 186, 82, 16);
  }

  // Borde mullido crema de la capucha rodeando el hueco de la cara
  const hueco = (g) => p.ovalo(g, 0, -48, 124, 114);
  c.save();
  p.ovalo(c, 0, -48, 146, 134);
  c.lineWidth = 14;
  c.strokeStyle = e.color.contorno;
  c.stroke();
  c.fillStyle = C.capucha;
  c.fill();
  c.restore();

  // Fondo interior de la capucha + rostro visible de Bruno apretando los ojos
  c.save();
  hueco(c);
  c.fillStyle = "#5c3b1c";
  c.fill();
  c.clip();
  p.persona(c, e, {
    x: 0,
    suelo: 268,
    alto: 418,
    quien: BRUNO,
    cara: "dolor",
    mira: 0,
    miraY: 0.1,
    t: 0.2,
    sudor: true,
  });
  c.restore();
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 8;
  hueco(c);
  c.stroke();

  // Manos de Bruno sujetando el borde crema de la capucha
  for (const sgn of [-1, 1]) {
    c.save();
    c.fillStyle = "#f2b88d";
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 7;
    p.mano(c, sgn * 124, 62, 102, sgn * -0.45, { dobla: 0.85, izquierda: sgn < 0 });
    c.fill();
    c.stroke();
    c.restore();
  }

  c.restore();
}

export function pinta(c, t) {
  const beltU = p.suaviza(p.rango(t, CINTURON - 0.05, CLICK));
  const clickK = p.latido(t, CLICK + 0.03, 0.15);
  const duckU = p.suaviza(p.rango(t, AGACHA - 0.05, VENTANA + 0.05));
  const coatU = p.llega(p.rango(t, CUBRE - 0.05, ABRIGO + 0.05));

  const camY = p.recorrido([
    [F8.desde, 960],
    [F8.hasta, 960],
    [VENTANA + 0.1, 1045],
    [ABRIGO, 1055],
    [30.11, 1055],
  ])(t);
  const zoom = p.recorrido([
    [F8.desde, 1.0],
    [CLICK, 1.03],
    [VENTANA + 0.1, 1.06],
    [30.11, 1.06],
  ])(t);

  p.pantalla(
    c,
    {
      x: 540 + clickK * 10 * Math.sin(t * 85),
      y: camY + clickK * 7 * Math.cos(t * 72),
      zoom,
    },
    () => {
      c.fillStyle = "#262b3b";
      c.fillRect(-200, -200, 1500, 2400);

      // Ventanilla lateral amplia (mundo exterior tormentoso sin edificios)
      const winPath = (g) => p.rectRedondo(g, 82, 520, 916, 436, 36);
      c.save();
      winPath(c);
      c.clip();
      cieloTormenta(c, t, { fuerza: 2.1 });
      c.fillStyle = "#41683b";
      c.fillRect(40, 815, 1000, 220);
      c.fillStyle = "#355730";
      c.beginPath();
      c.moveTo(40, 825);
      c.quadraticCurveTo(320, 775, 620, 808);
      c.quadraticCurveTo(850, 770, 1040, 825);
      c.lineTo(1040, 970);
      c.lineTo(40, 970);
      c.closePath();
      c.fill();
      rayasViento(c, 50, 1040, 560, 930, t, { n: 10, velocidad: 2200, color: "#e5f4ec", opacidad: 0.42, grosor: 5 });
      lluviaTormenta(c, t, { fuerza: 1.0, viento: 0.9, opacidad: 0.36 });
      const bx = (((t * 1450 + 280) % 1300) + 1300) % 1300 - 160;
      escombro(c, "rama", bx, 725 + 18 * Math.sin(t * 9), 115, t * 5.2);
      const px = (((t * 1720 + 780) % 1300) + 1300) % 1300 - 160;
      escombro(c, "piedra", px, 835, 52, t * 7.8);
      c.fillStyle = p.alfa("#a7d8f7", 0.22);
      p.poligono(c, [[230, 500], [340, 500], [180, 980], [70, 980]]);
      c.fill();
      c.restore();

      c.strokeStyle = C.rojoSombra;
      c.lineWidth = 28;
      winPath(c);
      c.stroke();
      c.strokeStyle = e.color.contorno;
      c.lineWidth = 10;
      winPath(c);
      c.stroke();

      e.caja(c, -80, 956, 1240, 1100, 16, "#343b4e", { grosor: 8, plano: true });
      e.caja(c, -80, 956, 1240, 42, 10, "#495168", { grosor: 6, plano: true });
      e.caja(c, 815, 1045, 110, 32, 12, C.rojoSombra, { grosor: 5, plano: true });
      e.caja(c, 125, 690, 52, 86, 14, "#232836", { grosor: 6, plano: true });

      e.caja(c, 275, 1015, 450, 680, 48, "#2b3142", { grosor: 8, sombraEn: 18 });
      e.caja(c, 370, 890, 260, 145, 44, "#252a38", { grosor: 8, plano: true });

      const hebX = 655, hebY = 1355;
      e.caja(c, hebX - 28, hebY - 12, 56, 98, 12, "#242938", { grosor: 6, plano: true });
      e.caja(c, hebX - 24, hebY - 26, 48, 38, 9, clickK > 0.2 ? "#ff6874" : "#e63946", { grosor: 5, plano: true });

      const latX = p.mezcla(355, hebX, beltU);
      const latY = p.mezcla(1055, hebY - 22, beltU);

      // Mantener suelo cercano a 1765 al pasar a "cubierto" para que Bruno siga visible BAJO la ventanilla
      const bX = 500;
      const bSuelo = 1765 - 15 * duckU;
      const caraBruno =
        t < CINTURON ? "preocupado" : t < CLICK ? "enfado" : t < AGACHA ? "listo" : t < CUBRE ? "susto" : "dolor";
      const miraBruno = t < CINTURON ? -0.75 : t < AGACHA ? 0.35 : 0;

      const agarrando = p.visible(t, CINTURON - 0.1, CLICK + 0.35, 0.15);
      const manosBelt =
        agarrando > 0.05 && duckU < 0.05
          ? { manoI: [latX - 36, latY + 12], manoD: [latX + 26, latY + 18] }
          : {};

      if (coatU < 0.85) {
        e.objeto(
          c,
          (g) =>
            p.persona(g, e, {
              x: bX,
              suelo: bSuelo,
              alto: 1160,
              quien: BRUNO,
              pose: ["quieto", "cubierto", duckU],
              cara: caraBruno,
              mira: miraBruno,
              miraY: duckU > 0.2 ? 0.2 : t < CINTURON ? -0.2 : 0.35,
              t,
              sudor: t > AGACHA - 0.2,
              ...manosBelt,
            }),
          { opacidad: 1 - p.rango(coatU, 0.55, 0.85) }
        );
      }

      // Cinta diagonal negra del cinturón
      const beltFinX = p.mezcla(latX, hebX, duckU);
      const beltFinY = p.mezcla(latY, hebY - 12, duckU);
      e.trazo(
        c,
        (g) => {
          g.beginPath();
          g.moveTo(152, 742);
          g.lineTo(beltFinX, beltFinY);
        },
        { papel: "contorno", grosor: 46 }
      );
      e.trazo(
        c,
        (g) => {
          g.beginPath();
          g.moveTo(152, 742);
          g.lineTo(beltFinX, beltFinY);
        },
        { papel: "#252b3b", grosor: 32 }
      );
      if (duckU < 0.4) {
        e.caja(c, beltFinX - 20, beltFinY - 18, 40, 32, 6, "metal", { grosor: 5, plano: true });
      }

      if (clickK > 0.04) {
        e.pieza(c, (g) => p.estrella(g, hebX, hebY - 16, 7, 74 * clickK, 30 * clickK, t * 5), "#fff4a8", { grosor: 5, plano: true });
      }

      // Parka gruesa con capucha, mangas y cremallera envolviendo la cabeza de Bruno bajo la ventanilla
      if (coatU > 0.02) {
        const px = p.mezcla(845, 505, coatU);
        const py = p.mezcla(1610, 1285, coatU);
        const esc = p.mezcla(0.65, 1.0, coatU);
        e.objeto(c, (g) => parkaSobreCabeza(g, px, py, esc), { opacidad: Math.min(1, coatU * 1.5) });
      }

      // Línea amarilla discontinua en la altura de la ventanilla
      const lineA = p.visible(t, AGACHA, 30.6, 0.2);
      if (lineA > 0.02) {
        c.save();
        c.globalAlpha *= lineA;
        c.strokeStyle = e.color.acento;
        c.lineWidth = 10;
        c.setLineDash([28, 18]);
        c.beginPath();
        c.moveTo(40, 956);
        c.lineTo(1040, 956);
        c.stroke();
        c.setLineDash([]);
        c.restore();
      }

      // Salpicadero y volante más bajos para dejar bien visible a Bruno agachado
      e.pieza(
        c,
        (g) => {
          g.beginPath();
          g.moveTo(-120, 1595);
          g.quadraticCurveTo(380, 1545, 1180, 1625);
          g.lineTo(1180, 1990);
          g.lineTo(-120, 1990);
          g.closePath();
        },
        "#232836",
        { grosor: 8, plano: true }
      );
      c.strokeStyle = "#191c26";
      c.lineWidth = 34;
      p.circulo(c, 175, 1630, 188);
      c.stroke();
      c.strokeStyle = "#3c4356";
      c.lineWidth = 10;
      p.circulo(c, 175, 1630, 188);
      c.stroke();
    }
  );

  const noRefA = p.visible(t, EDIFICIO - 0.15, CINTURON - 0.08, 0.18);
  if (noRefA > 0.02) {
    c.save();
    c.globalAlpha *= noRefA;
    e.objeto(c, (g) => {
      e.caja(g, 710, 585, 220, 165, 22, "claro", { grosor: 6, plano: true });
      e.pieza(g, (q) => p.poligono(q, [[755, 665], [820, 612], [885, 665]]), "#a36d4b", { grosor: 5, plano: true });
      e.caja(g, 770, 662, 100, 68, 6, "#e3d6be", { grosor: 5, plano: true });
      marcaProhibido(g, 820, 668, 62, { u: 1 });
    });
    c.restore();
  }

  const clickTxtA = p.visible(t, CLICK - 0.02, AGACHA + 0.05, 0.14);
  if (clickTxtA > 0.02) {
    const s = p.rebota(p.rango(t, CLICK - 0.02, CLICK + 0.2));
    c.save();
    c.globalAlpha *= clickTxtA;
    c.translate(780, 1185);
    c.scale(s, s);
    e.cifra(c, 0, 0, "CLICK!", { tam: 86, papel: "bien" });
    c.restore();
  }

  const belowA = p.visible(t, VENTANA - 0.12, CUBRE + 0.08, 0.16);
  if (belowA > 0.02) {
    const s = p.rebota(p.rango(t, VENTANA - 0.12, VENTANA + 0.12));
    c.save();
    c.globalAlpha *= belowA;
    c.translate(540, 645);
    c.scale(s, s);
    e.cifra(c, 0, 0, "BELOW WINDOWS", { tam: 76, papel: "acento" });
    c.restore();
  }

  const coatTxtA = p.visible(t, ABRIGO - 0.08, 30.8, 0.16);
  if (coatTxtA > 0.02) {
    const s = p.rebota(p.rango(t, ABRIGO - 0.08, ABRIGO + 0.16));
    c.save();
    c.globalAlpha *= coatTxtA;
    c.translate(540, 645);
    c.scale(s, s);
    e.cifra(c, 0, 0, "COVER HEAD", { tam: 84, papel: "bien" });
    c.restore();
  }
}
