// «You wrestle with tape while they fold crisp corners at factory speed.»
// Plano continuo con paneo: Bruno se cae enredado en cinta adhesiva; Toby apila a toda velocidad 10 regalos impecables.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  BRUNO,
  TOBY,
  COLORES_REGALO,
  cintaTira,
  destello,
  dispensadorCinta,
  regalo,
  sombra,
  sueloSalon,
} from "../comun.js";

export const empieza = "you@6";
const F = voz.frase(6);
export const WRESTLE = F.en("wrestle");
export const TAPE = F.en("tape");
export const WHILE = F.en("while");
export const FOLD = F.en("fold");
export const FACTORY = F.en("factory");
export const SPEED = F.en("speed");

// Pirámide de 10 regalos (4 + 3 + 2 + 1) en el lado derecho del salón
const BW = 102, BH = 114, GAP = 104, BASE_X = 820, BASE_Y = 1618;
const PIRAMIDE = [];
for (let fila = 0; fila < 4; fila++) {
  const n = 4 - fila;
  for (let i = 0; i < n; i++) {
    const x = BASE_X + (i - (n - 1) / 2) * GAP;
    const y = BASE_Y - fila * (BH - 4);
    PIRAMIDE.push({ x, y, idx: PIRAMIDE.length, col: COLORES_REGALO[(PIRAMIDE.length + fila) % COLORES_REGALO.length] });
  }
}
export const CAJAS_T = PIRAMIDE.map((_, i) => FOLD + i * 0.195);

