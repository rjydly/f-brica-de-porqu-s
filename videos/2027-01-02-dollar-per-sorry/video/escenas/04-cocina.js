// «Sorry to the chair. Three dollars before breakfast.»
// Cocina al amanecer (7:12): Nora choca con la silla de madera, se inclina a pedirle perdón,
// la silla abre ojazos tambaleándose, el contador sube a $3 y la cámara se acerca al desayuno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  COCINA_SUELO,
  NORA,
  bolCereales,
  burbujaSorry,
  cocinaAmanecer,
  contador,
  mesaCocina,
  moneda,
  sillaCocina,
  sombra,
} from "../comun.js";

export const empieza = "sorry@4";
const F = voz.frase(4);
export const SORRY = F.en("sorry");
export const SILLA = F.en("chair");
export const MONEDA = F.en("three");
export const ANTES = F.en("before");
export const DESAYUNO = F.en("breakfast");

const NORA_SUELO = COCINA_SUELO + 5;
const NORA_ALTO = 820;
const CONT_X = 325, CONT_Y = 665, CONT_W = 315;
const SLOT_Y = CONT_Y - CONT_W * 0.56 * 0.5 - CONT_W * 0.56 * 0.18 * 0.72;
const SILLA_X = 605, SILLA_SUELO = 1625, SILLA_ALTO = 560;
const MESA_X = 925, MESA_SUELO = 1595, MESA_W = 360, MESA_ALTO = 370;

const azMotas = p.azar("motas-amanecer");
const MOTAS = Array.from({ length: 10 }, () => ({
  x: azMotas.entre(140, 720),
  y: azMotas.entre(620, 1450),
  r: azMotas.entre(4, 8),
  v: azMotas.entre(12, 26),
  ph: azMotas.entre(0, 6.28),
}));

function tazaCafe(c, x, baseY, t) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, baseY);
    // Asa
    e.trazo(c, (q) => {
      q.beginPath();
      q.arc(32, -38, 16, -Math.PI / 2, Math.PI / 2);
    }, { papel: "contorno", grosor: 14 });
    e.trazo(c, (q) => {
      q.beginPath();
      q.arc(32, -38, 16, -Math.PI / 2, Math.PI / 2);
    }, { papel: "#f59b42", grosor: 7 });
    // Cuerpo
    e.pieza(c, (q) => p.rectRedondo(q, -32, -68, 64, 68, 12), ["#f59b42", "#d67a22"], { grosor: 5, sombraEn: 9 });
    c.fillStyle = "rgba(255,255,255,0.45)";
    p.rectRedondo(c, -22, -56, 10, 40, 5);
    c.fill();
    // Vapor suave subiendo
    for (let i = 0; i < 2; i++) {
      const k = (t * 0.65 + i * 0.5) % 1;
      c.save();
      c.globalAlpha *= Math.sin(Math.PI * k) * 0.65;
      c.strokeStyle = "#ffffff";
      c.lineWidth = 6;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(-8 + i * 16 + Math.sin(k * 7 + i) * 7, -78 - k * 56);
      c.quadraticCurveTo(-8 + i * 16 - Math.sin(k * 7 + i) * 8, -96 - k * 56, -8 + i * 16 + Math.sin(k * 7 + i) * 6, -112 - k * 56);
      c.stroke();
      c.restore();
    }
    c.restore();
  });
}

export function pinta(c, t) {
  // Cámara: media de cocina → se acerca suavemente al desayuno y el reloj 7:12.
  const camX = p.recorrido([[F.desde - 0.05, 540], [ANTES - 0.1, 540], [DESAYUNO + 0.55, 580]])(t);
  const camY = p.recorrido([[F.desde - 0.05, 960], [ANTES - 0.1, 960], [DESAYUNO + 0.55, 930]])(t);
  const zoom = p.recorrido([[F.desde - 0.05, 1.0], [ANTES - 0.1, 1.0], [DESAYUNO + 0.55, 1.08]])(t);

  // Golpe inicial suave y gran tambaleo en «chair».
  const dtChoque = Math.max(0, t - SILLA);
  const giroSilla = t < SILLA
    ? 0.05 * p.latido(t, 7.12, 0.12)
    : 0.16 * Math.sin(dtChoque * 13.5) * Math.exp(-3.3 * dtChoque);
  const impacto = Math.max(p.latido(t, 7.12, 0.1) * 0.45, p.latido(t, SILLA + 0.02, 0.14));
  const caraSilla = p.rango(t, 7.10, 7.30) * 0.5 + p.rango(t, SILLA - 0.04, SILLA + 0.18) * 0.5;

  // Nora choca y se inclina palmeando suavemente la silla.
  const noraX = p.recorrido([[F.desde - 0.05, 335], [SILLA, 348], [SILLA + 0.35, 305], [F.hasta + 0.2, 305]])(t);
  const inclina = p.recorrido([[F.desde - 0.05, 0.04], [SILLA + 0.2, 0.09], [MONEDA + 0.05, 0.04], [DESAYUNO, 0]])(t);
  const pat = t >= SILLA - 0.05 && t < MONEDA + 0.15 ? Math.sin(t * 12) * 8 : 0;

  // Moneda y subida $2 → $3.
  const caeU = p.rango(t, MONEDA - 0.24, MONEDA);
  const pulso = p.latido(t, MONEDA + 0.03, 0.15);
  const reboteC = p.latido(t, MONEDA + 0.02, 0.08);
  const sube = t >= MONEDA;

  p.pantalla(c, {
    x: camX + impacto * 9 * Math.sin(t * 70),
    y: camY + impacto * 5 * Math.cos(t * 60),
    zoom,
  }, () => {
    cocinaAmanecer(c, t, { hora: 7, min: 12, seg: Math.floor((t - 7) * 2) % 60 });

    // Anillo suave sobre el reloj en «before» (se apaga antes del cambio).
    if (t >= ANTES && t < DESAYUNO + 0.45) {
      const uRel = p.latido(t, ANTES + 0.18, 0.28);
      c.save();
      c.strokeStyle = p.alfa("#ffe066", 0.85 * uRel);
      c.lineWidth = 10;
      p.circulo(c, 910, 680, 108 + 20 * (1 - uRel));
      c.stroke();
      c.restore();
    }

    // Motas doradas flotando en el rayo de sol del amanecer.
    c.save();
    c.fillStyle = "rgba(255,244,185,0.65)";
    for (const m of MOTAS) {
      const my = m.y - ((t * m.v) % 240);
      p.circulo(c, m.x + Math.sin(t * 1.4 + m.ph) * 16, my, m.r);
      c.fill();
    }
    c.restore();

    // Mesa y desayuno (bol de cereales + taza con vapor).
    sombra(c, MESA_X, MESA_SUELO + 6, 195, 0.18);
    mesaCocina(c, MESA_X, MESA_SUELO, MESA_W, MESA_ALTO);
    bolCereales(c, 845, MESA_SUELO - MESA_ALTO + 6, 180);
    tazaCafe(c, 1005, MESA_SUELO - MESA_ALTO + 6, t);

    // Silla de madera tambaleándose con ojazos.
    sombra(c, SILLA_X, SILLA_SUELO + 6, 125);
    sillaCocina(c, SILLA_X, SILLA_SUELO, SILLA_ALTO, {
      giro: giroSilla,
      mira: -1,
      cara: caraSilla,
      t,
    });

    // Rayas cómicas del golpe contra la silla.
    if (impacto > 0.12) {
      c.save();
      c.translate(465, 1320);
      for (let i = 0; i < 4; i++) {
        const a = Math.PI * 0.78 + i * 0.28;
        const r0 = 24 + 14 * (1 - impacto);
        const r1 = r0 + 42 * impacto;
        e.trazo(c, (q) => {
          q.beginPath();
          q.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
          q.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
        }, { papel: "acento", grosor: 8, opacidad: impacto });
      }
      c.restore();
    }

    // Nora pidiéndole perdón a la silla.
    sombra(c, noraX, NORA_SUELO + 6, 160);
    const manoD = [505 + pat, 1335 - Math.abs(pat) * 0.5];
    e.objeto(c, (c) => p.persona(c, e, {
      x: noraX,
      suelo: NORA_SUELO,
      alto: NORA_ALTO,
      quien: NORA,
      pose: "quieto",
      cara: sube ? "contento" : "preocupado",
      mira: sube ? 0.35 : 0.92,
      miraY: sube ? -0.7 : 0.25,
      giro: inclina,
      t,
      habla: t >= SORRY && t < SILLA + 0.25,
      manoD,
    }));

    // Burbuja "sorry!" entre Nora y el reloj.
    if (t >= SORRY - 0.02 && t < MONEDA + 0.35) {
      const kB = p.rebota(p.rango(t, SORRY - 0.02, SORRY + 0.2));
      const opB = p.visible(t, SORRY - 0.02, MONEDA + 0.32, 0.14);
      burbujaSorry(c, 585, 885 - 10 * p.rango(t, SORRY, MONEDA), "sorry!", {
        lado: -1,
        tam: 42,
        k: kB,
        opacidad: opB,
      });
    }

    // Ondas verdes al subir a $3.
    if (t >= MONEDA && t < MONEDA + 0.55) {
      e.ondas(c, CONT_X, CONT_Y, t - MONEDA, {
        n: 2, r0: 150, paso: 56, ang: 0, abre: Math.PI * 2, grosor: 10, papel: "bien", velocidad: 1.5,
      });
    }

    // Moneda cayendo hacia la ranura.
    if (caeU > 0 && caeU < 1) {
      const my = p.entre(t, MONEDA - 0.24, MONEDA, 240, SLOT_Y + 26, p.parte);
      e.trazo(c, (q) => { q.beginPath(); q.moveTo(CONT_X, my - 95); q.lineTo(CONT_X, my - 20); }, {
        papel: "acento", grosor: 8, opacidad: 0.55 * caeU,
      });
      moneda(c, CONT_X, my, 30, { escalaX: 0.35 + 0.65 * Math.abs(Math.cos(t * 14)) });
    }

    // Contador encima de Nora: $2 → $3.
    contador(c, CONT_X, CONT_Y + 11 * reboteC, CONT_W * (1 + 0.08 * pulso), sube ? "$3" : "$2", {
      encendido: 1,
      pulso,
      t,
    });
  });
}