export function pinta(c, t) {
  // Paneo continuo: primero cerca de Bruno enredado; luego se abre para mostrar la pirámide de Toby y a Bruno tirado
  const camX = p.recorrido([
    [F.desde, 360],
    [WHILE - 0.1, 360],
    [FOLD + 0.55, 540],
    [FACTORY, 540],
    [F.hasta - 0.2, 540],
  ])(t);
  const camY = p.recorrido([
    [F.desde, 1165],
    [WHILE - 0.1, 1165],
    [FOLD + 0.55, 1110],
    [FACTORY, 1085],
    [F.hasta - 0.2, 1085],
  ])(t);
  const zoom = p.recorrido([
    [F.desde, 1.12],
    [WHILE - 0.1, 1.12],
    [FOLD + 0.55, 1.0],
    [FACTORY, 1.0],
    [F.hasta - 0.2, 1.0],
  ])(t);
  const tiembla = p.latido(t, TAPE + 0.08, 0.12) * 14;

  p.pantalla(c, { x: camX + tiembla * Math.sin(t * 92), y: camY, zoom }, () => {
    sueloSalon(c, t, { chimeneaX: 540 });

    // ---------- IZQUIERDA: Bruno peleando y cayendo enredado en cinta ----------
    const lucha = p.rango(t, F.desde, TAPE);
    const caeU = p.llega(p.rango(t, TAPE - 0.05, TAPE + 0.55));
    const bx = 265 - 8 * caeU;
    const giroB = -0.09 * caeU + 0.05 * lucha * Math.sin(t * 22);
    const manoD = [
      p.mezcla(bx + 115 + 16 * Math.sin(t * 18), bx + 98, caeU),
      p.mezcla(1295 + 14 * Math.cos(t * 16), 1370, caeU),
    ];
    const manoI = [
      p.mezcla(bx - 115 + 14 * Math.cos(t * 20), bx - 125, caeU),
      p.mezcla(1260, 1345, caeU),
    ];

    // Caja de cartón semi-aplastada en el suelo junto a Bruno
    sombra(c, 345, 1680, 62, 16, 0.22);
    e.objeto(c, (g) => regalo(g, 345, 1676, 112, 78, { abierta: 1, ang: 0.22 }));

    // Tiras traseras de cinta adhesiva
    cintaTira(c, [[bx - 96, 1340], [bx - 22, 1235], [bx + 90, 1300], [345, 1612]], { ancho: 17, opacidad: 0.82 });

    sombra(c, bx, 1670, 150, 32, 0.25);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: bx,
        suelo: 1665,
        alto: 1005,
        quien: BRUNO,
        pose: ["empuja", "cae", caeU],
        cara: t < TAPE ? "dolor" : "grito",
        mira: 0.55,
        giro: giroB,
        manoD,
        manoI,
        sudor: true,
        delante: (g2, r) => dispensadorCinta(g2, r.manoD[0] + 8, r.manoD[1], 112, { ang: -0.45 + 0.35 * caeU }),
        t,
      })
    );

    // Tiras delanteras de cinta adhesiva que lo envuelven (crecen en «tape»)
    const tapeExtra = p.llega(p.rango(t, WRESTLE - 0.1, TAPE + 0.35));
    cintaTira(c, [
      [bx - 80, 1390 - 20 * caeU],
      [bx + 14, 1340 - 24 * caeU],
      [bx + 90, 1450 - 18 * caeU],
      [bx - 22, 1510],
    ], { ancho: 17, opacidad: 0.86 });
    if (tapeExtra > 0.05) {
      cintaTira(c, [
        [bx - 86, 1505],
        [bx + 18, 1465],
        [bx + 82, 1365],
        [bx + 108 * tapeExtra, 1575],
      ], { ancho: 18, opacidad: 0.86 * tapeExtra });
      cintaTira(c, [
        [bx - 90, 1285],
        [bx - 10, 1245],
        [bx + 78, 1275],
      ], { ancho: 15, opacidad: 0.84 * tapeExtra });
    }

    // ---------- DERECHA: Toby apilando la pirámide de 10 regalos ----------
    const activa = p.rango(t, WHILE, CAJAS_T[9] + 0.18) * (1 - p.rango(t, SPEED + 0.15, SPEED + 0.45));
    const listo = p.rango(t, SPEED + 0.1, SPEED + 0.4);
    const tx = 530;
    sombra(c, tx, 1650, 118, 24, 0.24);

    // Arcos de velocidad detrás de las manos de Toby mientras trabaja a toda pastilla
    if (activa > 0.08 && t < SPEED + 0.22) {
      c.save();
      c.strokeStyle = p.alfa("#ffffff", 0.72 * activa);
      c.lineWidth = 10;
      c.lineCap = "round";
      for (let i = 0; i < 4; i++) {
        const yArc = 1280 + i * 52 + Math.sin(t * 28 + i) * 18;
        c.beginPath();
        c.arc(tx + 95, yArc, 48 + i * 8, -1.1 + Math.sin(t * 20) * 0.4, 0.9);
        c.stroke();
      }
      c.restore();
    }

    const whipX = Math.sin(t * 36) * 44 * activa;
    const whipY = Math.cos(t * 36) * 38 * activa;
    const manoTD = listo > 0.2
      ? [tx + 106, 1248 - 28 * listo]
      : [tx + 98 + whipX, 1340 + whipY];
    const manoTI = listo > 0.2
      ? [tx - 52, 1398]
      : [tx + 35 - whipX * 0.65, 1355 - whipY * 0.7];

    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: tx,
        suelo: 1645,
        alto: 750,
        quien: TOBY,
        pose: listo > 0.5 ? "senala" : "empuja",
        cara: listo > 0.4 ? "feliz" : "listo",
        mira: 0.95,
        miraY: listo > 0.3 ? -0.3 : 0.1,
        manoD: manoTD,
        manoI: manoTI,
        t,
        ritmo: activa > 0.1 ? 2.2 : 1,
      })
    );

    // Sombra bajo la pirámide
    sombra(c, BASE_X, BASE_Y + 8, 265 * p.llega(p.rango(t, FOLD - 0.1, FOLD + 0.5)), 38, 0.24);

    // Los 10 regalos van aterrizando nítidamente en orden de abajo arriba
    for (let i = 0; i < PIRAMIDE.length; i++) {
      const box = PIRAMIDE[i];
      const tCae = CAJAS_T[i];
      if (t < tCae - 0.18) continue;
      const u = p.rango(t, tCae - 0.18, tCae);
      const y = p.entre(t, tCae - 0.18, tCae, box.y - 260, box.y, p.parte);
      const sPop = 1 + 0.1 * p.latido(t, tCae + 0.02, 0.06);
      const brillo = t >= tCae ? 0.85 * (1 - p.rango(t, 21.75, 22.05) * 0.5) : 0;
      e.objeto(c, (g) => {
        g.save();
        g.translate(box.x, y);
        g.scale(sPop, 1 / sPop);
        regalo(g, 0, 0, BW, BH, { color: box.col[0], cinta: box.col[1], brillo: i === 9 || i % 3 === 0 ? brillo : 0, t });
        g.restore();
      });
    }

    // Destellos de remate cuando termina la pirámide
    if (t > CAJAS_T[9]) {
      const d = p.rango(t, CAJAS_T[9], CAJAS_T[9] + 0.25) * (1 - p.rango(t, 21.85, 22.05));
      destello(c, BASE_X - 88, BASE_Y - BH * 4.1, 42 * d, "#fff6b8", t * 1.4, d);
      destello(c, BASE_X + 94, BASE_Y - BH * 3.8, 34 * d, "#ffffff", -t * 1.2, d);
      destello(c, BASE_X, BASE_Y - BH * 4.6, 38 * d, "#ffc93c", t, d);
    }
  });
}
